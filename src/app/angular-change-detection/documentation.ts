import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { angularChangeDetection } from '../topics';

@Component({ imports: [RouterLink], templateUrl: './documentation.html' })
export class Documentation {
  protected readonly path = '/learn/' + angularChangeDetection.id + '/docs';

  constructor() {
    inject(Progress).record(angularChangeDetection.id, 'docs');
  }
}
