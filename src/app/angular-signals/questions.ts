import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'signal-write',
    difficulty: 'Foundation',
    prompt: 'Which expression increments a writable signal using its current value?',
    choices: ['count.update(n => n + 1)', 'count() = count() + 1', 'count.set(n => n + 1)'],
    answer: 0,
    explanation:
      'update receives the current value and returns the next one. set takes the new value directly.',
  },
  {
    id: 'signal-cache',
    difficulty: 'Foundation',
    prompt: 'You define computed(() => count() * 2) but never read it. Does its derivation run?',
    choices: [
      'Immediately at creation',
      'On every count write',
      'It waits until it has a consumer that reads it',
    ],
    answer: 2,
    explanation:
      'A computed is lazy. Creating it or writing its source does not call the derivation before a consumer reads it.',
  },
  {
    id: 'signal-branch',
    difficulty: 'Intermediate',
    prompt:
      'After the computed has switched from left to right and been read, what does incrementing left do?',
    choices: [
      'Always recomputes the result',
      'Leaves the computed valid',
      'Changes the selected branch back to left',
    ],
    answer: 1,
    explanation:
      'Angular replaces the tracked dependencies with the reads from the latest execution. That execution no longer read left.',
  },
  {
    id: 'signal-untracked',
    difficulty: 'Intermediate',
    prompt:
      'An effect tracks user() and samples untracked(counter). What does changing counter alone do?',
    choices: ['Nothing to this effect', 'Reruns the effect', 'Destroys the effect'],
    answer: 0,
    explanation:
      'untracked reads the current value without registering a dependency for the surrounding reactive consumer.',
  },
  {
    id: 'signal-effect',
    difficulty: 'Advanced',
    prompt:
      'An effect opens a connection based on a signal. Where should it close the previous connection?',
    choices: [
      'Immediately after opening it',
      'Register a callback with the effect’s onCleanup',
      'Inside the computed derivation',
    ],
    answer: 1,
    explanation:
      'Angular invokes the previous cleanup before the next effect run and also when the effect is destroyed.',
  },
  {
    id: 'signal-mutation',
    difficulty: 'Advanced',
    prompt: 'Why can set(theSameMutatedObject) leave a computed stale?',
    choices: [
      'Signals cannot store objects',
      'Signals always queue another change in a later task',
      'Default equality sees the same object identity',
    ],
    answer: 2,
    explanation:
      'The write is equal under Object.is. Use a new object on the changed path to notify dependents.',
  },
];
