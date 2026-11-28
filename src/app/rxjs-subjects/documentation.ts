import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { rxjsSubjects } from '../topics';

@Component({ imports: [RouterLink], templateUrl: './documentation.html' })
export class Documentation {
  constructor() {
    inject(Progress).record(rxjsSubjects.id, 'docs');
  }
}
