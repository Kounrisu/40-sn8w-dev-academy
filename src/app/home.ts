import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from './progress';
import { topics } from './topics';

@Component({
  imports: [RouterLink],
  template: `
    <h1>Dashboard</h1>
    <p class="lede">
      Explore how JavaScript runs through hands-on labs, technical documentation, and practice
      questions.
    </p>
    <p><a class="button primary" routerLink="/assessment">Start mock assessment</a></p>
    <h2>Learning catalogue</h2>
    @for (topic of topics; track topic.id) {
      <article class="panel topic-card">
        <p class="eyebrow">{{ topic.category }}</p>
        <h3>{{ topic.title }}</h3>
        <p>{{ topic.description }}</p>
        <ul class="progress-list" aria-label="Topic progress">
          <li>{{ progress.has(topic.id, 'lab') ? 'Lab completed' : 'Lab pending' }}</li>
          <li>
            {{ progress.has(topic.id, 'docs') ? 'Documentation visited' : 'Documentation pending' }}
          </li>
          <li>
            {{ progress.has(topic.id, 'practice') ? 'Practice mastered' : 'Practice pending' }}
          </li>
        </ul>
        <div class="actions">
          <a class="button primary" [routerLink]="'/learn/' + topic.id + '/lab'">{{
            progress.has(topic.id, 'lab') ? 'Revisit lab' : 'Start lab'
          }}</a>
          <a class="button" [routerLink]="'/learn/' + topic.id + '/docs'">Read documentation</a>
        </div>
      </article>
    }
  `,
})
export class Home {
  protected readonly topics = topics;
  protected readonly progress = inject(Progress);
}
