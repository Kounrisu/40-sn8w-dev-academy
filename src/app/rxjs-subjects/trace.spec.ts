import { describe, expect, it } from 'vitest';
import { scenarios, traceSubjects } from './trace';

describe('Subject comparison', () => {
  it('distinguishes active late subscription and records actual delivery steps', () => {
    const trace = traceSubjects(scenarios[0].actions.slice(0, 5), 10, 2);
    expect(
      trace.map(({ rows }) => rows[1].notifications.map(({ step, label }) => [step, label])),
    ).toEqual([
      [],
      [[5, '3']],
      [
        [5, '2'],
        [5, '3'],
      ],
      [],
    ]);
    expect(trace[1].rows[0].notifications.map(({ step, label }) => [step, label])).toEqual([
      [1, '10'],
      [2, '1'],
      [3, '2'],
      [4, '3'],
    ]);
  });

  it('delivers replay and last value to late subscribers after completion', () => {
    const trace = traceSubjects(scenarios[0].actions, 0, 2);
    expect(trace.map(({ rows }) => rows[2].notifications.map(({ label }) => label))).toEqual([
      ['Complete'],
      ['Complete'],
      ['3', '4', 'Complete'],
      ['4', 'Complete'],
    ]);
    expect(trace[3].rows[0].notifications.map(({ step }) => step)).toEqual([7, 7]);
  });

  it('distinguishes unsubscription, errors, and empty completion', () => {
    const trace = traceSubjects(scenarios[1].actions, 0, 1);
    expect(trace.every(({ rows }) => rows[0].state === 'Unsubscribed')).toBe(true);
    expect(trace[0].rows[0].notifications.map(({ label }) => label)).toEqual(['1']);
    expect(trace.map(({ rows }) => rows[2].notifications.map(({ label }) => label))).toEqual([
      ['Error'],
      ['Error'],
      ['2', 'Error'],
      ['Error'],
    ]);
    expect(
      traceSubjects(scenarios[2].actions, 0, 2)[3].rows[0].notifications.map(({ label }) => label),
    ).toEqual(['Complete']);
  });
});
