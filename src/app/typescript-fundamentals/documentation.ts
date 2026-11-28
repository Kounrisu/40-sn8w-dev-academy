import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { typescriptFundamentals } from '../topics';

@Component({ imports: [RouterLink], templateUrl: './documentation.html' })
export class Documentation {
  protected readonly path = '/learn/' + typescriptFundamentals.id + '/docs';

  constructor() {
    inject(Progress).record(typescriptFundamentals.id, 'docs');
  }
}
