import { describe, expect, it } from 'vitest';
import { presets, requestTrace } from './trace';

describe('HTTP operator trace', () => {
  it('shows replacement, out-of-order results, FIFO work, and ignored requests', () => {
    const trace = requestTrace(presets[0].requests, 3, true);
    const atLastTrigger = trace.frames[trace.times.indexOf(200) + 1];
    expect(atLastTrigger.map(({ requests }) => requests.map(({ status }) => status))).toEqual([
      ['Cancelled', 'Cancelled', 'In flight'],
      ['In flight', 'In flight', 'In flight'],
      ['In flight', 'Queued', 'Queued'],
      ['In flight', 'Ignored', 'Ignored'],
    ]);
    expect(
      trace.frames.at(-1)?.map(({ output }) => output.map(({ id, time }) => [id, time])),
    ).toEqual([
      [['C', 300]],
      [
        ['B', 250],
        ['C', 300],
        ['A', 500],
      ],
      [
        ['A', 500],
        ['B', 650],
        ['C', 750],
      ],
      [['A', 500]],
    ]);
  });

  it('starts queued merge work when a concurrency slot frees up', () => {
    const trace = requestTrace(presets[0].requests, 2, true);
    const [, merge] = trace.frames.at(-1)!;
    expect(merge.requests.find(({ id }) => id === 'C')).toMatchObject({
      arrival: 200,
      start: 250,
      end: 350,
    });
  });

  it('continues after an inner recovery and abandons work on a terminal error', () => {
    const [, recovered] = requestTrace(presets[1].requests, 3, true).frames.at(-1)!;
    const [, failed] = requestTrace(presets[1].requests, 3, false).frames.at(-1)!;
    expect(recovered.stream).toBe('Completed');
    expect(recovered.output.map(({ id }) => id)).toEqual(['C', 'A']);
    expect(failed.stream).toBe('Errored');
    expect(failed.requests.map(({ status }) => status)).toEqual(['Cancelled', 'Failed', 'Skipped']);
  });

  it('uses input-first ordering when a response and a trigger share a timestamp', () => {
    const trace = requestTrace(
      [
        { id: 'A', arrival: 0, delay: 100, fail: false },
        { id: 'B', arrival: 100, delay: 100, fail: false },
      ],
      3,
      true,
    );
    expect(trace.frames.at(-1)?.[0].output).toEqual([{ id: 'B', time: 200 }]);
    expect(trace.frames.at(-1)?.[3].output).toEqual([{ id: 'A', time: 100 }]);
  });
});
