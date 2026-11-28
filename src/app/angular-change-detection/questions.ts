import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'cd-default',
    difficulty: 'Foundation',
    prompt: 'In Angular 22, which strategy is used when a new component omits changeDetection?',
    choices: ['Eager', 'OnPush', 'A separate Zone.js strategy'],
    answer: 1,
    explanation:
      'OnPush is the default in Angular 22. Eager is the current name for the older Default strategy.',
  },
  {
    id: 'cd-mutation',
    difficulty: 'Intermediate',
    prompt:
      'A parent click mutates a property of a shared input object. The OnPush child is clean and receives no other notification. What happens?',
    choices: [
      'The child must rerender because a nested property changed',
      'The child can remain stale because the bound input identity did not change',
      'Angular throws because object inputs are immutable',
    ],
    answer: 1,
    explanation:
      'Angular sees the same bound object. Replace it with a new reference or otherwise notify the child when a refresh is appropriate.',
  },
  {
    id: 'cd-event',
    difficulty: 'Intermediate',
    prompt:
      'An OnPush child handles a bound click. Which sibling is guaranteed eligible simply because of that click?',
    choices: [
      'Every OnPush sibling',
      'Only siblings with the same input',
      'No unrelated clean OnPush sibling',
    ],
    answer: 2,
    explanation:
      'The event marks its own view and affects its ancestors. Clean OnPush siblings without a change can still be skipped.',
  },
  {
    id: 'cd-signal',
    difficulty: 'Foundation',
    prompt: 'A callback updates a signal read by an OnPush template. What notifies Angular?',
    choices: [
      'The signal write',
      'A mandatory NgZone.run() wrapper',
      'A manual subscription to the signal',
    ],
    answer: 0,
    explanation:
      'A template-read signal marks its reactive consumer when the value changes. This notification works in a zoneless app.',
  },
  {
    id: 'cd-async',
    difficulty: 'Intermediate',
    prompt:
      'A stable Observable reference keeps emitting into AsyncPipe. Why can an OnPush template refresh?',
    choices: [
      'The input reference changes on every emission',
      'AsyncPipe marks the view for check on a new asynchronous value',
      'AsyncPipe changes the component to Eager',
    ],
    answer: 1,
    explanation:
      'The pipe owns a subscription and marks its view when an asynchronous emission arrives. The Observable object can keep the same identity.',
  },
  {
    id: 'cd-mark',
    difficulty: 'Advanced',
    prompt:
      'An external callback writes a plain component field in a zoneless app. Which API requests an Angular-managed check?',
    choices: [
      'markForCheck()',
      'detectChanges() schedules the same future check',
      'Writing any plain field is enough',
    ],
    answer: 0,
    explanation:
      'markForCheck marks the view for a scheduled check. detectChanges performs a local check immediately, and plain field assignment alone sends no notification.',
  },
];
