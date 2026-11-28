# SN8W Dev Academy

SN8W Dev Academy pairs interactive software engineering labs with technical documentation and practice questions. The catalogue covers the JavaScript event loop, object references and immutability, and RxJS Observables and Subjects.

## Run locally

Use a [supported Node.js version for Angular 22](https://angular.dev/reference/versions), such as Node 24.15 or later in the 24.x series.

```sh
npm ci
npm start
```

Open [the dashboard](http://localhost:4200), [the Event Loop lab](http://localhost:4200/learn/javascript/event-loop/lab), or [the documentation](http://localhost:4200/learn/javascript/event-loop/docs). The Event Loop lab includes a simulation and a separate browser run of each fixed example. The [Object References lab](http://localhost:4200/learn/javascript/object-references/lab) derives an object graph from native JavaScript operations, with a companion [documentation page](http://localhost:4200/learn/javascript/object-references/docs). Progress and theme preferences are stored on the current browser and origin.

## Assessment resources

- [RxJS Subjects lab](http://localhost:4200/learn/rxjs/subjects/lab) and [RxJS documentation and coding-game drills](http://localhost:4200/learn/rxjs/subjects/docs)
- [Angular 15 → 22 migration reference](http://localhost:4200/reference/angular-migration)
- [TypeScript generics reference](http://localhost:4200/reference/typescript-generics)

## Verify changes

```sh
npm run build
npm run lint
npm run format:check
npm test -- --watch=false
npx playwright install chromium
npm run e2e
```

See [project progress](docs/PROGRESS.md) and the [roadmap](docs/ROADMAP.md).
