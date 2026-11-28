import { AsyncSubject, BehaviorSubject, ReplaySubject, Subject, Subscription } from 'rxjs';

export const observers = ['A', 'B', 'C'] as const;
export type ObserverId = (typeof observers)[number];
export type Action =
  | { type: 'subscribe' | 'unsubscribe'; observer: ObserverId }
  | { type: 'next'; value: number }
  | { type: 'complete' | 'error' };

export function actionLabel(action: Action): string {
  switch (action.type) {
    case 'subscribe':
      return `Subscribe ${action.observer}`;
    case 'unsubscribe':
      return `Unsubscribe ${action.observer}`;
    case 'next':
      return `Emit ${action.value}`;
    case 'complete':
      return 'Complete';
    case 'error':
      return 'Send error';
  }
}

export const scenarios: { title: string; actions: Action[] }[] = [
  {
    title: 'Late subscribers and completion',
    actions: [
      { type: 'subscribe', observer: 'A' },
      { type: 'next', value: 1 },
      { type: 'next', value: 2 },
      { type: 'next', value: 3 },
      { type: 'subscribe', observer: 'B' },
      { type: 'next', value: 4 },
      { type: 'complete' },
      { type: 'subscribe', observer: 'C' },
    ],
  },
  {
    title: 'Unsubscribe before an error',
    actions: [
      { type: 'subscribe', observer: 'A' },
      { type: 'subscribe', observer: 'B' },
      { type: 'next', value: 1 },
      { type: 'unsubscribe', observer: 'A' },
      { type: 'next', value: 2 },
      { type: 'error' },
      { type: 'subscribe', observer: 'C' },
    ],
  },
  {
    title: 'Complete without a value',
    actions: [
      { type: 'subscribe', observer: 'A' },
      { type: 'complete' },
      { type: 'subscribe', observer: 'B' },
    ],
  },
];

interface Notification {
  step: number;
  kind: 'value' | 'complete' | 'error';
  label: string;
}

export function traceSubjects(actions: readonly Action[], seed: number, bufferSize: number) {
  const subjects = [
    { name: 'Subject', note: 'Live values only', source: new Subject<number>() },
    {
      name: 'BehaviorSubject',
      note: `Current value, seeded with ${seed}`,
      source: new BehaviorSubject(seed),
    },
    {
      name: 'ReplaySubject',
      note: `Replays up to ${bufferSize} recent values`,
      source: new ReplaySubject<number>(bufferSize),
    },
    {
      name: 'AsyncSubject',
      note: 'Last value on successful completion',
      source: new AsyncSubject<number>(),
    },
  ];

  return subjects.map(({ name, note, source }) => {
    const subscriptions = new Map<ObserverId, Subscription>();
    const rows = observers.map((id) => ({
      id,
      state: 'Not subscribed',
      notifications: [] as Notification[],
    }));

    let step = 0;
    for (const action of actions) {
      step++;
      if (action.type === 'subscribe') {
        const row = rows.find(({ id }) => id === action.observer)!;
        if (subscriptions.has(row.id)) continue;
        row.state = 'Subscribed';
        subscriptions.set(
          row.id,
          source.subscribe({
            next: (value) => row.notifications.push({ step, kind: 'value', label: String(value) }),
            complete: () => {
              row.notifications.push({ step, kind: 'complete', label: 'Complete' });
              row.state = 'Completed';
            },
            error: () => {
              row.notifications.push({ step, kind: 'error', label: 'Error' });
              row.state = 'Errored';
            },
          }),
        );
      } else if (action.type === 'unsubscribe') {
        const subscription = subscriptions.get(action.observer);
        if (subscription && !subscription.closed) {
          subscription.unsubscribe();
          rows.find(({ id }) => id === action.observer)!.state = 'Unsubscribed';
        }
      } else if (action.type === 'next') {
        source.next(action.value);
      } else if (action.type === 'complete') {
        source.complete();
      } else {
        source.error(new Error('Demo error'));
      }
    }
    for (const subscription of subscriptions.values()) subscription.unsubscribe();
    return { name, note, rows };
  });
}
