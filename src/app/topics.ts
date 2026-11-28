export const eventLoop = {
  id: 'javascript/event-loop',
  category: 'JavaScript',
  title: 'Event Loop',
  heading: 'JavaScript Event Loop',
  description: 'Trace the call stack, browser timers, Promise reactions, and async/await.',
};

export const objectReferences = {
  id: 'javascript/object-references',
  category: 'JavaScript',
  title: 'Object References and Immutability',
  heading: 'JavaScript Object References and Immutability',
  description:
    'See which objects are shared, how mutations propagate, and what each copy actually creates.',
};

export const rxjsSubjects = {
  id: 'rxjs/subjects',
  category: 'RxJS',
  title: 'Observables and Subjects',
  heading: 'RxJS Observables and Subjects',
  description: 'Compare subscriber timing, replay, completion, and errors using real RxJS streams.',
};
export const rxjsMapping = {
  id: 'rxjs/higher-order-mapping',
  category: 'RxJS',
  title: 'Higher-Order Mapping',
  heading: 'RxJS Higher-Order Mapping',
  description:
    'Compare how switchMap, mergeMap, concatMap, and exhaustMap handle overlapping HTTP requests.',
};
export const angularSignals = {
  id: 'angular/signals',
  category: 'Angular',
  title: 'Signals',
  heading: 'Angular Signals',
  description: 'Inspect writable signals, lazy computed values, effects, and dynamic dependencies.',
};
export const angularChangeDetection = {
  id: 'angular/change-detection',
  category: 'Angular',
  title: 'Change Detection and OnPush',
  heading: 'Angular Change Detection and OnPush',
  description:
    'Compare Eager (legacy Default) and OnPush with input identity, events, signals, AsyncPipe, and markForCheck.',
};
export const typescriptFundamentals = {
  id: 'typescript/fundamentals',
  category: 'TypeScript',
  title: 'Fundamentals',
  heading: 'TypeScript Fundamentals',
  description: 'Predict compiler output for generics, narrowing, and utility types.',
};
export const angularDiLifecycle = {
  id: 'angular/dependency-injection-lifecycle',
  category: 'Angular',
  title: 'Dependency Injection and Lifecycle',
  heading: 'Angular Dependency Injection and Lifecycle',
  description: 'Compare provider scopes, resolve typed tokens, and observe real component hooks.',
};
export const topics = [
  eventLoop,
  objectReferences,
  rxjsSubjects,
  rxjsMapping,
  angularSignals,
  angularChangeDetection,
  typescriptFundamentals,
  angularDiLifecycle,
];
