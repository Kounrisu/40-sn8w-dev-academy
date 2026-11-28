import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'alias-mutation',
    difficulty: 'Foundation',
    prompt: 'After const b = a, what does a.count read if you set b.count = 4?',
    choices: ['4', 'The previous count', 'undefined'],
    answer: 0,
    explanation:
      'Both bindings point to the same object. Assigning an own property through b updates the object a points to.',
  },
  {
    id: 'spread-details',
    difficulty: 'Intermediate',
    prompt:
      'For const copy = { ...original }, which identity checks pass if details is an enumerable object property?',
    choices: ['Both root and details match', 'Only the nested details match', 'Neither matches'],
    answer: 1,
    explanation:
      'Spread creates a new outer object and copies each property value. The details value is a reference to the existing nested object.',
  },
  {
    id: 'structured-clone',
    difficulty: 'Intermediate',
    prompt: 'Which value can structuredClone clone while preserving its type?',
    choices: ['A function', 'A DOM element', 'A Date'],
    answer: 2,
    explanation:
      'The structured clone algorithm supports Date values. Functions and DOM elements cannot be cloned with this API.',
  },
  {
    id: 'update-path',
    difficulty: 'Advanced',
    prompt:
      'To update profile.details.level immutably while sharing preferences, which objects need new identities?',
    choices: ['Only profile', 'Profile and details', 'Profile, details and preferences'],
    answer: 1,
    explanation:
      'Copy the changed object and each ancestor along its path. The unchanged preferences object can remain shared when future updates also preserve immutability.',
  },
];
