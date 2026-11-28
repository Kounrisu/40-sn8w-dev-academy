const property = `function get<T extends object, K extends keyof T>(value: T, key: K): T[K] {
  return value[key];
}
const user = { id: 7, name: 'Ada' };`;

const response = `type Reply =
  | { kind: 'ok'; value: number }
  | { kind: 'error'; message: string }
  | { kind: 'pending' };

function assertNever(value: never): never {
  throw new Error(String(value));
}`;

const draft = `type User = { id: number; name: string; email: string };
type Update = Partial<Pick<User, 'name' | 'email'>>;`;

export const cases = [
  {
    group: 'Generics',
    title: 'Infer a property type',
    explanation:
      'K is inferred as "name". The indexed access T[K] gives the value type string and preserves the relationship between key and output.',
    source: property + "\nconst result = get(user, 'name');",
  },
  {
    group: 'Generics',
    title: 'Reject an unknown key',
    explanation:
      'K must be a key of the inferred object. "age" is outside the union "id" | "name".',
    source: property + "\nconst result = get(user, 'age');",
  },
  {
    group: 'Generics',
    title: 'Infer an output from a callback',
    explanation:
      'The source supplies T as string. The projection returns a number, so the compiler infers U as number and returns number[].',
    source: `function project<T, U>(items: readonly T[], fn: (item: T) => U): U[] {
  return items.map(fn);
}
const result = project(['a', 'abc'], text => text.length);`,
  },
  {
    group: 'Narrowing',
    title: 'Guard an unknown value',
    explanation:
      'Inside the typeof branch the compiler treats value as string, so toUpperCase is safe. The outer input remains unknown.',
    source: `function format(value: unknown) {
  if (typeof value === 'string') {
    const result = value;
    return result.toUpperCase();
  }
  return '';
}`,
  },
  {
    group: 'Narrowing',
    title: 'Access an unknown value too early',
    explanation:
      'unknown accepts any input, but member access needs a proof such as typeof or a validated type predicate.',
    source: `function format(value: unknown) {
  const result = value.toUpperCase();
  return result;
}`,
  },
  {
    group: 'Narrowing',
    title: 'Check an exhaustive union',
    explanation: 'After every discriminant is handled, the default branch narrows reply to never.',
    source:
      response +
      `
function render(reply: Reply): string {
  switch (reply.kind) {
    case 'ok': return String(reply.value);
    case 'error': return reply.message;
    case 'pending': return 'Loading';
    default:
      const result = reply;
      return assertNever(result);
  }
}`,
  },
  {
    group: 'Narrowing',
    title: 'Find a missing union case',
    explanation:
      'The default branch can still receive a pending reply. Passing that remaining type to assertNever produces a diagnostic.',
    source:
      response +
      `
function render(reply: Reply): string {
  switch (reply.kind) {
    case 'ok': return String(reply.value);
    case 'error': return reply.message;
    default:
      const result = reply;
      return assertNever(result);
  }
}`,
  },
  {
    group: 'Utility types',
    title: 'Compose Partial and Pick',
    explanation:
      'Pick selects the editable fields. Partial makes those fields optional, so a patch can contain just the name.',
    source: draft + "\nconst result: Update = { name: 'Grace' };",
  },
  {
    group: 'Utility types',
    title: 'Reject an extra PATCH field',
    explanation:
      'id was excluded by Pick. TypeScript flags an extra property in this fresh object literal. This check is not runtime validation or a general exact-object guarantee.',
    source: draft + "\nconst result: Update = { id: 42, name: 'Grace' };",
  },
  {
    group: 'Utility types',
    title: 'Unwrap an async return type',
    explanation:
      'ReturnType selects the function output and Awaited unwraps the Promise. The resulting type describes the resolved payload.',
    source: `async function load() {
  return { id: 7, active: true };
}
type Payload = Awaited<ReturnType<typeof load>>;
const result: Payload = { id: 9, active: false };`,
  },
];
