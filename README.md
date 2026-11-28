# SN8W Dev Academy

SN8W Dev Academy pairs interactive software engineering labs with technical documentation and practice questions. The first module covers the JavaScript event loop, Promise reactions, microtasks, timers, and async/await.

## Run locally

Use a [supported Node.js version for Angular 22](https://angular.dev/reference/versions), such as Node 24.15 or later in the 24.x series.

```sh
npm ci
npm start
```

Open [the dashboard](http://localhost:4200), [the Event Loop lab](http://localhost:4200/learn/javascript/event-loop/lab), or [the documentation](http://localhost:4200/learn/javascript/event-loop/docs). The lab includes a simulation and a separate browser run of each fixed example. Progress and theme preferences are stored on the current browser and origin.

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
