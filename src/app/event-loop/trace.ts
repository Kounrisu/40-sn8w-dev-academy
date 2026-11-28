export type Scenario = 'queues' | 'await';
export type Stage = 'Script' | 'Microtask' | 'Task' | 'Browser' | 'Ready';

interface Step {
  line: number;
  stage: Stage;
  explanation: string;
  stack: string[];
  timers: string[];
  microtasks: string[];
  tasks: string[];
  output: string[];
}

export function eventLoopTrace(scenario: Scenario, delay: number) {
  const isAwait = scenario === 'await';
  const code = isAwait
    ? [
        'console.log("start");',
        'setTimeout(() => console.log("timer"), ' + delay + ');',
        'async function work() {',
        '  console.log("before await");',
        '  await Promise.resolve();',
        '  console.log("after await");',
        '}',
        'work();',
        'console.log("end");',
      ]
    : [
        'console.log("start");',
        'setTimeout(() => console.log("timer"), ' + delay + ');',
        'Promise.resolve().then(() => {',
        '  console.log("promise");',
        '  queueMicrotask(() => console.log("nested"));',
        '});',
        'queueMicrotask(() => console.log("queued"));',
        'console.log("end");',
      ];

  let stack: string[] = [];
  let timers: string[] = [];
  const microtasks: string[] = [];
  let tasks: string[] = ['Run script'];
  const output: string[] = [];
  const steps: Step[] = [];
  const save = (line: number, stage: Stage, explanation: string) => {
    steps.push({
      line,
      stage,
      explanation,
      stack: [...stack],
      timers: [...timers],
      microtasks: [...microtasks],
      tasks: [...tasks],
      output: [...output],
    });
  };
  save(0, 'Ready', 'The browser has a task ready to run the script.');
  tasks = [];
  stack = ['Script'];
  output.push('start');
  save(1, 'Script', 'The script task starts. Its first log runs synchronously.');
  timers = [`Timer requested for ${delay} ms`];
  save(2, 'Script', 'The browser registers the timer. Its callback will run in a later task.');

  if (isAwait) {
    save(3, 'Script', 'The function declaration makes work available. Its body runs when called.');
    stack.push('work()');
    save(8, 'Script', 'Calling work() enters the async function synchronously.');
    output.push('before await');
    save(4, 'Script', 'The function runs normally until it reaches await.');
    stack.pop();
    microtasks.push('Resume work()');
    save(
      5,
      'Script',
      'Await suspends work(). The fulfilled promise allows its continuation to be queued as a microtask.',
    );
  } else {
    microtasks.push('Promise reaction');
    save(3, 'Script', 'Calling then on a fulfilled promise queues its reaction.');
    microtasks.push('Queued callback');
    save(7, 'Script', 'queueMicrotask appends a callback behind the promise reaction.');
  }

  output.push('end');
  save(code.length, 'Script', 'The rest of the script runs before the microtask checkpoint.');
  stack = [];
  if (delay === 0) {
    timers = [];
    tasks.push('Timer callback');
    save(
      0,
      'Browser',
      'In this trace the zero-delay timer is now eligible. The checkpoint still runs before that task.',
    );
  }

  if (isAwait) {
    stack = [microtasks.shift()!];
    output.push('after await');
    save(6, 'Microtask', 'The checkpoint runs the continuation. Execution resumes after await.');
  } else {
    stack = [microtasks.shift()!];
    output.push('promise');
    save(4, 'Microtask', 'The checkpoint takes the first queued microtask.');
    microtasks.push('Nested callback');
    save(
      5,
      'Microtask',
      'A microtask can enqueue another microtask. It joins the back of the same queue.',
    );
    stack = [microtasks.shift()!];
    output.push('queued');
    save(7, 'Microtask', 'The callback that was already waiting runs next.');
    stack = [microtasks.shift()!];
    output.push('nested');
    save(5, 'Microtask', 'The checkpoint also runs the newly added microtask before it finishes.');
  }

  stack = [];
  save(0, 'Browser', 'The microtask queue is empty. The browser may have a rendering opportunity.');
  if (delay > 0) {
    timers = [];
    tasks.push('Timer callback');
    save(
      0,
      'Browser',
      `This trace advances to when the ${delay} ms timer is eligible and its task is queued.`,
    );
  }
  stack = [tasks.shift()!];
  output.push('timer');
  save(2, 'Task', 'The browser selects the timer task and invokes the callback.');
  stack = [];
  save(0, 'Browser', 'The timer callback returns and the example has finished.');
  return { code, steps };
}
