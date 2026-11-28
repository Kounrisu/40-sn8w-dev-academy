import { describe, expect, it } from 'vitest';
import { searchDocumentation } from './documentation-search';

describe('Documentation search', () => {
  it('indexes headings and body content across modules and assessment references', () => {
    expect(searchDocumentation('dynamic dependencies')[0]).toMatchObject({
      path: '/learn/angular/signals/docs',
      anchor: 'computed',
    });
    expect(
      searchDocumentation('markForCheck').some(
        ({ path }) => path === '/reference/angular-migration',
      ),
    ).toBe(true);
    expect(searchDocumentation('keyof indexed')[0]).toMatchObject({
      path: '/reference/typescript-generics',
      anchor: 'constraints',
    });
    expect(
      searchDocumentation('asyncsubject empty').some(
        ({ path }) => path === '/learn/rxjs/subjects/docs',
      ),
    ).toBe(true);
  });

  it('returns no results for empty or unmatched queries', () => {
    expect(searchDocumentation(' ')).toEqual([]);
    expect(searchDocumentation('zzzz-no-topic')).toEqual([]);
  });
});
