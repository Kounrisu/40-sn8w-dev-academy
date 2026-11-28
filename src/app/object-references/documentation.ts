import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { objectReferences } from '../topics';

@Component({
  imports: [RouterLink],
  templateUrl: './documentation.html',
})
export class Documentation {
  constructor() {
    inject(Progress).record(objectReferences.id, 'docs');
  }
}
