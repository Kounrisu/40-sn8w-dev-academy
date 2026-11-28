import{M as Lo,S as Fv,f as Qt,ot as jy,st as ka}from"./main-GIPPEZDC.js";var s=class r{static ɵfac=function(i){return new(i||r)};static ɵcmp=jy({type:r,selectors:[[`ng-component`]],decls:139,vars:0,consts:[[1,`prose`],[1,`lede`],[`aria-label`,`On this page`,1,`panel`],[`routerLink`,`.`,`fragment`,`inference`],[`routerLink`,`.`,`fragment`,`constraints`],[`routerLink`,`.`,`fragment`,`conditional`],[`routerLink`,`.`,`fragment`,`rxjs`],[`routerLink`,`.`,`fragment`,`drills`],[`id`,`inference`],[`tabindex`,`0`,`aria-label`,`Generic identity example`],[`tabindex`,`0`,`aria-label`,`Generic input and output inference`],[`id`,`constraints`],[`tabindex`,`0`,`aria-label`,`Generic property access`],[`tabindex`,`0`,`aria-label`,`Generic type with default`],[`id`,`conditional`],[`tabindex`,`0`,`aria-label`,`Type inference inside a conditional type`],[`id`,`rxjs`],[`tabindex`,`0`,`aria-label`,`Angular and RxJS generics`],[`tabindex`,`0`,`aria-label`,`Constructor constraint example`],[`id`,`drills`],[1,`panel`,`timeline`],[`tabindex`,`0`,`aria-label`,`Pluck solution`],[`tabindex`,`0`,`aria-label`,`Generic callback wrapper`],[`href`,`https://www.typescriptlang.org/docs/handbook/2/generics.html`],[`href`,`https://www.typescriptlang.org/docs/handbook/2/conditional-types.html`],[`routerLink`,`/learn/rxjs/subjects/docs`,1,`button`]],template:function(i,d){i&1&&(Lo(0,`article`,0)(1,`h1`),Fv(2,`TypeScript generics`),ka(),Lo(3,`p`,1),Fv(4,` A generic is a relationship between types. A caller chooses a type, often by inference, and TypeScript carries that choice through parameters, return values, or members. `),ka(),Lo(5,`nav`,2)(6,`ul`)(7,`li`)(8,`a`,3),Fv(9,`Inference and explicit type arguments`),ka()(),Lo(10,`li`)(11,`a`,4),Fv(12,`Constraints, keyof and indexed access`),ka()(),Lo(13,`li`)(14,`a`,5),Fv(15,`Conditional types and infer`),ka()(),Lo(16,`li`)(17,`a`,6),Fv(18,`RxJS and Angular examples`),ka()(),Lo(19,`li`)(20,`a`,7),Fv(21,`Coding-game drills`),ka()()()(),Lo(22,`h2`,8),Fv(23,`Inference and explicit type arguments`),ka(),Lo(24,`pre`,9)(25,`code`),Fv(26,`function identity<T>(value: T): T {
  return value;
}

const id = identity(42);             // T inferred from 42
const count = identity<number>(42); // explicit T = number`),ka()(),Lo(27,`p`),Fv(28,` The implementation must work for every permitted T. This preserves the relationship between argument and result, whereas `),Lo(29,`code`),Fv(30,`any`),ka(),Fv(31,` bypasses checking and `),Lo(32,`code`),Fv(33,`unknown`),ka(),Fv(34,` loses the specific return type until narrowed. Consider `),Lo(35,`code`),Fv(36,`T | undefined`),ka(),Fv(37,` when a function may return no value. `),ka(),Lo(38,`pre`,10)(39,`code`),Fv(40,`function project<T, U>(items: readonly T[], fn: (item: T) => U): U[] {
  return items.map(fn);
}

const lengths = project(['a', 'bb'], text => text.length); // number[]`),ka()(),Lo(41,`h2`,11),Fv(42,`Constraints, keyof and indexed access`),ka(),Lo(43,`pre`,12)(44,`code`),Fv(45,`function get<T extends object, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

const person = { id: 1, name: 'Ada' };
const name = get(person, 'name'); // string
// get(person, 'age');          // compile-time error`),ka()(),Lo(46,`p`)(47,`code`),Fv(48,`extends`),ka(),Fv(49,` constrains allowable type arguments. Here `),Lo(50,`code`),Fv(51,`keyof T`),ka(),Fv(52,` produces the legal key union and `),Lo(53,`code`),Fv(54,`T[K]`),ka(),Fv(55,` selects the corresponding property type. A constraint grants access to its members and still preserves the caller’s subtype. If T extends a type with `),Lo(56,`code`),Fv(57,`length`),ka(),Fv(58,`, returning an arbitrary object with a length cannot safely satisfy a return type of T. `),ka(),Lo(59,`pre`,13)(60,`code`),Fv(61,`type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

function unwrap<T>(result: Result<T>): T {
  if (!result.ok) throw result.error;
  return result.value;
}`),ka()(),Lo(62,`h2`,14),Fv(63,`Conditional types and infer`),ka(),Lo(64,`pre`,15)(65,`code`),Fv(66,`type Payload<T> = T extends Observable<infer U> ? U : never;
type Example = Payload<Observable<number>>; // number

type ToArray<T> = T extends unknown ? T[] : never;
type Distributed = ToArray<string | number>; // string[] | number[]

// Wrap both sides to test the union as a whole.
type ToArrayWhole<T> = [T] extends [unknown] ? T[] : never;
type Combined = ToArrayWhole<string | number>; // (string | number)[]`),ka()(),Lo(67,`p`)(68,`code`),Fv(69,`infer`),ka(),Fv(70,` names a type found inside the pattern on the conditional’s right side. Distributivity occurs for a naked type parameter on the left of `),Lo(71,`code`),Fv(72,`extends`),ka(),Fv(73,`. Tuple wrapping avoids it. `),ka(),Lo(74,`h2`,16),Fv(75,`RxJS and Angular examples`),ka(),Lo(76,`pre`,17)(77,`code`),Fv(78,`const current = new BehaviorSubject<User | null>(null);
const names$: Observable<string> = current.pipe(
  filter((user): user is User => user !== null),
  map(user => user.name)
);

readonly user = signal<User | null>(null);
readonly users$ = this.http.get<User[]>('/api/users');`),ka()(),Lo(79,`p`)(80,`code`),Fv(81,`BehaviorSubject<User | null>`),ka(),Fv(82,` makes the seed and later user values legal. The filter narrows the union before the map projects it to a string. `),Lo(83,`code`),Fv(84,`http.get<User[]>`),ka(),Fv(85,` tells the compiler what shape to expect. It does not validate the server response at runtime. Use `),Lo(86,`code`),Fv(87,`unknown`),ka(),Fv(88,` plus a runtime parser or type guard when the shape is uncertain. `),ka(),Lo(89,`p`),Fv(90,` Generic parameters are erased at runtime. You cannot use `),Lo(91,`code`),Fv(92,`instanceof T`),ka(),Fv(93,` or `),Lo(94,`code`),Fv(95,`new T()`),ka(),Fv(96,`. Pass a runtime constructor, factory, or validator when behavior depends on the type. `),ka(),Lo(97,`pre`,18)(98,`code`),Fv(99,`function create<T>(Constructor: new () => T): T {
  return new Constructor();
}`),ka()(),Lo(100,`h2`,19),Fv(101,`Coding-game drills`),ka(),Lo(102,`details`,20)(103,`summary`),Fv(104,`Implement pluck without losing the property type`),ka(),Lo(105,`p`),Fv(106,`Given objects and a key, return exactly the array of corresponding property values.`),ka(),Lo(107,`pre`,21)(108,`code`),Fv(109,`function pluck<T, K extends keyof T>(items: readonly T[], key: K): T[K][] {
  return items.map(item => item[key]);
}`),ka()()(),Lo(110,`details`,20)(111,`summary`),Fv(112,`Explain why T can be less safe than unknown`),ka(),Lo(113,`p`),Fv(114,` A function returning `),Lo(115,`code`),Fv(116,`JSON.parse(text) as T`),ka(),Fv(117,` lets callers request any type and performs no validation. A safer generic boundary accepts `),Lo(118,`code`),Fv(119,`parse: (value: unknown) => T`),ka(),Fv(120,` and passes the parsed JSON through it. The parser establishes the runtime guarantee and provides an inference site for T. `),ka()(),Lo(121,`details`,20)(122,`summary`),Fv(123,`Infer a callback result`),ka(),Lo(124,`p`),Fv(125,` Type a wrapper that accepts a callback, preserves its argument tuple and returns its result. Use a parameter for each relationship. `),ka(),Lo(126,`pre`,22)(127,`code`),Fv(128,`function wrap<Args extends unknown[], R>(fn: (...args: Args) => R) {
  return (...args: Args): R => fn(...args);
}`),ka()()(),Lo(129,`p`),Fv(130,` Read the `),Lo(131,`a`,23),Fv(132,`TypeScript generics handbook`),ka(),Fv(133,` and the `),Lo(134,`a`,24),Fv(135,`conditional types guide`),ka(),Fv(136,` for the formal examples. `),ka(),Lo(137,`a`,25),Fv(138,`RxJS reference`),ka()())},dependencies:[Qt],encapsulation:2})};export{s as Generics};