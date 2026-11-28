type Profile = { name: string; details: { level: number }; preferences: { theme: string } };
type Bindings = { original: Profile; result: Profile };
type ObjectId = `#${number}`;

interface Property {
  name: string;
  value?: string;
  target?: ObjectId;
}

interface Instruction {
  code: (level: number) => string;
  explanation: string;
  run: (bindings: Bindings, level: number) => Profile;
}

const mutate: Instruction = {
  code: (level) => `result.details.level = ${level};`,
  explanation:
    'The assignment changes the details object. Every reference to that object observes its new level.',
  run: ({ result }, level) => {
    result.details.level = level;
    return result;
  },
};

export const scenarios = [
  { id: 'shared', label: 'Shared reference' },
  { id: 'shallow', label: 'Shallow copy' },
  { id: 'deep', label: 'Deep copy' },
  { id: 'immutable', label: 'Immutable update' },
] as const;

export type Scenario = (typeof scenarios)[number]['id'];

const instructions: Record<Scenario, readonly Instruction[]> = {
  shared: [
    {
      code: () => 'const result = original;',
      explanation:
        'Assignment copies the reference value. Both bindings point to the same profile.',
      run: ({ original }) => original,
    },
    mutate,
  ],
  shallow: [
    {
      code: () => 'const result = { ...original };',
      explanation:
        'Object spread creates a new profile and copies its property values. The nested references are still shared.',
      run: ({ original }) => ({ ...original }),
    },
    {
      code: () => 'result.name = "Grace";',
      explanation:
        'The name is an own property of the new profile. Replacing its string leaves the original name alone.',
      run: ({ result }) => {
        result.name = 'Grace';
        return result;
      },
    },
    mutate,
  ],
  deep: [
    {
      code: () => 'const result = structuredClone(original);',
      explanation: 'Structured cloning creates new objects throughout this plain-data graph.',
      run: ({ original }) => structuredClone(original),
    },
    mutate,
  ],
  immutable: [
    {
      code: (level) =>
        `const result = { ...original, details: { ...original.details, level: ${level} } };`,
      explanation:
        'Copy the profile and its details. The original level stays intact, and the unchanged preferences are shared.',
      run: ({ original }, level) => ({ ...original, details: { ...original.details, level } }),
    },
  ],
};

export function referenceTrace(scenario: Scenario, level: number) {
  const original: Profile = { name: 'Ada', details: { level: 1 }, preferences: { theme: 'light' } };
  const bindings: Bindings = { original, result: original };
  let hasResult = false;
  const ids = new WeakMap<object, ObjectId>();

  function snapshot(line: number, explanation: string) {
    const objects = new Map<ObjectId, { id: ObjectId; properties: Property[] }>();

    function record(object: object): ObjectId {
      let id = ids.get(object);
      if (!id) {
        id = `#${++identityCount}`;
        ids.set(object, id);
      }
      if (!objects.has(id)) {
        const properties: Property[] = [];
        objects.set(id, { id, properties });
        for (const [name, value] of Object.entries(object)) {
          properties.push(
            typeof value === 'object' && value !== null
              ? { name, target: record(value) }
              : { name, value: JSON.stringify(value) },
          );
        }
      }
      return id;
    }

    const variables = line === 0 ? [] : [{ name: 'original', target: record(original) }];
    if (hasResult) variables.push({ name: 'result', target: record(bindings.result) });
    return {
      line,
      explanation,
      variables,
      objects: [...objects.values()],
      comparison: hasResult
        ? {
            root: original === bindings.result,
            details: original.details === bindings.result.details,
            preferences: original.preferences === bindings.result.preferences,
            originalLevel: original.details.level,
            resultLevel: bindings.result.details.level,
          }
        : null,
    };
  }

  let identityCount = 0;
  const operations = instructions[scenario];
  const code = [
    'const original = { name: "Ada", details: { level: 1 }, preferences: { theme: "light" } };',
    ...operations.map((operation) => operation.code(level)),
  ];
  const steps = [
    snapshot(
      0,
      'Start the example to create the original profile. Object IDs will stay consistent within this run.',
    ),
    snapshot(
      1,
      'The original profile points to two separate nested objects, details and preferences.',
    ),
  ];
  for (const [index, operation] of operations.entries()) {
    bindings.result = operation.run(bindings, level);
    hasResult = true;
    steps.push(snapshot(index + 2, operation.explanation));
  }
  return { code, steps };
}
