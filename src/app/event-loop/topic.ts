import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a routerLink="/">Dashboard</a></li>
        <li>JavaScript</li>
        <li aria-current="page">Event Loop</li>
      </ol>
    </nav>
    <h1>JavaScript Event Loop</h1>
    <p class="lede">Follow synchronous code, microtasks, and timer callbacks in execution order.</p>
    <nav class="topic-tabs" aria-label="Event Loop pages">
      <a routerLink="lab" routerLinkActive="active" ariaCurrentWhenActive="page">Interactive Lab</a>
      <a routerLink="docs" routerLinkActive="active" ariaCurrentWhenActive="page">Documentation</a>
    </nav>
    <router-outlet />
  `,
})
export class Topic {}
