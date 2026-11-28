import { describe, expect, it } from 'vitest';
import { referenceTrace, Scenario } from './trace';

const cases: [Scenario, boolean, boolean, boolean, number][] = [
  ['shared', true, true, true, 4],
  ['shallow', false, true, true, 4],
  ['deep', false, false, false, 1],
  ['immutable', false, false, true, 1],
];

describe('Object reference trace', () => {
  it.each(cases)(
    'records identity and mutation for %s',
    (scenario, root, details, preferences, originalLevel) => {
      const { steps } = referenceTrace(scenario, 4);
      const last = steps.at(-1);
      expect(last?.comparison).toEqual({
        root,
        details,
        preferences,
        originalLevel,
        resultLevel: 4,
      });
      expect(last?.variables[0].target === last?.variables[1].target).toBe(root);
      expect(steps[1].objects[1].properties).toEqual([{ name: 'level', value: '1' }]);
    },
  );

  it('snapshots a changed root property and nested mutation independently', () => {
    const { steps } = referenceTrace('shallow', 3);
    const final = steps.at(-1)!;
    const [original, result] = final.variables;
    expect(final.objects.find(({ id }) => id === original.target)?.properties[0].value).toBe(
      '"Ada"',
    );
    expect(final.objects.find(({ id }) => id === result.target)?.properties[0].value).toBe(
      '"Grace"',
    );
    expect(steps.at(-2)?.comparison?.originalLevel).toBe(1);
    expect(final.comparison?.originalLevel).toBe(3);
  });
});
