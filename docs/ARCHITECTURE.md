# Architecture

The Angular shell hosts a searchable topic registry and lazy-loaded standalone routes. The Event Loop parent route owns the common title, breadcrumb and navigation. Its two children provide the lab and documentation. The trace model creates immutable snapshots without waiting on real timers. Lab playback uses RxJS, while a separate runner uses native Promise, queueMicrotask, and timer APIs.

The single-choice practice component takes questions through a signal input and emits mastery. Progress stores three completion flags per topic in localStorage. The code keeps storage failures local so the app remains usable with in-memory progress.
