import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { rxjsSubjects } from '../topics';

@Component({ imports: [RouterLink], templateUrl: './documentation.html' })
export class Documentation {
  protected readonly path = '/learn/' + rxjsSubjects.id + '/docs';
  constructor() {
    inject(Progress).record(rxjsSubjects.id, 'docs');
  }
}
