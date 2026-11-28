import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'mapping-latest',
    difficulty: 'Foundation',
    prompt:
      'A route changes from A to B while A is loading. Only B should update the view. Which operator fits?',
    choices: ['concatMap', 'switchMap', 'mergeMap'],
    answer: 1,
    explanation:
      'switchMap unsubscribes the previous inner Observable and subscribes to the latest one.',
  },
  {
    id: 'mapping-order',
    difficulty: 'Foundation',
    prompt:
      'Every save must run, in trigger order, with one save active at a time. Which operator fits?',
    choices: ['concatMap', 'exhaustMap', 'switchMap'],
    answer: 0,
    explanation:
      'concatMap queues triggers and starts the next inner when the active inner completes.',
  },
  {
    id: 'mapping-exhaust',
    difficulty: 'Intermediate',
    prompt:
      'A submit click starts a request. A second click arrives during that request. What does exhaustMap do?',
    choices: [
      'Schedules a second request',
      'Cancels and restarts the request',
      'Ignores the second click',
    ],
    answer: 2,
    explanation:
      'exhaustMap skips a trigger while its current inner subscription is active. The skipped trigger is not queued.',
  },
  {
    id: 'mapping-merge',
    difficulty: 'Intermediate',
    prompt:
      'A takes 500 ms. B arrives 100 ms later and takes 150 ms. With two mergeMap slots, what is the response order?',
    choices: ['A, then B', 'B, then A', 'B only'],
    answer: 1,
    explanation: 'Both requests run concurrently. B returns at 250 ms and A at 500 ms.',
  },
  {
    id: 'mapping-error',
    difficulty: 'Advanced',
    prompt:
      'A failed search should display a fallback and keep accepting new terms. Where should catchError go?',
    choices: [
      'Inside the request Observable returned by switchMap',
      'After switchMap around the whole pipeline',
      'Before switchMap on the term stream',
    ],
    answer: 0,
    explanation:
      'Recovering inside the inner request keeps the subscription to the outer search terms alive.',
  },
  {
    id: 'mapping-cancel',
    difficulty: 'Advanced',
    prompt:
      'switchMap unsubscribes an Angular HttpClient POST. Can you assume the server did not apply the write?',
    choices: [
      'Yes, unsubscription rolls back the write',
      'No, the server may already have processed it',
      'Only when the inner is cold',
    ],
    answer: 1,
    explanation:
      'Unsubscription can abort the client request. Server processing and cancellation guarantees belong to the server contract.',
  },
];
