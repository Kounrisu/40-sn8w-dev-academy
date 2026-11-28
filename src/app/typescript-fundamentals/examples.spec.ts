import { describe, expect, it } from 'vitest';
import { examples } from './examples.generated';

describe('Compiler-backed TypeScript lab cases', () => {
  it.each([
    ['Infer a property type', 'string'],
    ['Infer an output from a callback', 'number[]'],
    ['Guard an unknown value', 'string'],
    ['Check an exhaustive union', 'never'],
    ['Unwrap an async return type', '{ id: number; active: boolean; }'],
  ])('reports the strict result type for %s', (title, type) => {
    expect(examples.find((example) => example.title === title)).toMatchObject({
      type,
      diagnostics: [],
    });
  });

  it.each([
    ['Reject an unknown key', 2345],
    ['Access an unknown value too early', 18046],
    ['Find a missing union case', 2345],
    ['Reject an extra PATCH field', 2353],
  ])('reports a source diagnostic for %s', (title, code) => {
    const example = examples.find((item) => item.title === title)!;
    expect(example.diagnostics).toEqual([expect.objectContaining({ code })]);
    expect(example.source.split('\n')[example.diagnostics[0].line - 1]).toContain('result');
  });
});
