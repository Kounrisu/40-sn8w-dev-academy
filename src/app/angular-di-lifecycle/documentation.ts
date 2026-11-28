import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { angularDiLifecycle } from '../topics';

@Component({
  imports: [RouterLink],
  templateUrl: './documentation.html',
  styles: '.prose { overflow-wrap: anywhere; }',
})
export class Documentation {
  protected readonly path = '/learn/' + angularDiLifecycle.id + '/docs';
  constructor() {
    inject(Progress).record(angularDiLifecycle.id, 'docs');
  }
}
