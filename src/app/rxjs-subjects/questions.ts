import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'cold-producer',
    difficulty: 'Foundation',
    prompt: 'How often does the factory passed to defer run with two independent subscribers?',
    choices: ['Once', 'Twice', 'Only when they both unsubscribe'],
    answer: 1,
    explanation:
      'Each independent subscription invokes the factory and receives its own Observable execution.',
  },
  {
    id: 'late-subject',
    difficulty: 'Foundation',
    prompt: 'A Subject emitted 1 before B subscribed. It then emits 2. What does B receive?',
    choices: ['1, then 2', '2 only', 'Nothing until completion'],
    answer: 1,
    explanation:
      'A plain Subject multicasts live values to active observers and keeps no replay buffer.',
  },
  {
    id: 'seed-subject',
    difficulty: 'Intermediate',
    prompt: 'Before any next call, what does a subscriber to new BehaviorSubject(7) receive?',
    choices: ['7 synchronously', '7 on completion', 'No value'],
    answer: 0,
    explanation:
      'BehaviorSubject exposes its current value to new subscribers while active. The constructor value is the initial current value.',
  },
  {
    id: 'replay-error',
    difficulty: 'Advanced',
    prompt:
      'ReplaySubject(2) receives 1, 2, 3, then errors. What does a subscriber joining afterward receive?',
    choices: ['Error only', '1, 2, 3, then error', '2, 3, then error'],
    answer: 2,
    explanation:
      'A late subscriber gets the last two buffered items in delivery order, followed by the stored error.',
  },
  {
    id: 'async-empty',
    difficulty: 'Intermediate',
    prompt: 'What does an AsyncSubject deliver if it completes without any next calls?',
    choices: ['undefined then completion', 'Completion only', 'An error'],
    answer: 1,
    explanation:
      'There is no last value to emit. Successful completion forwards the last value only if one exists.',
  },
  {
    id: 'switch-choice',
    difficulty: 'Advanced',
    prompt: 'Which operator fits a search box where a newer term replaces the in-flight result?',
    choices: ['concatMap', 'exhaustMap', 'switchMap'],
    answer: 2,
    explanation:
      'switchMap unsubscribes from the previous inner Observable when the next search term arrives.',
  },
];
