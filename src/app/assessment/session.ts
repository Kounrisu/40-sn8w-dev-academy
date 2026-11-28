import { bank, ExamQuestion } from './bank';

export interface Session {
  ids: string[];
  answers: Partial<Record<string, number[]>>;
  deadline: number;
  finished: boolean;
  index: number;
}

export function createSession(count: number, minutes: number, now: number): Session {
  // Interleave topics so even a short practice run covers the full catalogue.
  const groups = [...new Set(bank.map(({ topic }) => topic.id))].map((id) =>
    bank.filter((item) => item.topic.id === id),
  );
  const ordered = Array.from(
    { length: Math.max(...groups.map((group) => group.length)) },
    (_, index) => groups.flatMap((group) => (group[index] ? [group[index].id] : [])),
  ).flat();
  return {
    ids: ordered.slice(0, count),
    answers: {},
    deadline: now + minutes * 60_000,
    finished: false,
    index: 0,
  };
}

export function correct(question: ExamQuestion, picked: readonly number[] = []): boolean {
  return (
    picked.length === question.answers.length &&
    question.answers.every((answer) => picked.includes(answer))
  );
}

export function report(questions: readonly ExamQuestion[], answers: Session['answers']) {
  const categories = new Map<
    string,
    { topic: ExamQuestion['topic']; total: number; correct: number }
  >();
  let score = 0;
  for (const question of questions) {
    const group = categories.get(question.topic.id) ?? {
      topic: question.topic,
      total: 0,
      correct: 0,
    };
    group.total++;
    if (correct(question, answers[question.id])) {
      score++;
      group.correct++;
    }
    categories.set(question.topic.id, group);
  }
  return { score, categories: [...categories.values()] };
}

export function restoreSession(serialized: string | null): Session | null {
  if (!serialized) return null;
  try {
    const value = JSON.parse(serialized) as Session | null;
    if (
      !value ||
      !Array.isArray(value.ids) ||
      !value.ids.length ||
      new Set(value.ids).size !== value.ids.length ||
      !value.ids.every((id) => bank.some((question) => question.id === id)) ||
      !Number.isFinite(value.deadline) ||
      typeof value.finished !== 'boolean' ||
      !Number.isInteger(value.index) ||
      value.index < 0 ||
      value.index >= value.ids.length ||
      !value.answers ||
      typeof value.answers !== 'object' ||
      Array.isArray(value.answers)
    )
      return null;

    for (const [id, choices] of Object.entries(value.answers)) {
      const question = bank.find((item) => item.id === id);
      if (
        !question ||
        !value.ids.includes(id) ||
        !Array.isArray(choices) ||
        new Set(choices).size !== choices.length ||
        choices.length > (question.answers.length > 1 ? question.choices.length : 1) ||
        choices.some(
          (choice) => !Number.isInteger(choice) || choice < 0 || choice >= question.choices.length,
        )
      )
        return null;
    }
    return value;
  } catch {
    return null;
  }
}
