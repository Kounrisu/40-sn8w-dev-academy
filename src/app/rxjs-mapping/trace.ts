import {
  catchError,
  concatMap,
  EMPTY,
  exhaustMap,
  mergeMap,
  Observable,
  Subject,
  switchMap,
  VirtualTimeScheduler,
} from 'rxjs';

export interface Request {
  id: string;
  arrival: number;
  delay: number;
  fail: boolean;
}

type Status =
  'Upcoming' | 'Queued' | 'In flight' | 'Returned' | 'Cancelled' | 'Ignored' | 'Failed' | 'Skipped';
interface RequestState extends Request {
  status: Status;
  start?: number;
  end?: number;
}

export const presets: { name: string; requests: Request[] }[] = [
  {
    name: 'Overlapping requests',
    requests: [
      { id: 'A', arrival: 0, delay: 500, fail: false },
      { id: 'B', arrival: 100, delay: 150, fail: false },
      { id: 'C', arrival: 200, delay: 100, fail: false },
    ],
  },
  {
    name: 'Request B fails',
    requests: [
      { id: 'A', arrival: 0, delay: 500, fail: false },
      { id: 'B', arrival: 100, delay: 50, fail: true },
      { id: 'C', arrival: 250, delay: 100, fail: false },
    ],
  },
  {
    name: 'Spaced requests',
    requests: [
      { id: 'A', arrival: 0, delay: 150, fail: false },
      { id: 'B', arrival: 250, delay: 90, fail: false },
      { id: 'C', arrival: 500, delay: 120, fail: false },
    ],
  },
];

export function requestTrace(requests: readonly Request[], concurrency: number, recover: boolean) {
  const operators = [
    {
      name: 'switchMap',
      note: 'Replace the in-flight request',
      flatten: (project: (value: RequestState) => Observable<string>) => switchMap(project),
    },
    {
      name: 'mergeMap',
      note: `Run up to ${concurrency} requests concurrently`,
      flatten: (project: (value: RequestState) => Observable<string>) =>
        mergeMap(project, concurrency),
    },
    {
      name: 'concatMap',
      note: 'Queue requests in order',
      flatten: (project: (value: RequestState) => Observable<string>) => concatMap(project),
    },
    {
      name: 'exhaustMap',
      note: 'Ignore new triggers while busy',
      flatten: (project: (value: RequestState) => Observable<string>) => exhaustMap(project),
    },
  ];

  const traces = operators.map(({ name, note, flatten }) => {
    const clock = new VirtualTimeScheduler();
    const source = new Subject<RequestState>();
    // Stable sorting preserves editor order for equally timed inputs.
    const rows: RequestState[] = [...requests]
      .sort((a, b) => a.arrival - b.arrival)
      .map((request) => ({ ...request, status: 'Upcoming' }));
    const output: { id: string; time: number }[] = [];
    let stream: 'Listening' | 'Draining' | 'Completed' | 'Errored' = 'Listening';
    const snapshots: {
      time: number;
      stream: string;
      requests: RequestState[];
      output: typeof output;
    }[] = [];

    function save() {
      snapshots.push({
        time: clock.frame,
        stream,
        requests: rows.map((row) => ({ ...row })),
        output: [...output],
      });
    }

    function http(request: RequestState) {
      const response = new Observable<string>((subscriber) => {
        request.status = 'In flight';
        request.start = clock.frame;
        const task = clock.schedule(() => {
          request.end = clock.frame;
          if (request.fail) {
            request.status = 'Failed';
            subscriber.error(new Error('Simulated HTTP 500'));
          } else {
            request.status = 'Returned';
            subscriber.next(request.id);
            subscriber.complete();
          }
          save();
        }, request.delay);

        return () => {
          task.unsubscribe();
          if (request.status === 'In flight') {
            request.status = 'Cancelled';
            request.end = clock.frame;
          }
        };
      });
      return recover ? response.pipe(catchError(() => EMPTY)) : response;
    }

    const connection = source.pipe(flatten(http)).subscribe({
      next: (id) => output.push({ id, time: clock.frame }),
      error: () => {
        stream = 'Errored';
        for (const row of rows) {
          if (row.status === 'Queued') row.status = 'Skipped';
        }
      },
      complete: () => {
        stream = 'Completed';
      },
    });

    const initial = {
      time: 0,
      stream,
      requests: rows.map((row) => ({ ...row })),
      output: [] as typeof output,
    };
    for (const [index, request] of rows.entries()) {
      clock.schedule(() => {
        if (connection.closed) {
          request.status = 'Skipped';
        } else {
          request.status = name === 'exhaustMap' ? 'Ignored' : 'Queued';
          source.next(request);
        }
        if (index === rows.length - 1 && !connection.closed) {
          stream = 'Draining';
          source.complete();
        }
        save();
      }, request.arrival);
    }
    clock.flush();
    connection.unsubscribe();
    return { name, note, initial, snapshots };
  });

  const times = [
    ...new Set(traces.flatMap(({ snapshots }) => snapshots.map(({ time }) => time))),
  ].sort((a, b) => a - b);
  return {
    times,
    end: Math.max(1, ...times),
    frames: [
      traces.map(({ name, note, initial }) => ({ name, note, ...initial })),
      ...times.map((time) =>
        traces.map(({ name, note, initial, snapshots }) => ({
          name,
          note,
          ...(snapshots.filter((snapshot) => snapshot.time <= time).at(-1) ?? initial),
        })),
      ),
    ],
  };
}
