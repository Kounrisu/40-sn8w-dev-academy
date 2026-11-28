import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { topics } from '../topics';

@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a routerLink="/">Dashboard</a></li>
        <li>{{ topic.category }}</li>
        <li aria-current="page">{{ topic.title }}</li>
      </ol>
    </nav>
    <h1>{{ topic.heading }}</h1>
    <p class="lede">{{ topic.description }}</p>
    <nav class="topic-tabs" [attr.aria-label]="topic.title + ' pages'">
      <a routerLink="lab" routerLinkActive="active" ariaCurrentWhenActive="page">Interactive Lab</a>
      <a routerLink="docs" routerLinkActive="active" ariaCurrentWhenActive="page">Documentation</a>
    </nav>
    <router-outlet />
    <nav class="topic-pagination actions" aria-label="Adjacent topics">
      @if (previous; as item) {
        <a class="button" [routerLink]="'/learn/' + item.id + '/lab'">← {{ item.title }}</a>
      }
      @if (next; as item) {
        <a class="button" [routerLink]="'/learn/' + item.id + '/lab'">{{ item.title }} →</a>
      }
    </nav>
  `,
})
export class Topic {
  private readonly topicId = inject(ActivatedRoute).snapshot.data['topicId'];
  private readonly index = topics.findIndex((topic) => topic.id === this.topicId);
  protected readonly topic = topics[this.index];
  protected readonly previous = topics[this.index - 1];
  protected readonly next = topics[this.index + 1];
}
