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
  constructor() {
    inject(Progress).record(angularDiLifecycle.id, 'docs');
  }
}
