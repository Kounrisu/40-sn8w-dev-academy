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
export const topics = [eventLoop, objectReferences, rxjsSubjects];
