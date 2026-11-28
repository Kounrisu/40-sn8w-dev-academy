import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { angularChangeDetection } from '../topics';

@Component({ imports: [RouterLink], templateUrl: './documentation.html' })
export class Documentation {
  constructor() {
    inject(Progress).record(angularChangeDetection.id, 'docs');
  }
}
