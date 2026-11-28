import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { angularSignals } from '../topics';

@Component({ imports: [RouterLink], templateUrl: './documentation.html' })
export class Documentation {
  protected readonly path = '/learn/' + angularSignals.id + '/docs';

  constructor() {
    inject(Progress).record(angularSignals.id, 'docs');
  }
}
