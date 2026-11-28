import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'zero-timer',
    difficulty: 'Foundation',
    prompt: 'Which runs first after the script finishes?',
    choices: [
      'A zero-delay timer callback',
      'A queued Promise reaction',
      'They execute at the same time',
    ],
    answer: 1,
    explanation:
      'The browser drains the microtask queue at the checkpoint before choosing another task. A timer callback runs in a task.',
  },
  {
    id: 'await',
    difficulty: 'Intermediate',
    prompt: 'What does the async/await scenario log before its first microtask?',
    choices: [
      'start → before await → end',
      'start → end → before await',
      'start → before await → after await → end',
    ],
    answer: 0,
    explanation:
      'An async call starts synchronously. Await suspends that function, so the caller logs end before the continuation.',
  },
  {
    id: 'nested',
    difficulty: 'Advanced',
    prompt: 'Where does the nested microtask go in the Promise and timer scenario?',
    choices: [
      'In front of the already queued microtask',
      'After the timer callback',
      'Behind the already queued microtask, within the same checkpoint',
    ],
    answer: 2,
    explanation:
      'New microtasks append to the queue. This checkpoint continues until the queue is empty.',
  },
];
