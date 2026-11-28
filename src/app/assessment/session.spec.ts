import { describe, expect, it } from 'vitest';
import { bank } from './bank';
import { correct, createSession, report, restoreSession } from './session';

describe('Mock assessment', () => {
  it('contains 39 unique, scorable questions across eight topics', () => {
    expect(bank).toHaveLength(39);
    expect(new Set(bank.map(({ id }) => id)).size).toBe(39);
    expect(new Set(bank.map(({ topic }) => topic.id)).size).toBe(8);
    for (const item of bank) {
      expect(item.answers.length).toBeGreaterThan(0);
      expect(new Set(item.answers).size).toBe(item.answers.length);
      expect(item.answers.every((choice) => choice >= 0 && choice < item.choices.length)).toBe(
        true,
      );
    }
  });

  it('interleaves topics and records an absolute deadline', () => {
    const session = createSession(12, 40, 5_000);
    expect(session.ids).toHaveLength(12);
    expect(
      new Set(session.ids.slice(0, 8).map((id) => id.slice(0, id.lastIndexOf('/')))).size,
    ).toBe(8);
    expect(session.deadline).toBe(2_405_000);
    expect(restoreSession(JSON.stringify(session))).toEqual(session);
    expect(restoreSession(JSON.stringify({ ...session, index: 100 }))).toBeNull();
    expect(
      restoreSession(JSON.stringify({ ...session, answers: { [session.ids[0]]: [999] } })),
    ).toBeNull();
  });

  it('scores multiple answers as a set and counts unanswered questions', () => {
    const multi = bank.find(({ answers }) => answers.length > 1)!;
    const single = bank.find(({ answers }) => answers.length === 1)!;
    expect(correct(multi, [...multi.answers].reverse())).toBe(true);
    expect(correct(multi, [multi.answers[0]])).toBe(false);
    expect(report([multi, single], { [multi.id]: [...multi.answers] }).score).toBe(1);
  });
});
