import { describe, expect, it } from 'vitest';
import { runBrowserExample } from './examples';
import { eventLoopTrace, type Scenario } from './trace';

const cases: [Scenario, string[]][] = [
  ['queues', ['start', 'end', 'promise', 'queued', 'nested', 'timer']],
  ['await', ['start', 'before await', 'end', 'after await', 'timer']],
];

describe('Event Loop examples', () => {
  it.each(cases)('matches the simulated and actual output for %s', async (scenario, expected) => {
    expect(await runBrowserExample(scenario, 0)).toEqual(expected);
    for (const delay of [0, 50, 250]) {
      const trace = eventLoopTrace(scenario, delay);
      expect(trace.steps.at(-1)?.output).toEqual(expected);
      expect(trace.steps.every(({ line }) => line >= 0 && line <= trace.code.length)).toBe(true);
    }
  });

  it('consumes microtasks queued during a checkpoint in FIFO order', () => {
    const { steps } = eventLoopTrace('queues', 0);
    const nestedQueued = steps.find(({ microtasks }) => microtasks.includes('Nested callback'));
    expect(nestedQueued?.microtasks).toEqual(['Queued callback', 'Nested callback']);
    expect(nestedQueued?.tasks).toEqual(['Timer callback']);
    expect(steps.find(({ stage }) => stage === 'Task')?.microtasks).toEqual([]);
  });
});
