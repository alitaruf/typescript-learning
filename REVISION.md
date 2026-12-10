# TypeScript Learning — Revision Guide

Every runnable example in this repo, with its exact code and what to remember from it. The code blocks are copied from the files in `src/`, so they match the repo as it stands.

## How to run any example

```bash
npm install
npm run run -- src/01-basics/variables.ts
npm run typecheck
```

## Contents

- 01 — Basics (18 files)
- 02 — Types (4 files)
- 03 — Generics (4 files)
- 04 — OOP (9 files)
- 05 — Advanced Types (4 files)
- 06 — Async (5 files)
- 07 — Design Patterns (6 files)
- 08 — AI (6 files)
- Project configuration and layout

---

## 01 — Basics

Folder: `src/01-basics/`

Foundations: type annotations, arrays and tuples, `any` / `unknown` / `void` / `never`, optional and nullish handling, destructuring and spread, narrowing, enums, aliases, interfaces, index signatures, overloads and rest parameters.

### `src/01-basics/variables.ts`

**Covers:** A typed `const` and a typed function that uses a template literal.

**Remember:** Annotate parameters and return types so mistakes are caught at compile time.

```ts
const name: string = "Taruf";

function greet(name: string): string {
    return `Hello, ${name}!`;
}

console.log(greet(name));
```

### `src/01-basics/optioanFunctionalParameters.ts`

**Covers:** Validating input with a boolean-returning helper before using it.

**Remember:** Plain control flow guards the calculation; no special type feature is involved.

```ts
function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}

function isValidPrice(price: number): boolean {
    return price > 0;
}

const price = 500;
const quantity = 3;

if (isValidPrice(price)) {
    const total = calculateTotal(price, quantity);

    console.log(`Price: ${price}`);
    console.log(`Quantity: ${quantity}`);
    console.log(`Total: ${total}`);
} else {
    console.log("Invalid price");
}
```

### `src/01-basics/arraysAndTuples.ts`

**Covers:** Typed arrays (`number[]`, `Array<string>`), fixed-shape tuples, named tuple members, and `readonly` arrays and tuples.

**Remember:** Tuple order and length are checked. `readonly` blocks `push` and index assignment.

```ts
// ─────────────────────────────────────────────
// 1. Typed arrays
// ─────────────────────────────────────────────
const scores: number[] = [90, 85, 77];
const names: Array<string> = ["Ali", "Sara", "Zara"];

function total(nums: number[]): number {
  return nums.reduce((sum, n) => sum + n, 0);
}

console.log(`Total score: ${total(scores)}`);
console.log(`Names: ${names.join(", ")}`);

// ─────────────────────────────────────────────
// 2. Tuples - a fixed-length array where each
//    position has its own known type
// ─────────────────────────────────────────────
let user: [string, number]; // [name, age]
user = ["Taruf", 28];

console.log(`User: ${user[0]}, Age: ${user[1]}`);

// Wrong order or wrong type would be a compile error:
// user = [28, "Taruf"];

// ─────────────────────────────────────────────
// 3. Named tuple members (labels are for
//    readability only - order still matters)
// ─────────────────────────────────────────────
type HttpResponse = [status: number, message: string];

function logResponse(response: HttpResponse): void {
  const [status, message] = response;
  console.log(`Status ${status}: ${message}`);
}

logResponse([200, "OK"]);
logResponse([404, "Not Found"]);

// ─────────────────────────────────────────────
// 4. Readonly arrays and tuples - prevents
//    mutation after creation
// ─────────────────────────────────────────────
const point: readonly [number, number] = [10, 20];
console.log(`Point: (${point[0]}, ${point[1]})`);

// point[0] = 99;      // Error: readonly
// point.push(30);     // Error: push doesn't exist on a readonly tuple
```

### `src/01-basics/specialTypes.ts`

**Covers:** `any` vs `unknown`, `void`, `never` for exhaustive checks, and `as` assertions.

**Remember:** `unknown` must be narrowed before use. `as` is a compile-time claim, not a runtime check.

```ts
// ─────────────────────────────────────────────
// 1. `any` - turns type checking OFF for a value.
//    Avoid it: mistakes only show up at runtime.
// ─────────────────────────────────────────────
let anything: any = "hello";
anything = 42;
anything = { id: 1 };

// TypeScript does not complain here, but this would crash at runtime:
// anything.toUpperCase();

// ─────────────────────────────────────────────
// 2. `unknown` - the safe alternative to `any`.
//    You can store anything in it, but you must
//    check its type before using it.
// ─────────────────────────────────────────────
function describe(value: unknown): string {
  if (typeof value === "string") {
    return `String of length ${value.length}`;
  }
  if (typeof value === "number") {
    return `Number: ${value.toFixed(2)}`;
  }
  return "Something else";
}

console.log(describe("TypeScript"));
console.log(describe(3.14159));
console.log(describe(true));

// ─────────────────────────────────────────────
// 3. `void` - a function that returns nothing
// ─────────────────────────────────────────────
function logMessage(message: string): void {
  console.log(`LOG: ${message}`);
}

logMessage("void functions just do something");

// ─────────────────────────────────────────────
// 4. `never` - a value that can never happen.
//    Used for functions that never return, and
//    for exhaustive checks on unions.
// ─────────────────────────────────────────────
function fail(message: string): never {
  throw new Error(message);
}

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.size ** 2;
    default: {
      // If a new Shape is added and not handled above, this line
      // becomes a compile error because `shape` is no longer `never`.
      const unhandled: never = shape;
      return fail(`Unhandled shape: ${JSON.stringify(unhandled)}`);
    }
  }
}

console.log(`Circle area: ${area({ kind: "circle", radius: 2 }).toFixed(2)}`);
console.log(`Square area: ${area({ kind: "square", size: 3 })}`);

// ─────────────────────────────────────────────
// 5. Type assertions (`as`) - you tell TypeScript
//    the type. It is NOT a runtime check, so only
//    use it when you know more than the compiler.
// ─────────────────────────────────────────────
const json = '{"id": 7, "name": "Laptop"}';
const parsed = JSON.parse(json) as { id: number; name: string };

console.log(`Parsed: #${parsed.id} ${parsed.name}`);
```

### `src/01-basics/optionalAndNullish.ts`

**Covers:** Optional `?` properties, `readonly` properties, optional chaining `?.`, and nullish coalescing `??`.

**Remember:** `??` falls back only on `null` or `undefined`, unlike `||`, which also replaces `0`, `""` and `false`.

```ts
// ─────────────────────────────────────────────
// 1. Optional properties (`?`) - a property that
//    may or may not be present on the object
// ─────────────────────────────────────────────
type Profile = {
  username: string;
  bio?: string; // optional - may be undefined
};

function printBio(profile: Profile): void {
  console.log(`Bio: ${profile.bio ?? "No bio provided"}`);
}

printBio({ username: "taruf", bio: "Learning TypeScript" });
printBio({ username: "sara" }); // bio omitted entirely - still valid

// ─────────────────────────────────────────────
// 2. Readonly properties - can be read but not
//    reassigned after the object is created
// ─────────────────────────────────────────────
type Config = {
  readonly apiUrl: string;
  timeoutMs: number;
};

const config: Config = { apiUrl: "https://api.example.com", timeoutMs: 5000 };
config.timeoutMs = 8000; // fine - not readonly
// config.apiUrl = "https://other.com";   // Error: cannot assign to readonly property

console.log(`API: ${config.apiUrl}, timeout: ${config.timeoutMs}ms`);

// ─────────────────────────────────────────────
// 3. Optional chaining (`?.`) - safely access a
//    nested property that might not exist,
//    instead of crashing on `undefined`
// ─────────────────────────────────────────────
type Order = {
  id: number;
  shipping?: {
    address: string;
  };
};

function printShippingAddress(order: Order): void {
  console.log(`Address: ${order.shipping?.address ?? "Not set"}`);
}

printShippingAddress({ id: 1, shipping: { address: "123 Main St" } });
printShippingAddress({ id: 2 }); // no shipping - `?.` short-circuits to undefined

// ─────────────────────────────────────────────
// 4. Nullish coalescing (`??`) - provide a
//    fallback only for null/undefined, unlike `||`
//    which also replaces 0, "", and false
// ─────────────────────────────────────────────
function getDiscount(percent: number | undefined): number {
  return percent ?? 10; // fallback only if percent is null/undefined
}

console.log(`Discount: ${getDiscount(0)}%`); // 0 is a valid discount, kept as-is
console.log(`Discount: ${getDiscount(undefined)}%`); // falls back to 10
```

### `src/01-basics/destructuringAndSpread.ts`

**Covers:** Object and array destructuring (rename, default, rest), destructured parameters, and spread for copying and merging.

**Remember:** In an object spread, later keys override earlier ones.

```ts
// ─────────────────────────────────────────────
// 1. Object destructuring - pull specific
//    properties out of an object into variables
// ─────────────────────────────────────────────
type Book = {
  title: string;
  author: string;
  year: number;
};

const book: Book = { title: "Clean Code", author: "Robert C. Martin", year: 2008 };

const { title, author } = book;
console.log(`${title} by ${author}`);

// Rename while destructuring, and give a default for a missing property
type Settings = { theme?: string; fontSize: number };
const settings: Settings = { fontSize: 14 };
const { theme: colorTheme = "light", fontSize } = settings;
console.log(`Theme: ${colorTheme}, Font size: ${fontSize}`);

// ─────────────────────────────────────────────
// 2. Array destructuring - pull items out of an
//    array by position
// ─────────────────────────────────────────────
const coordinates: [number, number] = [10, 20];
const [x, y] = coordinates;
console.log(`x: ${x}, y: ${y}`);

const scores = [95, 82, 77, 60];
const [first, second, ...rest] = scores; // ...rest collects everything else
console.log(`First: ${first}, Second: ${second}, Rest: ${rest.join(", ")}`);

// ─────────────────────────────────────────────
// 3. Destructuring function parameters - avoids
//    repeating `params.` for every field
// ─────────────────────────────────────────────
function printBook({ title, year }: Book): void {
  console.log(`"${title}" was published in ${year}`);
}

printBook(book);

// ─────────────────────────────────────────────
// 4. Spread operator (`...`) - expand an array or
//    object into a new one, optionally overriding
//    or adding fields
// ─────────────────────────────────────────────
const original = [1, 2, 3];
const withMore = [...original, 4, 5];
console.log(`Original: ${original.join(", ")}`);
console.log(`Extended: ${withMore.join(", ")}`);

const updatedBook: Book = { ...book, year: 2024 }; // copy book, override year
console.log(`Updated year: ${updatedBook.year} (original untouched: ${book.year})`);

// ─────────────────────────────────────────────
// 5. Merging objects with spread - later spreads
//    override earlier ones for matching keys
// ─────────────────────────────────────────────
const defaults = { retries: 3, timeoutMs: 1000 };
const overrides = { timeoutMs: 5000 };
const finalConfig = { ...defaults, ...overrides };
console.log(`Retries: ${finalConfig.retries}, Timeout: ${finalConfig.timeoutMs}ms`);
```

### `src/01-basics/controlFlow.ts`

**Covers:** Control-flow analysis narrowing a `string | number | boolean` variable through `if`/`else`.

**Remember:** TypeScript tracks what was last assigned on each path.

```ts
/////////////control flow analysis
function example() {
  let x: string | number | boolean;

  x = Math.random() < 0.5;

  console.log(x);
  // x: boolean

  if (Math.random() < 0.5) {
    x = "hello";
    console.log(x);
    // x: string
  } else {
    x = 100;
    console.log(x);
    // x: number
  }

  return x;
  // x: string | number
}

example();
```

### `src/01-basics/unions.ts`

**Covers:** A `number | string` parameter narrowed with `typeof`.

**Remember:** Narrow before calling type-specific methods such as `toUpperCase`.

```ts
////////////// union  types and type of
function printId(id: number | string) {
  if (typeof id === "string") {
    // In this branch, id is of type 'string'
    console.log(id.toUpperCase());
  } else {
    // Here, id is of type 'number'
    console.log(id);
  }
}
printId(45)
printId("Khan")
```

### `src/01-basics/typeGuards.ts`

**Covers:** Narrowing with `instanceof`, the `in` operator, and custom `pet is Fish` predicate functions.

**Remember:** A predicate tells TypeScript how to narrow. Passing one to `filter` gives a correctly typed array.

```ts
// ─────────────────────────────────────────────
// 1. `instanceof` - narrows based on which class
//    a value was constructed from
// ─────────────────────────────────────────────
class Dog {
  bark(): void {
    console.log("Woof!");
  }
}

class Cat {
  meow(): void {
    console.log("Meow!");
  }
}

function makeSound(animal: Dog | Cat): void {
  if (animal instanceof Dog) {
    animal.bark(); // TypeScript knows `animal` is a Dog here
  } else {
    animal.meow(); // and a Cat here
  }
}

makeSound(new Dog());
makeSound(new Cat());

// ─────────────────────────────────────────────
// 2. `in` operator - narrows based on whether a
//    property exists on the object
// ─────────────────────────────────────────────
type Circle = { radius: number };
type Square = { side: number };

function area(shape: Circle | Square): number {
  if ("radius" in shape) {
    return Math.PI * shape.radius ** 2; // shape is Circle here
  }
  return shape.side ** 2; // shape is Square here
}

console.log(`Circle area: ${area({ radius: 3 }).toFixed(2)}`);
console.log(`Square area: ${area({ side: 4 })}`);

// ─────────────────────────────────────────────
// 3. Custom type guards - a function that tells
//    TypeScript how to narrow a type, using the
//    special `param is Type` return type
// ─────────────────────────────────────────────
type Fish = { swim: () => void };
type Bird = { fly: () => void };

function isFish(pet: Fish | Bird): pet is Fish {
  return "swim" in pet;
}

function move(pet: Fish | Bird): void {
  if (isFish(pet)) {
    pet.swim(); // narrowed to Fish
  } else {
    pet.fly(); // narrowed to Bird
  }
}

move({ swim: () => console.log("Swimming") });
move({ fly: () => console.log("Flying") });

// ─────────────────────────────────────────────
// 4. Combining a custom guard with array filtering
//    - a common real-world use for `is` guards
// ─────────────────────────────────────────────
const pets: (Fish | Bird)[] = [
  { swim: () => console.log("splash") },
  { fly: () => console.log("flap") },
  { swim: () => console.log("splash") },
];

const fishOnly: Fish[] = pets.filter(isFish); // array is correctly typed as Fish[]
console.log(`Number of fish: ${fishOnly.length}`);
```

### `src/01-basics/enum.ts`

**Covers:** A numeric `enum` and `keyof typeof` to get its string keys as a union.

**Remember:** Numeric enum members start at 0 and increment automatically.

```ts
enum LogLevel {
  ERROR,
  WARN,
  INFO,
  DEBUG,
}
 
/**
 * This is equivalent to:
 * type LogLevelStrings = 'ERROR' | 'WARN' | 'INFO' | 'DEBUG';
 */
type LogLevelStrings = keyof typeof LogLevel;
 
function printImportant(key: LogLevelStrings, message: string) {
  const num = LogLevel[key];
  if (num <= LogLevel.WARN) {
    console.log("Log level key is:", key);
    console.log("Log level value is:", num);
    console.log("Log level message is:", message);
  }
}
printImportant("ERROR", "This is a message");
```

### `src/01-basics/typeAlias.ts`

**Covers:** Type aliases for a primitive, an object shape, a union, and a function signature.

**Remember:** An alias for a primitive is just another name for it, not a distinct type. See `brandedTypesAndAssertions.ts` for that.

```ts
// ─────────────────────────────────────────────
// 1. Aliasing a primitive type
// ─────────────────────────────────────────────
type UserInputSanitizedString = string;

function sanitize(str: string): string {
  return str.trim();
}

function getInput(): string {
  return "  raw user input  ";
}

function sanitizeInput(str: string): UserInputSanitizedString {
  return sanitize(str);
}

let userInput = sanitizeInput(getInput());
console.log(`Sanitized: "${userInput}"`);

// A type alias for a primitive is NOT a distinct ("nominal") type —
// it's just another name for `string`. TypeScript still allows a
// plain, un-sanitized string to be assigned straight back in.
userInput = "new input";
console.log(`Reassigned: "${userInput}"`);

// ─────────────────────────────────────────────
// 2. Aliasing an object shape
// ─────────────────────────────────────────────
type Point = {
  x: number;
  y: number;
};

function printCoord(pt: Point): void {
  console.log(`Point: (${pt.x}, ${pt.y})`);
}

printCoord({ x: 10, y: 20 });

// ─────────────────────────────────────────────
// 3. Aliasing a union of types
// ─────────────────────────────────────────────
type Id = number | string;

function printId(id: Id): void {
  console.log(`ID: ${id}`);
}

printId(101);
printId("e29b41");

// ─────────────────────────────────────────────
// 4. Aliasing a function signature
// ─────────────────────────────────────────────
type BinaryOperation = (a: number, b: number) => number;

const add: BinaryOperation = (a, b) => a + b;
const multiply: BinaryOperation = (a, b) => a * b;

console.log(`add(2, 3) = ${add(2, 3)}`);
console.log(`multiply(2, 3) = ${multiply(2, 3)}`);
```

### `src/01-basics/interface.ts`

**Covers:** A basic interface describing an object shape, used in a function parameter.

**Remember:** Interfaces describe shape; object literals must match it.

```ts
interface User {
  id: number;
  name: string;
  isActive: boolean;
}

function printUser(user: User): void {
  console.log(`ID: ${user.id}`);
  console.log(`Name: ${user.name}`);
  console.log(`Active: ${user.isActive}`);
}

const user: User = {
  id: 101,
  name: "Ali",
  isActive: true
};

printUser(user);
```

### `src/01-basics/indexSignaturesAndKeyof.ts`

**Covers:** Index signatures for dynamic keys, `keyof` for a union of property names, `Record<Keys, Value>`, and a typed `Object.keys` loop.

**Remember:** `Object.keys` returns `string[]`, so it is cast to a `keyof` union to keep access type-safe.

```ts
// ─────────────────────────────────────────────
// 1. Index signatures - describe an object whose
//    exact property names aren't known ahead of
//    time, but whose value type is consistent
// ─────────────────────────────────────────────
type Scoreboard = {
  [playerName: string]: number;
};

const scores: Scoreboard = {
  Ali: 90,
  Sara: 85,
};
scores.Zara = 78; // new keys are allowed as long as the value is a number

console.log(`Ali's score: ${scores.Ali}`);
console.log(`Zara's score: ${scores.Zara}`);

// ─────────────────────────────────────────────
// 2. `keyof` - produces a union of an object
//    type's property names as a type
// ─────────────────────────────────────────────
type Product = {
  id: number;
  name: string;
  price: number;
};

type ProductKey = keyof Product; // "id" | "name" | "price"

function getProductValue(product: Product, key: ProductKey): string | number {
  return product[key];
}

const laptop: Product = { id: 1, name: "Laptop", price: 1200 };
console.log(`name: ${getProductValue(laptop, "name")}`);
console.log(`price: ${getProductValue(laptop, "price")}`);
// getProductValue(laptop, "weight");   // Error: "weight" is not a key of Product

// ─────────────────────────────────────────────
// 3. `Record<Keys, ValueType>` - a built-in
//    shortcut for an object type with a known
//    set of keys, all mapping to the same value type
// ─────────────────────────────────────────────
type Currency = "USD" | "EUR" | "GBP";

const exchangeRates: Record<Currency, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
};

function convertToUsd(amount: number, currency: Currency): number {
  return amount / exchangeRates[currency];
}

console.log(`100 EUR in USD: ${convertToUsd(100, "EUR").toFixed(2)}`);

// ─────────────────────────────────────────────
// 4. Looping over an object's keys with
//    `Object.keys` + `keyof` for full type safety
// ─────────────────────────────────────────────
function describeProduct(product: Product): void {
  (Object.keys(product) as ProductKey[]).forEach((key) => {
    console.log(`${key}: ${product[key]}`);
  });
}

describeProduct(laptop);
```

### `src/01-basics/functionoverload.ts`

**Covers:** Two call signatures and one implementation for `makeDate`.

**Remember:** Only the overload signatures are callable from outside. The implementation signature must accept all of them.

```ts
function makeDate(timestamp: number): Date;
function makeDate(m: number, d: number, y: number): Date;
function makeDate(mOrTimestamp: number, d?: number, y?: number): Date {
  if (d !== undefined && y !== undefined) {
    return new Date(y, mOrTimestamp, d);
  } else {
    return new Date(mOrTimestamp);
  }
}
const d1 = makeDate(12345678);
const d2 = makeDate(5, 5, 5);
//const d3 = makeDate(1, 3);
```

### `src/01-basics/restParameters.ts`

**Covers:** Collecting arguments with `...numbers`, mixing regular and rest parameters, and spreading an array into a call.

**Remember:** A rest parameter must be the last parameter.

```ts
// ─────────────────────────────────────────────
// 1. Rest parameters - collect any number of
//    extra arguments into a single typed array
// ─────────────────────────────────────────────
function sum(...numbers: number[]): number {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(`sum(1, 2) = ${sum(1, 2)}`);
console.log(`sum(1, 2, 3, 4, 5) = ${sum(1, 2, 3, 4, 5)}`);
console.log(`sum() = ${sum()}`); // rest params can also receive zero arguments

// ─────────────────────────────────────────────
// 2. Combining regular parameters with a rest
//    parameter - rest must always come last
// ─────────────────────────────────────────────
function greetAll(greeting: string, ...names: string[]): string {
  return `${greeting}, ${names.join(" and ")}!`;
}

console.log(greetAll("Hello", "Ali"));
console.log(greetAll("Hi", "Sara", "Zara", "Ahmed"));

// ─────────────────────────────────────────────
// 3. Spreading an array into a function call -
//    the reverse of collecting: expand an array
//    into individual arguments
// ─────────────────────────────────────────────
const values = [4, 8, 15, 16, 23, 42];

console.log(`Max: ${Math.max(...values)}`);
console.log(`Min: ${Math.min(...values)}`);
console.log(`Sum via spread: ${sum(...values)}`);

// ─────────────────────────────────────────────
// 4. Rest parameters with a specific object type -
//    useful for functions that accept a variable
//    number of structured items
// ─────────────────────────────────────────────
type Task = { title: string; done: boolean };

function countDone(...tasks: Task[]): number {
  return tasks.filter((task) => task.done).length;
}

const completed = countDone(
  { title: "Write code", done: true },
  { title: "Write tests", done: false },
  { title: "Review PR", done: true },
);

console.log(`Completed tasks: ${completed}`);
```

### `src/01-basics/api/interface.ts`

**Covers:** An exported `Product` interface for reuse across files.

**Remember:** Exports only types here; it does not run anything on its own.

```ts
export interface Product {
    id: number;
    name: string;
    price: number;
    inStock: boolean;
}
```

### `src/01-basics/api/example.ts`

**Covers:** Imports `Product` with `import type` to type an API-shaped object.

**Remember:** `import type` is erased at runtime, so it adds no code.

```ts
import type { Product } from "./interface";

function displayProduct(product: Product): void {
    console.log(`Product: ${product.name}`);
    console.log(`Price: $${product.price}`);
    console.log(`Available: ${product.inStock}`);
}

const product: Product = {
    id: 101,
    name: "Laptop",
    price: 1200,
    inStock: true
};

displayProduct(product);
```

### `src/01-basics/api/test.json`

**Covers:** Sample JSON data matching the `Product` shape. It is data, not a runnable script.

```json
{
    "id": 101,
    "name": "Laptop",
    "price": 1200,
    "inStock": true
}
```

---

## 02 — Types

Folder: `src/02-types/`

Literal types, intersection types, discriminated unions, and `as const`. Interfaces, aliases and unions are covered in 01-basics.

### `src/02-types/literalTypes.ts`

**Covers:** String and numeric literal types, how they narrow `string` and `number`, and how `const` vs `let` affects widening.

**Remember:** `const` keeps the literal type. `let` widens it to the general type.

```ts
// ─────────────────────────────────────────────
// 1. String literal types - a type that only
//    accepts one exact, specific string value
// ─────────────────────────────────────────────
type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction): void {
  console.log(`Moving ${direction}`);
}

move("up");
// move("sideways");   // Error: not one of the allowed literal values

// ─────────────────────────────────────────────
// 2. Numeric literal types - same idea, but
//    with specific numbers instead of strings
// ─────────────────────────────────────────────
type DiceRoll = 1 | 2 | 3 | 4 | 5 | 6;

function rollResult(value: DiceRoll): string {
  return `You rolled a ${value}`;
}

console.log(rollResult(4));
// console.log(rollResult(7));   // Error: 7 is not a valid DiceRoll

// ─────────────────────────────────────────────
// 3. Literal types narrow what a plain
//    string/number type would otherwise allow
// ─────────────────────────────────────────────
function setStatus(status: "loading" | "success" | "error"): void {
  console.log(`Status: ${status}`);
}

setStatus("loading");
setStatus("success");

// ─────────────────────────────────────────────
// 4. `const` narrows to a literal type automatically;
//    `let` widens back to the general type
// ─────────────────────────────────────────────
const fixedDirection = "left"; // type is the literal "left"
let changeableDirection = "left"; // type is widened to string

move(fixedDirection);
// move(changeableDirection);   // Error: string is not assignable to Direction
```

### `src/02-types/intersectionTypes.ts`

**Covers:** Combining types with `&`, combining three types, and intersecting an interface with a type alias.

**Remember:** `A & B` means a value must satisfy both A and B.

```ts
// ─────────────────────────────────────────────
// 1. Intersection types (`&`) combine multiple
//    types into one that has ALL of their members
//    (unions with `|` mean "one OR the other";
//    intersections with `&` mean "all combined")
// ─────────────────────────────────────────────
type Named = {
  name: string;
};

type Aged = {
  age: number;
};

type Person = Named & Aged;

const person: Person = {
  name: "Taruf",
  age: 28,
};

console.log(`Name: ${person.name}, Age: ${person.age}`);

// ─────────────────────────────────────────────
// 2. Combining more than two types
// ─────────────────────────────────────────────
type Employed = {
  company: string;
};

type Employee = Named & Aged & Employed;

const employee: Employee = {
  name: "Sara",
  age: 32,
  company: "Acme Corp",
};

function printEmployee(e: Employee): void {
  console.log(`${e.name} (${e.age}) works at ${e.company}`);
}

printEmployee(employee);

// ─────────────────────────────────────────────
// 3. Intersecting an interface with a type alias
//    works the same way as intersecting two aliases
// ─────────────────────────────────────────────
interface Timestamped {
  createdAt: Date;
}

type LoggedEvent = Timestamped & {
  message: string;
};

const event: LoggedEvent = {
  createdAt: new Date(),
  message: "User logged in",
};

console.log(`[${event.createdAt.toISOString()}] ${event.message}`);
```

### `src/02-types/discriminatedUnions.ts`

**Covers:** Tagged unions with a shared literal `kind`, `switch` narrowing, `assertNever` exhaustiveness checks, and an intersection-based event union.

**Remember:** A shared literal property is what lets TypeScript narrow the union.

```ts
// ─────────────────────────────────────────────
// 1. Discriminated unions - every member shares a
//    common literal "tag" property, which lets
//    TypeScript narrow exactly which one you have
// ─────────────────────────────────────────────
type Circle = { kind: "circle"; radius: number };
type Square = { kind: "square"; side: number };
type Rectangle = { kind: "rectangle"; width: number; height: number };

type Shape = Circle | Square | Rectangle;

// ─────────────────────────────────────────────
// 2. Narrowing with a `switch` on the tag - inside
//    each case, TypeScript knows exactly which
//    member of the union you're working with
// ─────────────────────────────────────────────
function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    case "rectangle":
      return shape.width * shape.height;
  }
}

console.log(`Circle area: ${area({ kind: "circle", radius: 2 }).toFixed(2)}`);
console.log(`Rectangle area: ${area({ kind: "rectangle", width: 3, height: 5 })}`);

// ─────────────────────────────────────────────
// 3. Exhaustiveness checking - a `never`-typed
//    parameter only accepts a value if every case
//    has been handled, catching a forgotten case
//    at compile time instead of at runtime
// ─────────────────────────────────────────────
function assertNever(value: never): never {
  throw new Error(`Unhandled shape: ${JSON.stringify(value)}`);
}

function describe(shape: Shape): string {
  switch (shape.kind) {
    case "circle":
      return `Circle r=${shape.radius}`;
    case "square":
      return `Square side=${shape.side}`;
    case "rectangle":
      return `Rectangle ${shape.width}x${shape.height}`;
    default:
      return assertNever(shape);
  }
}

console.log(describe({ kind: "square", side: 4 }));

// ─────────────────────────────────────────────
// 4. Combining with intersection types - a shared
//    base merged (`&`) into each tagged member,
//    still narrowed the same way as above
// ─────────────────────────────────────────────
type BaseEvent = { timestamp: Date };
type ClickEvent = BaseEvent & { type: "click"; x: number; y: number };
type KeyEvent = BaseEvent & { type: "key"; key: string };
type AppEvent = ClickEvent | KeyEvent;

function handle(event: AppEvent): string {
  switch (event.type) {
    case "click":
      return `Click at (${event.x}, ${event.y})`;
    case "key":
      return `Key: ${event.key}`;
  }
}

console.log(handle({ timestamp: new Date(), type: "click", x: 10, y: 20 }));
console.log(handle({ timestamp: new Date(), type: "key", key: "Enter" }));
```

### `src/02-types/asConstAssertions.ts`

**Covers:** `as const` on a primitive, an array (readonly tuple), and an object (readonly, literal properties), compared with the widened version.

**Remember:** `as const` makes values readonly and literal-typed. `(typeof x)[number]` derives a union from an array.

```ts
// ─────────────────────────────────────────────
// 1. `as const` on a primitive - forces a literal
//    type even on a `let`, which would otherwise
//    widen to the general type (see literalTypes.ts)
// ─────────────────────────────────────────────
function greet(name: "Ali" | "Sara"): string {
  return `Hello, ${name}`;
}

let favorite = "Ali" as const; // type is the literal "Ali", not string
console.log(greet(favorite));

// ─────────────────────────────────────────────
// 2. `as const` on an array - without it, TypeScript
//    would infer a widened, mutable `string[]`. With
//    it, you get a readonly tuple of literal types.
// ─────────────────────────────────────────────
const directions = ["up", "down", "left", "right"] as const;
// directions.push("diagonal");   // Error: push doesn't exist on a readonly tuple
// directions[0] = "down";        // Error: index 0 is readonly

type Direction = (typeof directions)[number]; // "up" | "down" | "left" | "right"

function move(direction: Direction): string {
  return `Moving ${direction}`;
}

console.log(move(directions[0]));

// ─────────────────────────────────────────────
// 3. `as const` on an object - every property
//    becomes readonly, and its value narrows to
//    a literal type instead of widening
// ─────────────────────────────────────────────
const config = {
  env: "production",
  retries: 3,
} as const;
// config.env = "staging";   // Error: 'env' is readonly

function describeConfig(env: "production" | "staging"): string {
  return `Running in ${env}`;
}

console.log(describeConfig(config.env));

// ─────────────────────────────────────────────
// 4. Without `as const`, the same literals widen to
//    `string`/`number`, so they no longer fit a
//    narrower parameter type
// ─────────────────────────────────────────────
const widenedConfig = { env: "production", retries: 3 }; // env: string, retries: number
// describeConfig(widenedConfig.env);   // Error: string is not "production" | "staging"
widenedConfig.env = "staging"; // fine - no `as const`, so env is just a plain string
console.log(`Widened config env is now: ${widenedConfig.env}`);
```

---

## 03 — Generics

Folder: `src/03-generics/`

Generic functions, classes, interfaces and helper functions, with constraints using `extends` and `keyof`.

### `src/03-generics/genericFunctions.ts`

**Covers:** Why generics beat `any`, a generic `first<T>`, two type parameters, an `extends` constraint, and a default type parameter.

**Remember:** `T` is inferred from the arguments. `extends` limits what `T` may be.

```ts
// ─────────────────────────────────────────────
// 1. Why generics? Without them, you'd either
//    lose type safety (`any`) or duplicate the
//    same function for every type.
// ─────────────────────────────────────────────
function firstAny(items: any[]): any {
  return items[0];
}

const bad = firstAny([1, 2, 3]);
// bad.toUpperCase();   // No error here, but this WILL crash at runtime -
//                       // TypeScript lost track of the real type.

// ─────────────────────────────────────────────
// 2. A generic function - `<T>` is a placeholder
//    type, filled in with the real type each time
//    the function is called
// ─────────────────────────────────────────────
function first<T>(items: T[]): T | undefined {
  // `noUncheckedIndexedAccess` makes `items[0]` type as `T | undefined`,
  // since the array could be empty - this signature is honest about that.
  return items[0];
}

const firstNumber = first([1, 2, 3]); // T becomes number
const firstName = first(["Ali", "Sara"]); // T becomes string

console.log(`First number: ${firstNumber}`);
console.log(`First name: ${firstName}`);
// firstNumber.toUpperCase();   // Error - TypeScript knows this is number | undefined

// ─────────────────────────────────────────────
// 3. Multiple type parameters - useful when two
//    values can be different, unrelated types
// ─────────────────────────────────────────────
function pair<A, B>(first: A, second: B): [A, B] {
  return [first, second];
}

const result = pair("age", 28);
console.log(`Pair: ${result[0]} = ${result[1]}`);

// ─────────────────────────────────────────────
// 4. Generic constraints (`extends`) - limit `T`
//    to types that have certain properties, so you
//    can safely use them inside the function
// ─────────────────────────────────────────────
type HasLength = { length: number };

function describeLength<T extends HasLength>(item: T): string {
  return `Length: ${item.length}`;
}

console.log(describeLength("hello")); // string has .length
console.log(describeLength([1, 2, 3, 4])); // array has .length
// console.log(describeLength(42));   // Error - number has no .length

// ─────────────────────────────────────────────
// 5. Default type parameters - used when the
//    caller doesn't specify one
// ─────────────────────────────────────────────
function createEmptyList<T = string>(): T[] {
  return [];
}

const numbers = createEmptyList<number>(); // T explicitly set to number
const strings = createEmptyList(); // T defaults to string

numbers.push(1, 2, 3);
strings.push("a", "b");

console.log(`Numbers: ${numbers.join(", ")}`);
console.log(`Strings: ${strings.join(", ")}`);
```

### `src/03-generics/genericClasses.ts`

**Covers:** A generic `Box<T>`, a typed `Stack<T>`, and `Repository<T extends Identifiable>`.

**Remember:** A class's type parameter is fixed once per instance.

```ts
// ─────────────────────────────────────────────
// 1. A generic class - `<T>` on the class itself
//    means every property/method can share the
//    same placeholder type, fixed once per instance
// ─────────────────────────────────────────────
class Box<T> {
  private contents: T;

  constructor(value: T) {
    this.contents = value;
  }

  getContents(): T {
    return this.contents;
  }

  setContents(value: T): void {
    this.contents = value;
  }
}

const numberBox = new Box<number>(42); // T is fixed to number for this instance
const stringBox = new Box("hello"); // T inferred as string from the constructor arg

console.log(`numberBox: ${numberBox.getContents()}`);
console.log(`stringBox: ${stringBox.getContents()}`);

numberBox.setContents(100);
// numberBox.setContents("oops");   // Error: this Box is locked to number

console.log(`numberBox after update: ${numberBox.getContents()}`);

// ─────────────────────────────────────────────
// 2. A generic class holding a collection - a
//    realistic use case: a typed stack
// ─────────────────────────────────────────────
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }
}

const taskStack = new Stack<string>();
taskStack.push("Write code");
taskStack.push("Write tests");
taskStack.push("Review PR");

console.log(`Stack size: ${taskStack.size}`);
console.log(`Top task: ${taskStack.peek()}`);
console.log(`Popped: ${taskStack.pop()}`);
console.log(`Stack size after pop: ${taskStack.size}`);

// ─────────────────────────────────────────────
// 3. Constraining a class's type parameter -
//    same `extends` rule as generic functions
// ─────────────────────────────────────────────
type Identifiable = { id: number };

class Repository<T extends Identifiable> {
  private records: T[] = [];

  add(record: T): void {
    this.records.push(record);
  }

  findById(id: number): T | undefined {
    return this.records.find((record) => record.id === id);
  }
}

type User = { id: number; name: string };

const userRepo = new Repository<User>();
userRepo.add({ id: 1, name: "Ali" });
userRepo.add({ id: 2, name: "Sara" });

console.log(`Found: ${userRepo.findById(2)?.name}`);
console.log(`Not found: ${userRepo.findById(99)?.name ?? "no user"}`);
```

### `src/03-generics/genericInterfaces.ts`

**Covers:** `ApiResponse<T>`, `Pair<A, B>`, a generic `Comparator<T>` method, and `getProperty<T, K extends keyof T>`.

**Remember:** `K extends keyof T` makes property access typed by the actual key passed in.

```ts
// ─────────────────────────────────────────────
// 1. A generic interface - describes a shape
//    whose property types depend on `T`
// ─────────────────────────────────────────────
interface ApiResponse<T> {
  success: boolean;
  data: T;
}

type Product = { id: number; name: string; price: number };

const productResponse: ApiResponse<Product> = {
  success: true,
  data: { id: 1, name: "Laptop", price: 1200 },
};

const usersResponse: ApiResponse<string[]> = {
  success: true,
  data: ["Ali", "Sara", "Zara"],
};

console.log(`Product: ${productResponse.data.name}`);
console.log(`Users: ${usersResponse.data.join(", ")}`);

// ─────────────────────────────────────────────
// 2. A generic type alias - same idea, written
//    as a `type` instead of an `interface`
// ─────────────────────────────────────────────
type Pair<A, B> = {
  first: A;
  second: B;
};

const nameAge: Pair<string, number> = { first: "Ali", second: 28 };
console.log(`${nameAge.first} is ${nameAge.second} years old`);

// ─────────────────────────────────────────────
// 3. A generic interface with a method - the
//    method's parameter/return types depend on `T`
// ─────────────────────────────────────────────
interface Comparator<T> {
  compare(a: T, b: T): number;
}

const numberComparator: Comparator<number> = {
  compare: (a, b) => a - b,
};

const sortedNumbers = [5, 2, 9, 1].sort(numberComparator.compare);
console.log(`Sorted: ${sortedNumbers.join(", ")}`);

// ─────────────────────────────────────────────
// 4. `keyof` + generics together - a function
//    that only accepts a key that actually exists
//    on the object, and returns the correct value type
// ─────────────────────────────────────────────
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const laptop: Product = { id: 1, name: "Laptop", price: 1200 };

const name = getProperty(laptop, "name"); // inferred as string
const price = getProperty(laptop, "price"); // inferred as number
console.log(`name: ${name}, price: ${price}`);
// getProperty(laptop, "weight");   // Error: "weight" is not a key of Product
```

### `src/03-generics/genericUtilityFunctions.ts`

**Covers:** Hand-written generic `map`, `filter`, `groupBy`, and `merge`.

**Remember:** `map<T, U>` needs two parameters because input and output types can differ.

```ts
// ─────────────────────────────────────────────
// 1. A generic `map` - transforms every item of
//    type `T` into an item of type `U`. Two type
//    parameters are needed because input and
//    output can be completely different types.
// ─────────────────────────────────────────────
function map<T, U>(items: T[], transform: (item: T) => U): U[] {
  const result: U[] = [];
  for (const item of items) {
    result.push(transform(item));
  }
  return result;
}

const numbers = [1, 2, 3, 4];
const doubled = map(numbers, (n) => n * 2); // U inferred as number
const labels = map(numbers, (n) => `#${n}`); // U inferred as string

console.log(`Doubled: ${doubled.join(", ")}`);
console.log(`Labels: ${labels.join(", ")}`);

// ─────────────────────────────────────────────
// 2. A generic `filter` - keeps items of the
//    SAME type `T` that pass a predicate
// ─────────────────────────────────────────────
function filter<T>(items: T[], predicate: (item: T) => boolean): T[] {
  const result: T[] = [];
  for (const item of items) {
    if (predicate(item)) {
      result.push(item);
    }
  }
  return result;
}

const evens = filter(numbers, (n) => n % 2 === 0);
console.log(`Evens: ${evens.join(", ")}`);

// ─────────────────────────────────────────────
// 3. A generic `groupBy` - buckets items into a
//    `Record` keyed by whatever the key function
//    returns, reusing the `keyof`-style pattern
// ─────────────────────────────────────────────
function groupBy<T>(items: T[], getKey: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const key = getKey(item);
    (groups[key] ??= []).push(item);
  }
  return groups;
}

type Task = { title: string; status: "todo" | "done" };

const tasks: Task[] = [
  { title: "Write code", status: "done" },
  { title: "Write tests", status: "todo" },
  { title: "Review PR", status: "done" },
];

const tasksByStatus = groupBy(tasks, (task) => task.status);
console.log(`Done: ${tasksByStatus.done?.length ?? 0}`);
console.log(`Todo: ${tasksByStatus.todo?.length ?? 0}`);

// ─────────────────────────────────────────────
// 4. A generic `merge` - combines two objects
//    into one intersection type, with the
//    second object's fields winning on conflict
// ─────────────────────────────────────────────
function merge<A extends object, B extends object>(a: A, b: B): A & B {
  return { ...a, ...b };
}

const defaults = { retries: 3, timeoutMs: 1000 };
const overrides = { timeoutMs: 5000, verbose: true };

const config = merge(defaults, overrides); // type: { retries, timeoutMs, verbose }
console.log(`retries: ${config.retries}, timeoutMs: ${config.timeoutMs}, verbose: ${config.verbose}`);
```

---

## 04 — OOP

Folder: `src/04-oop/`

Classes, access modifiers, inheritance, abstract classes, composition, method chaining, overloads, mixins, static factories, singletons and the `override` keyword.

### `src/04-oop/classBasics.ts`

**Covers:** Classes, constructors, parameter properties, `public`/`private`, `readonly`, getters and setters, and static members.

**Remember:** A parameter property declares and assigns a field in one line.

```ts
// ─────────────────────────────────────────────
// 1. A basic class - properties, a constructor,
//    and a method
// ─────────────────────────────────────────────
class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  greet(): string {
    return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
  }
}

const person = new Person("Ali", 28);
console.log(person.greet());

// ─────────────────────────────────────────────
// 2. Parameter properties - a shortcut that
//    declares + assigns a property directly from
//    the constructor parameter, no `this.x = x`
// ─────────────────────────────────────────────
class Product {
  constructor(
    public name: string,
    public price: number,
  ) {}
}

const laptop = new Product("Laptop", 1200);
console.log(`${laptop.name}: $${laptop.price}`);

// ─────────────────────────────────────────────
// 3. Access modifiers - control what code outside
//    the class is allowed to touch
//    - public (default): accessible from anywhere
//    - private: only accessible inside this class
//    - protected: this class + subclasses (see inheritance.ts)
// ─────────────────────────────────────────────
class BankAccount {
  public owner: string;
  private balance: number;

  constructor(owner: string, startingBalance: number) {
    this.owner = owner;
    this.balance = startingBalance;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount("Sara", 100);
account.deposit(50);
console.log(`${account.owner}'s balance: $${account.getBalance()}`);
// account.balance;        // Error: 'balance' is private
// account.balance = 999;  // Error: can't reach in from outside the class

// ─────────────────────────────────────────────
// 4. Readonly class properties - set once
//    (in the constructor) and never reassigned
// ─────────────────────────────────────────────
class Order {
  readonly id: number;
  status: "pending" | "shipped";

  constructor(id: number) {
    this.id = id;
    this.status = "pending";
  }
}

const order = new Order(1001);
order.status = "shipped"; // fine - not readonly
// order.id = 2002;        // Error: 'id' is readonly
console.log(`Order #${order.id} is ${order.status}`);

// ─────────────────────────────────────────────
// 5. Getters and setters - look like plain
//    properties from the outside, but run code
// ─────────────────────────────────────────────
class Temperature {
  private celsius: number;

  constructor(celsius: number) {
    this.celsius = celsius;
  }

  get fahrenheit(): number {
    return this.celsius * (9 / 5) + 32;
  }

  set fahrenheit(value: number) {
    this.celsius = (value - 32) * (5 / 9);
  }
}

const temp = new Temperature(25);
console.log(`25°C = ${temp.fahrenheit}°F`);
temp.fahrenheit = 98.6; // uses the setter, stores converted celsius internally
console.log(`After setting 98.6°F: ${temp.fahrenheit.toFixed(1)}°F`);

// ─────────────────────────────────────────────
// 6. Static members - belong to the class itself,
//    not to any individual instance
// ─────────────────────────────────────────────
class Counter {
  static count = 0;

  constructor() {
    Counter.count++;
  }
}

new Counter();
new Counter();
new Counter();
console.log(`Instances created: ${Counter.count}`);
```

### `src/04-oop/inheritance.ts`

**Covers:** `extends`, `super`, method overriding, `protected` members, and `instanceof` across a chain.

**Remember:** `super()` must run before `this` is used in a subclass constructor.

```ts
// ─────────────────────────────────────────────
// 1. Inheritance - a child class (`extends`) gets
//    everything from its parent class
// ─────────────────────────────────────────────
class Animal {
  constructor(public name: string) {}

  move(): string {
    return `${this.name} moves`;
  }
}

class Dog extends Animal {
  bark(): string {
    return `${this.name} barks`;
  }
}

const dog = new Dog("Rex");
console.log(dog.move()); // inherited from Animal
console.log(dog.bark()); // defined on Dog

// ─────────────────────────────────────────────
// 2. `super` - call the parent's constructor and
//    methods from inside the child class
// ─────────────────────────────────────────────
class Bird extends Animal {
  constructor(
    name: string,
    public canFly: boolean,
  ) {
    super(name); // must run before using `this`
  }

  move(): string {
    const base = super.move(); // reuse the parent's version
    return this.canFly ? `${base} by flying` : `${base} by walking`;
  }
}

const sparrow = new Bird("Sparrow", true);
const penguin = new Bird("Penguin", false);
console.log(sparrow.move());
console.log(penguin.move());

// ─────────────────────────────────────────────
// 3. Method overriding - a child replaces a parent
//    method with its own version. Calling `move()`
//    on an Animal-typed variable uses the child's
//    version at runtime.
// ─────────────────────────────────────────────
class Fish extends Animal {
  move(): string {
    return `${this.name} swims`;
  }
}

const animals: Animal[] = [new Dog("Rex"), new Fish("Nemo"), new Bird("Owl", true)];
for (const animal of animals) {
  console.log(animal.move()); // each one uses its own move()
}

// ─────────────────────────────────────────────
// 4. `protected` - like `private`, but subclasses
//    CAN access it (outside code still cannot)
// ─────────────────────────────────────────────
class Vehicle {
  protected speed: number = 0;

  accelerate(amount: number): void {
    this.speed += amount;
  }
}

class Car extends Vehicle {
  describe(): string {
    return `Car is going ${this.speed} km/h`; // allowed - protected
  }
}

const car = new Car();
car.accelerate(60);
console.log(car.describe());
// car.speed;   // Error: 'speed' is protected - not accessible from outside

// ─────────────────────────────────────────────
// 5. `instanceof` checks the whole inheritance chain
// ─────────────────────────────────────────────
console.log(`dog is Dog: ${dog instanceof Dog}`);
console.log(`dog is Animal: ${dog instanceof Animal}`);
console.log(`dog is Fish: ${dog instanceof Fish}`);
```

### `src/04-oop/abstractClasses.ts`

**Covers:** Abstract classes and methods, `implements` for several interfaces, and an abstract base combined with an interface.

**Remember:** `abstract` classes cannot be instantiated. A class can implement many interfaces but extend only one class.

```ts
// ─────────────────────────────────────────────
// 1. An abstract class - a blueprint that can't
//    be instantiated directly. It exists only to
//    be extended by other classes.
// ─────────────────────────────────────────────
abstract class Shape {
  constructor(public name: string) {}

  // Abstract method: no body here. Every subclass MUST implement it.
  abstract area(): number;

  // Regular method: shared by all subclasses, written once.
  describe(): string {
    return `${this.name} with area ${this.area().toFixed(2)}`;
  }
}

// const shape = new Shape("generic");   // Error: cannot create an instance of an abstract class

class Circle extends Shape {
  constructor(public radius: number) {
    super("Circle");
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  constructor(
    public width: number,
    public height: number,
  ) {
    super("Rectangle");
  }

  area(): number {
    return this.width * this.height;
  }
}

// class Triangle extends Shape {}   // Error: non-abstract class must implement 'area'

const shapes: Shape[] = [new Circle(2), new Rectangle(3, 4)];
for (const shape of shapes) {
  console.log(shape.describe());
}

// ─────────────────────────────────────────────
// 2. `implements` - a class promises to follow an
//    interface's shape. Unlike `extends`, a class
//    can implement MANY interfaces at once.
// ─────────────────────────────────────────────
interface Printable {
  print(): void;
}

interface Savable {
  save(): void;
}

class Report implements Printable, Savable {
  constructor(private content: string) {}

  print(): void {
    console.log(`Printing report: ${this.content}`);
  }

  save(): void {
    console.log(`Saved report: ${this.content}`);
  }
}

const report = new Report("Q3 sales");
report.print();
report.save();

// ─────────────────────────────────────────────
// 3. Abstract class + interface together - a
//    common pattern: the abstract class provides
//    shared behaviour, the interface defines the
//    contract that every implementation must meet.
// ─────────────────────────────────────────────
interface Notifier {
  send(message: string): void;
}

abstract class BaseNotifier implements Notifier {
  send(message: string): void {
    const formatted = this.format(message);
    console.log(`[${this.channel()}] ${formatted}`);
  }

  protected format(message: string): string {
    return message.trim();
  }

  protected abstract channel(): string;
}

class EmailNotifier extends BaseNotifier {
  protected channel(): string {
    return "EMAIL";
  }
}

class SmsNotifier extends BaseNotifier {
  protected channel(): string {
    return "SMS";
  }

  protected format(message: string): string {
    return message.slice(0, 40); // SMS has a length limit
  }
}

new EmailNotifier().send("  Your order has shipped  ");
new SmsNotifier().send("Your order has shipped and arrives tomorrow morning.");
```

### `src/04-oop/compositionAndPrivateFields.ts`

**Covers:** Runtime-enforced `#private` fields, composition ("has-a"), polymorphism through an interface, and runtime behaviour swapping.

**Remember:** `#fields` are real JavaScript privacy. The `private` keyword is compile-time only.

```ts
// ─────────────────────────────────────────────
// 1. `#` private fields - the JavaScript-native
//    version of `private`. Enforced at RUNTIME too,
//    not just by the TypeScript compiler.
// ─────────────────────────────────────────────
class Wallet {
  #pin: string;
  balance: number;

  constructor(pin: string, balance: number) {
    this.#pin = pin;
    this.balance = balance;
  }

  checkPin(attempt: string): boolean {
    return this.#pin === attempt;
  }
}

const wallet = new Wallet("1234", 500);
console.log(`Correct PIN: ${wallet.checkPin("1234")}`);
console.log(`Wrong PIN: ${wallet.checkPin("0000")}`);
// wallet.#pin;   // Error: private identifiers are only accessible inside the class

// ─────────────────────────────────────────────
// 2. Composition over inheritance - instead of a
//    class inheriting behaviour, it HOLDS other
//    objects that provide that behaviour ("has-a"
//    instead of "is-a")
// ─────────────────────────────────────────────
class Engine {
  start(): string {
    return "Engine started";
  }
}

class GpsModule {
  locate(): string {
    return "Location: 51.5, -0.12";
  }
}

// Car HAS an engine and a GPS, rather than extending a big base class
class Car {
  constructor(
    private engine: Engine,
    private gps: GpsModule,
  ) {}

  drive(): void {
    console.log(this.engine.start());
    console.log(this.gps.locate());
  }
}

const car = new Car(new Engine(), new GpsModule());
car.drive();

// ─────────────────────────────────────────────
// 3. Polymorphism through an interface - code that
//    depends on the interface works with ANY class
//    that implements it, with no shared parent needed
// ─────────────────────────────────────────────
interface PaymentMethod {
  pay(amount: number): string;
}

class CreditCard implements PaymentMethod {
  pay(amount: number): string {
    return `Charged $${amount} to credit card`;
  }
}

class CryptoWallet implements PaymentMethod {
  pay(amount: number): string {
    return `Sent ${amount} units from crypto wallet`;
  }
}

function checkout(method: PaymentMethod, amount: number): void {
  console.log(method.pay(amount));
}

checkout(new CreditCard(), 40);
checkout(new CryptoWallet(), 40);

// ─────────────────────────────────────────────
// 4. Swapping behaviour at runtime - composition
//    lets you change a dependency without changing
//    the class that uses it
// ─────────────────────────────────────────────
class Checkout {
  constructor(private method: PaymentMethod) {}

  setMethod(method: PaymentMethod): void {
    this.method = method;
  }

  process(amount: number): void {
    console.log(this.method.pay(amount));
  }
}

const checkoutFlow = new Checkout(new CreditCard());
checkoutFlow.process(15);
checkoutFlow.setMethod(new CryptoWallet());
checkoutFlow.process(15);
```

### `src/04-oop/methodChainingAndThisType.ts`

**Covers:** Fluent chaining by returning `this`, and the `this` return type so subclasses keep their own type mid-chain.

**Remember:** Returning `this` (the type) instead of the class name lets subclass methods stay chainable.

```ts
// ─────────────────────────────────────────────
// 1. Method chaining - a method returns `this`,
//    so calls can be strung together one after
//    another
// ─────────────────────────────────────────────
class QueryBuilder {
  private parts: string[] = [];

  select(fields: string): this {
    this.parts.push(`SELECT ${fields}`);
    return this;
  }

  from(table: string): this {
    this.parts.push(`FROM ${table}`);
    return this;
  }

  where(condition: string): this {
    this.parts.push(`WHERE ${condition}`);
    return this;
  }

  build(): string {
    return this.parts.join(" ");
  }
}

const query = new QueryBuilder()
  .select("name, price")
  .from("products")
  .where("price > 100")
  .build();

console.log(query);

// ─────────────────────────────────────────────
// 2. The `this` return type - instead of naming
//    the class, `this` means "the type of whatever
//    object this method was called on". That keeps
//    subclasses chaining with their own type.
// ─────────────────────────────────────────────
class Animal {
  protected sounds: string[] = [];

  makeSound(sound: string): this {
    this.sounds.push(sound);
    return this;
  }

  report(): string {
    return this.sounds.join(" ");
  }
}

class Dog extends Animal {
  wagTail(): this {
    this.sounds.push("(wags tail)");
    return this;
  }
}

// makeSound() returns `this` (typed as Dog here, not Animal),
// so wagTail() is still available mid-chain.
const dogReport = new Dog().makeSound("Woof").wagTail().makeSound("Woof!").report();
console.log(dogReport);

// ─────────────────────────────────────────────
// 3. Chaining with state - each step changes the
//    object, and the chain returns it for the next step
// ─────────────────────────────────────────────
class Cart {
  private items: { name: string; price: number }[] = [];

  add(name: string, price: number): this {
    this.items.push({ name, price });
    return this;
  }

  remove(name: string): this {
    this.items = this.items.filter((item) => item.name !== name);
    return this;
  }

  total(): number {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}

const cart = new Cart().add("Book", 20).add("Pen", 3).add("Bag", 35).remove("Pen");
console.log(`Cart total: $${cart.total()}`);
```

### `src/04-oop/classMethodOverloads.ts`

**Covers:** Overloaded constructors, overloaded methods, and an overload whose return type depends on the input.

**Remember:** All overload signatures come first, followed by one implementation.

```ts
// ─────────────────────────────────────────────
// 1. Overloaded constructors - list each allowed
//    "shape" of arguments, then write ONE real
//    implementation that handles all of them
// ─────────────────────────────────────────────
class Point {
  x: number;
  y: number;

  constructor(x: number, y: number);
  constructor(pair: [number, number]);
  constructor(xOrPair: number | [number, number], y?: number) {
    if (Array.isArray(xOrPair)) {
      [this.x, this.y] = xOrPair;
    } else {
      this.x = xOrPair;
      this.y = y as number;
    }
  }

  toString(): string {
    return `(${this.x}, ${this.y})`;
  }
}

const p1 = new Point(3, 4);
const p2 = new Point([5, 6]);
// new Point(1);        // Error: doesn't match either overload
console.log(`p1: ${p1.toString()}, p2: ${p2.toString()}`);

// ─────────────────────────────────────────────
// 2. Overloaded methods - same idea, but on a
//    regular method instead of the constructor
// ─────────────────────────────────────────────
class Logger {
  log(message: string): void;
  log(code: number, message: string): void;
  log(messageOrCode: string | number, message?: string): void {
    if (typeof messageOrCode === "number") {
      console.log(`[${messageOrCode}] ${message}`);
    } else {
      console.log(messageOrCode);
    }
  }
}

const logger = new Logger();
logger.log("Server started");
logger.log(404, "Not found");
// logger.log(404);     // Error: this overload needs a message too

// ─────────────────────────────────────────────
// 3. Overloads that narrow the RETURN type based
//    on the input - useful when one method's
//    output genuinely depends on which overload matched
// ─────────────────────────────────────────────
class Repository {
  private items = new Map<number, string>([
    [1, "Laptop"],
    [2, "Phone"],
  ]);

  find(id: number): string | undefined;
  find(ids: number[]): (string | undefined)[];
  find(idOrIds: number | number[]): string | undefined | (string | undefined)[] {
    if (Array.isArray(idOrIds)) {
      return idOrIds.map((id) => this.items.get(id));
    }
    return this.items.get(idOrIds);
  }
}

const repo = new Repository();
const one = repo.find(1); // string | undefined
const many = repo.find([1, 2, 3]); // (string | undefined)[]

console.log(`One: ${one}`);
console.log(`Many: ${many.join(", ")}`);
```

### `src/04-oop/interfaceExtensionAndMixins.ts`

**Covers:** Interfaces extending several interfaces, and mixins (`Timestamped`, `Serializable`) that add behaviour to any base class.

**Remember:** A mixin is a function that takes a base class and returns a new class extending it.

```ts
// ─────────────────────────────────────────────
// 1. Interfaces extending interfaces - build a
//    bigger contract out of smaller ones, the
//    same way a class extends a class
// ─────────────────────────────────────────────
interface Named {
  name: string;
}

interface Aged {
  age: number;
}

// Employee requires everything from BOTH parent interfaces, plus its own field
interface Employee extends Named, Aged {
  employeeId: number;
}

class StaffMember implements Employee {
  constructor(
    public name: string,
    public age: number,
    public employeeId: number,
  ) {}
}

const staff = new StaffMember("Ali", 28, 101);
console.log(`${staff.name} (#${staff.employeeId}), age ${staff.age}`);

// ─────────────────────────────────────────────
// 2. Mixins - TypeScript/JavaScript classes only
//    support ONE parent via `extends`. A mixin is a
//    function that takes a base class and returns a
//    new class with extra behaviour bolted on - a way
//    to share behaviour across unrelated classes.
// ─────────────────────────────────────────────
type Constructor<T = {}> = new (...args: any[]) => T;

function Timestamped<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    createdAt = new Date();

    getAge(): number {
      return Date.now() - this.createdAt.getTime();
    }
  };
}

function Serializable<TBase extends Constructor>(Base: TBase) {
  return class extends Base {
    serialize(): string {
      return JSON.stringify(this);
    }
  };
}

class Document {
  constructor(public title: string) {}
}

// Stack both mixins onto the same base class
const TimestampedSerializableDocument = Serializable(Timestamped(Document));

const doc = new TimestampedSerializableDocument("Report.pdf");
console.log(`Title: ${doc.title}`);
console.log(`Age in ms: ${doc.getAge()}`);
console.log(`Serialized: ${doc.serialize()}`);

// ─────────────────────────────────────────────
// 3. Why mixins instead of more inheritance -
//    `Timestamped` and `Serializable` can each be
//    reused on a totally different base class too
// ─────────────────────────────────────────────
class Image {
  constructor(public url: string) {}
}

const TimestampedImage = Timestamped(Image);
const image = new TimestampedImage("photo.png");
console.log(`Image age in ms: ${image.getAge()}`);
```

### `src/04-oop/staticFactoriesAndSingletons.ts`

**Covers:** Private constructors, the singleton `getInstance()`, a static factory that hides subclass creation, and named static factories.

**Remember:** A private constructor forces creation through static methods, which control which instances exist.

```ts
// ─────────────────────────────────────────────
// 1. A private constructor - only the class itself
//    can create instances with `new`. Outside code
//    must go through a static method instead.
// ─────────────────────────────────────────────
class Singleton {
  private static instance: Singleton;

  private constructor(public readonly id: number) {}

  static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton(Math.random());
    }
    return Singleton.instance;
  }
}

// const broken = new Singleton(1);   // Error: constructor is private

const first = Singleton.getInstance();
const second = Singleton.getInstance();
console.log(`Same instance: ${first === second}`);

// ─────────────────────────────────────────────
// 2. A static factory method - hides which concrete
//    subclass gets constructed behind one entry point
// ─────────────────────────────────────────────
abstract class Shape {
  abstract area(): number;
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(private side: number) {
    super();
  }

  area(): number {
    return this.side ** 2;
  }
}

class ShapeFactory {
  static create(kind: "circle" | "square", size: number): Shape {
    switch (kind) {
      case "circle":
        return new Circle(size);
      case "square":
        return new Square(size);
    }
  }
}

const circle = ShapeFactory.create("circle", 2);
console.log(`Circle area: ${circle.area().toFixed(2)}`);

// ─────────────────────────────────────────────
// 3. Private constructor + named static factories -
//    different "flavors" of the same class, with no
//    subclassing needed
// ─────────────────────────────────────────────
class Color {
  private constructor(
    public readonly r: number,
    public readonly g: number,
    public readonly b: number,
  ) {}

  static rgb(r: number, g: number, b: number): Color {
    return new Color(r, g, b);
  }

  static fromHex(hex: string): Color {
    const value = parseInt(hex.replace("#", ""), 16);
    return new Color((value >> 16) & 255, (value >> 8) & 255, value & 255);
  }

  toString(): string {
    return `rgb(${this.r}, ${this.g}, ${this.b})`;
  }
}

console.log(`Color.rgb: ${Color.rgb(255, 0, 0)}`);
console.log(`Color.fromHex: ${Color.fromHex("#00ff00")}`);
```

### `src/04-oop/overrideKeyword.ts`

**Covers:** How a typo'd override silently fails, what `override` catches at compile time, and protection when a base method is renamed.

**Remember:** Always use `override` on overridden methods. It catches typos and base-class renames.

```ts
// ─────────────────────────────────────────────
// 1. Without `override`, a typo'd method name
//    doesn't override the parent - it just creates
//    an unrelated method that happens to look similar
// ─────────────────────────────────────────────
class Base {
  greet(): string {
    return "Hello from Base";
  }
}

class TypoSubclass extends Base {
  greeet(): string {
    // typo: extra "e" - TypeScript has no way to know this was meant to override greet()
    return "Hello from TypoSubclass";
  }
}

console.log(new TypoSubclass().greet()); // still Base.greet() - the bug goes unnoticed

// ─────────────────────────────────────────────
// 2. The `override` keyword states intent explicitly.
//    TypeScript then checks that a method with this
//    exact name actually exists on the base class.
// ─────────────────────────────────────────────
class Correct extends Base {
  override greet(): string {
    return "Hello from Correct";
  }
}

console.log(new Correct().greet());

// class Wrong extends Base {
//   override greeet(): string {   // Error: no 'greeet' member on Base to override
//     return "oops";
//   }
// }

// ─────────────────────────────────────────────
// 3. `override` also protects you when the BASE
//    class changes later - renaming or removing a
//    base method turns every `override` of it into
//    a compile error, so you find every affected
//    subclass immediately instead of at runtime
// ─────────────────────────────────────────────
abstract class Shape {
  abstract area(): number;

  describe(): string {
    return `Area: ${this.area().toFixed(2)}`;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  override area(): number {
    return Math.PI * this.radius ** 2;
  }
}

console.log(new Circle(3).describe());
```

---

## 05 — Advanced Types

Folder: `src/05-advanced-types/`

Mapped and conditional types, template literal types, indexed access types, `satisfies`, recursive types, variadic tuples, branded types and assertion functions.

### `src/05-advanced-types/mappedAndConditionalTypes.ts`

**Covers:** Custom mapped types, `Pick` / `Omit` / `Record`, conditional types, `infer`, and distributive conditional types.

**Remember:** `[K in keyof T]` loops over keys. Conditional types distribute over unions.

```ts
// ─────────────────────────────────────────────
// 1. Mapped types - build a new type by looping
//    over the keys of an existing one and transforming
//    each property's type
// ─────────────────────────────────────────────
interface Task {
  id: number;
  title: string;
  done: boolean;
}

type ReadonlyVersion<T> = {
  readonly [K in keyof T]: T[K];
};

type OptionalVersion<T> = {
  [K in keyof T]?: T[K];
};

const frozenTask: ReadonlyVersion<Task> = { id: 1, title: "Write docs", done: false };
// frozenTask.done = true; // Error: readonly property

const partialTask: OptionalVersion<Task> = { title: "Just a title" };

// ─────────────────────────────────────────────
// 2. The built-in utility types are themselves just
//    mapped types - `Partial`, `Readonly`, and `Pick`
//    do what the two above do (plus field selection)
// ─────────────────────────────────────────────
type TaskPreview = Pick<Task, "id" | "title">;
type TaskWithoutId = Omit<Task, "id">;
type TaskLookup = Record<number, Task>;

const preview: TaskPreview = { id: 1, title: "Write docs" };
const lookup: TaskLookup = { 1: { id: 1, title: "Write docs", done: false } };

// ─────────────────────────────────────────────
// 3. Conditional types - choose between two types
//    based on whether one type is assignable to
//    another, written as `T extends U ? X : Y`
// ─────────────────────────────────────────────
type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">; // true
type B = IsString<42>; // false

// ─────────────────────────────────────────────
// 4. `infer` - extract a type from inside another
//    type while pattern-matching in a conditional type
// ─────────────────────────────────────────────
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Unwrapped = UnwrapPromise<Promise<string>>; // string
type AlreadyPlain = UnwrapPromise<number>; // number

function logUnwrapped(value: Unwrapped, other: AlreadyPlain): void {
  console.log(`Unwrapped: ${value}, AlreadyPlain: ${other}`);
}

logUnwrapped("resolved value", 42);

// ─────────────────────────────────────────────
// 5. Distributive conditional types - when T is a
//    union, `T extends U ? X : Y` applies to each
//    member of the union separately
// ─────────────────────────────────────────────
type ToArray<T> = T extends unknown ? T[] : never;

type StringOrNumberArray = ToArray<string | number>; // string[] | number[]

const mixed: StringOrNumberArray = ["a", "b"];
console.log(mixed);

console.log(frozenTask, partialTask, preview, lookup);
```

### `src/05-advanced-types/templateLiteralAndIndexedAccessTypes.ts`

**Covers:** Template literal types, the cross product of unions, indexed access `T["key"]`, a generic `getProperty` using `keyof`, and `satisfies`.

**Remember:** `satisfies` checks a value against a type without widening its inferred type.

```ts
// ─────────────────────────────────────────────
// 1. Template literal types - build string literal
//    types the same way you'd build a template
//    string at runtime, but at the type level
// ─────────────────────────────────────────────
type Direction = "left" | "right" | "top" | "bottom";
type Margin = `margin-${Direction}`;

const validMargin: Margin = "margin-left";
// const invalidMargin: Margin = "margin-center"; // Error: not a Direction

// ─────────────────────────────────────────────
// 2. Combining unions inside a template literal
//    produces the cross product of every combination
// ─────────────────────────────────────────────
type Size = "sm" | "md" | "lg";
type Variant = "primary" | "secondary";
type ButtonClass = `btn-${Size}-${Variant}`;

const buttonClass: ButtonClass = "btn-md-primary";

// ─────────────────────────────────────────────
// 3. Indexed access types - `T[K]` reads the type
//    of a specific property out of another type,
//    the same way `obj[key]` reads a value
// ─────────────────────────────────────────────
interface Order {
  id: number;
  items: { name: string; price: number }[];
  status: "pending" | "shipped" | "delivered";
}

type OrderStatus = Order["status"]; // "pending" | "shipped" | "delivered"
type OrderItem = Order["items"][number]; // { name: string; price: number }

const status: OrderStatus = "shipped";
const item: OrderItem = { name: "Keyboard", price: 49.99 };

// ─────────────────────────────────────────────
// 4. `keyof` + indexed access together - a generic
//    function that reads any property off an object,
//    with the return type narrowed to that property's type
// ─────────────────────────────────────────────
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const order: Order = { id: 1, items: [item], status };
const readStatus = getProperty(order, "status"); // typed as OrderStatus
const readItems = getProperty(order, "items"); // typed as Order["items"]

// ─────────────────────────────────────────────
// 5. `satisfies` - check a value against a type
//    without widening or losing its more specific
//    inferred type, unlike an `: Type` annotation
// ─────────────────────────────────────────────
const theme = {
  primary: "#007bff",
  secondary: "#6c757d",
} satisfies Record<string, string>;

// `theme.primary` keeps its literal key, so this still autocompletes/typechecks
console.log(theme.primary);

console.log(validMargin, buttonClass, status, item, readStatus, readItems.length);
```

### `src/05-advanced-types/recursiveAndDeepUtilityTypes.ts`

**Covers:** A recursive `Json` type, recursive `DeepReadonly` and `DeepPartial`, and a variadic `Prepend` tuple type.

**Remember:** Recursive types refer to themselves. Variadic tuples spread one tuple type into another.

```ts
// ─────────────────────────────────────────────
// 1. A recursive type alias - a type that refers
//    to itself, useful for modelling nested data
//    of arbitrary depth like JSON
// ─────────────────────────────────────────────
type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

const payload: Json = {
  name: "Ali",
  active: true,
  tags: ["admin", "beta"],
  address: { city: "Berlin", zip: null },
};

// ─────────────────────────────────────────────
// 2. DeepReadonly - a mapped type that recurses
//    into nested objects instead of stopping at
//    the top level like the built-in `Readonly<T>`
// ─────────────────────────────────────────────
type DeepReadonly<T> = T extends object
  ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
  : T;

interface Settings {
  theme: { color: string; darkMode: boolean };
  notifications: { email: boolean };
}

const settings: DeepReadonly<Settings> = {
  theme: { color: "blue", darkMode: false },
  notifications: { email: true },
};

// settings.theme.darkMode = true; // Error: readonly, even though it's nested

// ─────────────────────────────────────────────
// 3. DeepPartial - same recursive idea, but every
//    property (at every depth) becomes optional,
//    useful for things like partial update payloads
// ─────────────────────────────────────────────
type DeepPartial<T> = T extends object ? { [K in keyof T]?: DeepPartial<T[K]> } : T;

function applySettingsUpdate(current: Settings, update: DeepPartial<Settings>): Settings {
  return {
    theme: { ...current.theme, ...update.theme },
    notifications: { ...current.notifications, ...update.notifications },
  };
}

const updated = applySettingsUpdate(
  { theme: { color: "blue", darkMode: false }, notifications: { email: true } },
  { theme: { darkMode: true } }, // only one nested field, the rest stay optional
);

// ─────────────────────────────────────────────
// 4. Variadic tuple types - spread one tuple type
//    into another, so helpers can transform a tuple
//    while keeping each element's specific type
// ─────────────────────────────────────────────
type Prepend<Head, Tail extends unknown[]> = [Head, ...Tail];

type WithId = Prepend<number, [string, boolean]>; // [number, string, boolean]

function makeRecord(...args: WithId): WithId {
  return args;
}

const record = makeRecord(1, "Ali", true);

console.log(payload, settings, updated, record);
```

### `src/05-advanced-types/brandedTypesAndAssertions.ts`

**Covers:** Branded (nominal) types for `UserId` and `OrderId`, assertion functions with `asserts value is string`, and `asserts this is ...`.

**Remember:** Brands exist only at compile time. Assertion functions throw on failure and narrow afterwards.

```ts
// ─────────────────────────────────────────────
// 1. Branded (nominal) types - plain `string`/`number`
//    aliases are structurally interchangeable, so nothing
//    stops you from passing a UserId where an OrderId is
//    expected. A brand adds a fake, compile-time-only
//    property that makes each one a distinct type.
// ─────────────────────────────────────────────
type UserId = string & { readonly __brand: "UserId" };
type OrderId = string & { readonly __brand: "OrderId" };

function asUserId(value: string): UserId {
  return value as UserId;
}

function asOrderId(value: string): OrderId {
  return value as OrderId;
}

function getUser(id: UserId): string {
  return `user:${id}`;
}

const userId = asUserId("u-1");
const orderId = asOrderId("o-1");

console.log(getUser(userId));
// console.log(getUser(orderId)); // Error: OrderId is not assignable to UserId
// console.log(getUser("u-1"));   // Error: plain string isn't a UserId either

// ─────────────────────────────────────────────
// 2. Assertion functions - like a type guard, but instead
//    of returning a boolean to narrow in an `if`, they throw
//    when the check fails and narrow everything after the call
// ─────────────────────────────────────────────
function assertIsString(value: unknown): asserts value is string {
  if (typeof value !== "string") {
    throw new TypeError(`Expected a string, got ${typeof value}`);
  }
}

function printLength(value: unknown): void {
  assertIsString(value);
  // from here on, `value` is narrowed to `string` - no cast needed
  console.log(`Length: ${value.length}`);
}

printLength("hello");
try {
  printLength(42);
} catch (error) {
  console.log(`Caught: ${(error as Error).message}`);
}

// ─────────────────────────────────────────────
// 3. `asserts this` - a narrower variant used on methods,
//    asserting something about the calling object itself
// ─────────────────────────────────────────────
class Connection {
  private ready = false;

  connect(): void {
    this.ready = true;
  }

  assertConnected(): asserts this is this & { ready: true } {
    if (!this.ready) {
      throw new Error("Not connected");
    }
  }

  send(message: string): void {
    this.assertConnected();
    console.log(`Sending: ${message}`);
  }
}

const connection = new Connection();
connection.connect();
connection.send("ping");
```

---

## 06 — Async

Folder: `src/06-async/`

Promises, `async` / `await`, concurrency, racing, async iteration, cancellation, retries, wrapping callback APIs, and microtask ordering.

### `src/06-async/promiseBasics.ts`

**Covers:** Creating a Promise, `async`/`await` with `try`/`catch`, `Promise.all`, and `Promise.allSettled`.

**Remember:** `Promise.all` rejects as soon as one promise rejects. `Promise.allSettled` never rejects.

```ts
// ─────────────────────────────────────────────
// 1. A Promise wraps a value that isn't available
//    yet - it settles exactly once, either resolved
//    with a value or rejected with an error
// ─────────────────────────────────────────────
function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

function fetchUser(id: number): Promise<{ id: number; name: string }> {
  if (id <= 0) {
    return Promise.reject(new Error(`Invalid user id: ${id}`));
  }
  return delay({ id, name: `User${id}` }, 50);
}

// ─────────────────────────────────────────────
// 2. async/await - write asynchronous code that
//    reads like synchronous code, with try/catch
//    for rejected promises
// ─────────────────────────────────────────────
async function printUser(id: number): Promise<void> {
  try {
    const user = await fetchUser(id);
    console.log(`Found: ${user.name}`);
  } catch (error) {
    console.log(`Failed: ${(error as Error).message}`);
  }
}

// ─────────────────────────────────────────────
// 3. Promise.all - run independent async operations
//    concurrently and wait for all of them; rejects
//    as soon as any one of them rejects
// ─────────────────────────────────────────────
async function printAllUsers(ids: number[]): Promise<void> {
  const users = await Promise.all(ids.map((id) => fetchUser(id)));
  console.log(`All users: ${users.map((u) => u.name).join(", ")}`);
}

// ─────────────────────────────────────────────
// 4. Promise.allSettled - like Promise.all, but
//    never short-circuits; every result comes back
//    tagged as either fulfilled or rejected
// ─────────────────────────────────────────────
async function printSettledUsers(ids: number[]): Promise<void> {
  const results = await Promise.allSettled(ids.map((id) => fetchUser(id)));
  for (const result of results) {
    if (result.status === "fulfilled") {
      console.log(`  ok: ${result.value.name}`);
    } else {
      console.log(`  error: ${(result.reason as Error).message}`);
    }
  }
}

// ─────────────────────────────────────────────
// 5. Running the examples
// ─────────────────────────────────────────────
async function main(): Promise<void> {
  await printUser(1);
  await printUser(-1);
  await printAllUsers([1, 2, 3]);
  await printSettledUsers([1, -1, 2]);
}

main();
```

### `src/06-async/asyncIterationAndRace.ts`

**Covers:** Sequential vs concurrent `await`, a `Promise.race` timeout, and an async generator consumed with `for await...of`.

**Remember:** Start promises before awaiting them to run them concurrently.

```ts
// ─────────────────────────────────────────────
// 1. Sequential vs concurrent await - awaiting one
//    at a time runs them back to back; starting all
//    the promises first lets them run concurrently
// ─────────────────────────────────────────────
function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

async function sequential(): Promise<void> {
  const start = Date.now();
  await delay(undefined, 30);
  await delay(undefined, 30);
  console.log(`Sequential took ~${Date.now() - start}ms`);
}

async function concurrent(): Promise<void> {
  const start = Date.now();
  const first = delay(undefined, 30);
  const second = delay(undefined, 30);
  await first;
  await second;
  console.log(`Concurrent took ~${Date.now() - start}ms`);
}

// ─────────────────────────────────────────────
// 2. Promise.race - settles as soon as the first
//    promise settles (fulfilled or rejected),
//    ignoring the rest
// ─────────────────────────────────────────────
async function fetchWithTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  const timeout = new Promise<T>((_, reject) => {
    setTimeout(() => reject(new Error("Timed out")), timeoutMs);
  });
  return Promise.race([promise, timeout]);
}

async function raceDemo(): Promise<void> {
  try {
    const result = await fetchWithTimeout(delay("slow result", 100), 20);
    console.log(`Got: ${result}`);
  } catch (error) {
    console.log(`Race failed: ${(error as Error).message}`);
  }
}

// ─────────────────────────────────────────────
// 3. Async generators - a function that can `await`
//    and `yield` values one at a time, consumed with
//    `for await...of`
// ─────────────────────────────────────────────
async function* fetchPages(totalPages: number): AsyncGenerator<string> {
  for (let page = 1; page <= totalPages; page++) {
    await delay(undefined, 10);
    yield `page-${page}`;
  }
}

async function consumePages(): Promise<void> {
  for await (const page of fetchPages(3)) {
    console.log(`Received ${page}`);
  }
}

// ─────────────────────────────────────────────
// 4. Running the examples
// ─────────────────────────────────────────────
async function main(): Promise<void> {
  await sequential();
  await concurrent();
  await raceDemo();
  await consumePages();
}

main();
```

### `src/06-async/retryAndCancellation.ts`

**Covers:** A `TransientError` class, retry with exponential backoff, and cancellation with `AbortController`.

**Remember:** Retry only transient errors. Pass the `AbortSignal` down to whatever is waiting.

```ts
// ─────────────────────────────────────────────
// 1. A custom error type - lets callers tell apart
//    "this failed in a way worth retrying" from
//    other errors using `instanceof`
// ─────────────────────────────────────────────
class TransientError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TransientError";
  }
}

function delay(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(new Error("Aborted"));
    });
  });
}

// ─────────────────────────────────────────────
// 2. Retry with exponential backoff - keep retrying
//    only transient failures, waiting longer between
//    each attempt, and give up after a fixed number
// ─────────────────────────────────────────────
let attemptCount = 0;

async function flakyRequest(): Promise<string> {
  attemptCount++;
  if (attemptCount < 3) {
    throw new TransientError(`attempt ${attemptCount} failed`);
  }
  return "success";
}

async function withRetry<T>(task: () => Promise<T>, maxAttempts: number): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await task();
    } catch (error) {
      if (!(error instanceof TransientError) || attempt === maxAttempts) {
        throw error;
      }
      const backoffMs = 10 * 2 ** (attempt - 1);
      console.log(`Retrying after ${(error as Error).message}, waiting ${backoffMs}ms`);
      await delay(backoffMs);
    }
  }
  throw new Error("unreachable");
}

// ─────────────────────────────────────────────
// 3. Cancellation with AbortController - a caller
//    can cancel an in-flight async operation from
//    the outside, without the task polling for it
// ─────────────────────────────────────────────
async function cancellableTask(signal: AbortSignal): Promise<void> {
  console.log("Task started");
  await delay(100, signal);
  console.log("Task finished (should not print if cancelled)");
}

async function cancellationDemo(): Promise<void> {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), 20);

  try {
    await cancellableTask(controller.signal);
  } catch (error) {
    console.log(`Cancellation demo: ${(error as Error).message}`);
  }
}

// ─────────────────────────────────────────────
// 4. Running the examples
// ─────────────────────────────────────────────
async function main(): Promise<void> {
  const result = await withRetry(flakyRequest, 5);
  console.log(`Final result: ${result}`);

  await cancellationDemo();
}

main();
```

### `src/06-async/promisifyAndChaining.ts`

**Covers:** Wrapping a Node-style `(error, result)` callback API in a Promise, then consuming it with `.then`/`.catch`/`.finally` and with `await`.

**Remember:** `new Promise((resolve, reject) => ...)` is how callback APIs get wrapped.

```ts
// ─────────────────────────────────────────────
// 1. A callback-style API - the kind many older
//    Node.js and browser APIs still use: pass a
//    callback that gets (error, result)
// ─────────────────────────────────────────────
type NodeCallback<T> = (error: Error | null, result?: T) => void;

function readConfigCallbackStyle(key: string, callback: NodeCallback<string>): void {
  setTimeout(() => {
    if (key === "missing") {
      callback(new Error(`No config for "${key}"`));
      return;
    }
    callback(null, `value-for-${key}`);
  }, 20);
}

// ─────────────────────────────────────────────
// 2. Promisifying - wrap the callback API in a
//    function that returns a Promise, so it can be
//    used with `await` instead of nested callbacks
// ─────────────────────────────────────────────
function readConfig(key: string): Promise<string> {
  return new Promise((resolve, reject) => {
    readConfigCallbackStyle(key, (error, result) => {
      if (error) {
        reject(error);
      } else {
        resolve(result!);
      }
    });
  });
}

// ─────────────────────────────────────────────
// 3. .then/.catch/.finally chaining - the same
//    promise can be consumed without async/await,
//    by chaining handlers directly
// ─────────────────────────────────────────────
function readConfigWithChaining(key: string): void {
  readConfig(key)
    .then((value) => console.log(`Chained: ${value}`))
    .catch((error: Error) => console.log(`Chained error: ${error.message}`))
    .finally(() => console.log(`Chained: done with "${key}"`));
}

// ─────────────────────────────────────────────
// 4. The same logic written with async/await -
//    equivalent behaviour, usually easier to read
//    once there's more than one step involved
// ─────────────────────────────────────────────
async function readConfigWithAwait(key: string): Promise<void> {
  try {
    const value = await readConfig(key);
    console.log(`Awaited: ${value}`);
  } catch (error) {
    console.log(`Awaited error: ${(error as Error).message}`);
  } finally {
    console.log(`Awaited: done with "${key}"`);
  }
}

// ─────────────────────────────────────────────
// 5. Running the examples
// ─────────────────────────────────────────────
async function main(): Promise<void> {
  readConfigWithChaining("timeout");
  await readConfigWithAwait("timeout");
  await readConfigWithAwait("missing");
}

main();
```

### `src/06-async/concurrencyLimitAndMicrotasks.ts`

**Covers:** `Promise.any`, a worker-pool concurrency limiter, and why promise callbacks run before `setTimeout` callbacks.

**Remember:** Microtasks (promise callbacks) always run before the next macrotask (`setTimeout`).

```ts
// ─────────────────────────────────────────────
// 1. Promise.any - settles as soon as the first
//    promise fulfills, ignoring rejections unless
//    every single one rejects
// ─────────────────────────────────────────────
function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function failAfter(ms: number, message: string): Promise<never> {
  return new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms));
}

async function anyDemo(): Promise<void> {
  const result = await Promise.any([
    failAfter(10, "mirror A failed"),
    delay("mirror B responded", 30),
    failAfter(20, "mirror C failed"),
  ]);
  console.log(`Promise.any: ${result}`);
}

// ─────────────────────────────────────────────
// 2. Running too many async tasks at once can
//    overwhelm a server or rate limit - a simple
//    concurrency limiter runs at most `limit` tasks
//    in flight at any given time
// ─────────────────────────────────────────────
async function runWithConcurrencyLimit<T>(
  tasks: (() => Promise<T>)[],
  limit: number,
): Promise<T[]> {
  const results: T[] = new Array(tasks.length);
  let nextIndex = 0;

  async function worker(): Promise<void> {
    while (nextIndex < tasks.length) {
      const currentIndex = nextIndex++;
      const task = tasks[currentIndex]!;
      results[currentIndex] = await task();
    }
  }

  const workers = Array.from({ length: limit }, () => worker());
  await Promise.all(workers);
  return results;
}

async function concurrencyLimitDemo(): Promise<void> {
  let activeCount = 0;
  let maxActive = 0;

  const tasks = Array.from({ length: 6 }, (_, i) => async () => {
    activeCount++;
    maxActive = Math.max(maxActive, activeCount);
    await delay(undefined, 20);
    activeCount--;
    return `task-${i}`;
  });

  const results = await runWithConcurrencyLimit(tasks, 2);
  console.log(`Results: ${results.join(", ")}`);
  console.log(`Max concurrent tasks: ${maxActive}`);
}

// ─────────────────────────────────────────────
// 3. Microtasks vs macrotasks - promise callbacks
//    (microtasks) always run before the next
//    setTimeout callback (a macrotask), even one
//    scheduled with a 0ms delay and queued first
// ─────────────────────────────────────────────
function microtaskOrderingDemo(): void {
  console.log("1: sync start");

  setTimeout(() => console.log("4: setTimeout (macrotask)"), 0);

  Promise.resolve().then(() => console.log("3: Promise.then (microtask)"));

  console.log("2: sync end");
}

// ─────────────────────────────────────────────
// 4. Running the examples
// ─────────────────────────────────────────────
async function main(): Promise<void> {
  microtaskOrderingDemo();
  await delay(undefined, 10); // let the ordering demo above finish printing
  await anyDemo();
  await concurrencyLimitDemo();
}

main();
```

---

## 07 — Design Patterns

Folder: `src/07-design-patterns/`

Six classic patterns, each in its own file: Observer, Strategy, Decorator, Adapter, Builder and Command. Singleton and Factory live in `04-oop/staticFactoriesAndSingletons.ts`.

### `src/07-design-patterns/observerPattern.ts`

**Covers:** A `Subject` and `Observer` interface pair, a `NewsPublisher` that notifies subscribers, and subscribing and unsubscribing at runtime.

**Remember:** The subject only knows the `Observer` interface, not the concrete observers.

```ts
// ─────────────────────────────────────────────
// 1. The Observer pattern - a Subject keeps a list
//    of Observers and notifies all of them whenever
//    its state changes, without knowing anything
//    about what each observer actually does
// ─────────────────────────────────────────────
interface Observer {
  update(message: string): void;
}

interface Subject {
  subscribe(observer: Observer): void;
  unsubscribe(observer: Observer): void;
  notify(message: string): void;
}

// ─────────────────────────────────────────────
// 2. A concrete Subject - holds the observer list
//    and loops over it whenever something happens
// ─────────────────────────────────────────────
class NewsPublisher implements Subject {
  private observers: Observer[] = [];

  subscribe(observer: Observer): void {
    this.observers.push(observer);
  }

  unsubscribe(observer: Observer): void {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  notify(message: string): void {
    for (const observer of this.observers) {
      observer.update(message);
    }
  }

  publish(headline: string): void {
    this.notify(`Breaking news: ${headline}`);
  }
}

// ─────────────────────────────────────────────
// 3. Concrete Observers - each reacts to the same
//    notification in its own way
// ─────────────────────────────────────────────
class EmailSubscriber implements Observer {
  constructor(private email: string) {}

  update(message: string): void {
    console.log(`[Email to ${this.email}] ${message}`);
  }
}

class SmsSubscriber implements Observer {
  constructor(private phone: string) {}

  update(message: string): void {
    console.log(`[SMS to ${this.phone}] ${message}`);
  }
}

// ─────────────────────────────────────────────
// 4. Subscribing, notifying, and unsubscribing -
//    the publisher never has to change to support
//    a new kind of observer
// ─────────────────────────────────────────────
const publisher = new NewsPublisher();
const emailSub = new EmailSubscriber("ali@example.com");
const smsSub = new SmsSubscriber("555-1234");

publisher.subscribe(emailSub);
publisher.subscribe(smsSub);
publisher.publish("TypeScript 7 released");

publisher.unsubscribe(smsSub);
publisher.publish("Second story - the unsubscribed SMS observer won't see this");
```

### `src/07-design-patterns/strategyPattern.ts`

**Covers:** A `PricingStrategy` interface with interchangeable algorithms, and a `Checkout` context that swaps strategies at runtime.

**Remember:** The context delegates to whichever strategy it holds.

```ts
// ─────────────────────────────────────────────
// 1. The Strategy pattern - define a family of
//    interchangeable algorithms behind one interface,
//    and let the client pick which one to use at runtime
// ─────────────────────────────────────────────
interface PricingStrategy {
  calculate(amount: number): number;
}

// ─────────────────────────────────────────────
// 2. Concrete strategies - each implements the
//    same contract with a different algorithm
// ─────────────────────────────────────────────
class RegularPricing implements PricingStrategy {
  calculate(amount: number): number {
    return amount;
  }
}

class PercentageDiscount implements PricingStrategy {
  constructor(private percentOff: number) {}

  calculate(amount: number): number {
    return amount * (1 - this.percentOff / 100);
  }
}

class FlatRateShippingSurcharge implements PricingStrategy {
  constructor(private surcharge: number) {}

  calculate(amount: number): number {
    return amount + this.surcharge;
  }
}

// ─────────────────────────────────────────────
// 3. The context - holds a reference to a strategy
//    and delegates to it, with no idea which concrete
//    strategy it's actually using
// ─────────────────────────────────────────────
class Checkout {
  constructor(private strategy: PricingStrategy) {}

  setStrategy(strategy: PricingStrategy): void {
    this.strategy = strategy;
  }

  total(amount: number): number {
    return this.strategy.calculate(amount);
  }
}

// ─────────────────────────────────────────────
// 4. Swapping strategies at runtime - the Checkout
//    class itself never changes
// ─────────────────────────────────────────────
const checkout = new Checkout(new RegularPricing());
console.log(`Regular: ${checkout.total(100)}`);

checkout.setStrategy(new PercentageDiscount(20));
console.log(`20% off: ${checkout.total(100)}`);

checkout.setStrategy(new FlatRateShippingSurcharge(5));
console.log(`Plus $5 shipping: ${checkout.total(100)}`);
```

### `src/07-design-patterns/decoratorPattern.ts`

**Covers:** A `Coffee` interface, an abstract `CoffeeDecorator` that wraps a `Coffee`, and stackable `WithMilk` and `WithCaramel` decorators.

**Remember:** A decorator implements the same interface as the object it wraps, so decorators can stack.

```ts
// ─────────────────────────────────────────────
// 1. The Decorator pattern - wrap an object in
//    another object that implements the same interface,
//    adding behaviour without touching the original class
// ─────────────────────────────────────────────
interface Coffee {
  cost(): number;
  description(): string;
}

// ─────────────────────────────────────────────
// 2. The base component being decorated
// ─────────────────────────────────────────────
class PlainCoffee implements Coffee {
  cost(): number {
    return 2;
  }

  description(): string {
    return "Coffee";
  }
}

// ─────────────────────────────────────────────
// 3. An abstract decorator - holds the wrapped
//    Coffee and implements the same interface, so
//    decorators can be stacked on top of each other
// ─────────────────────────────────────────────
abstract class CoffeeDecorator implements Coffee {
  constructor(protected wrapped: Coffee) {}

  cost(): number {
    return this.wrapped.cost();
  }

  description(): string {
    return this.wrapped.description();
  }
}

// ─────────────────────────────────────────────
// 4. Concrete decorators - each adds its own cost
//    and description on top of whatever it wraps
// ─────────────────────────────────────────────
class WithMilk extends CoffeeDecorator {
  override cost(): number {
    return super.cost() + 0.5;
  }

  override description(): string {
    return `${super.description()} + milk`;
  }
}

class WithCaramel extends CoffeeDecorator {
  override cost(): number {
    return super.cost() + 0.75;
  }

  override description(): string {
    return `${super.description()} + caramel`;
  }
}

// ─────────────────────────────────────────────
// 5. Stacking decorators at runtime - any combination,
//    in any order, without a combinatorial explosion
//    of subclasses for every possible mix
// ─────────────────────────────────────────────
const order = new WithCaramel(new WithMilk(new PlainCoffee()));
console.log(`${order.description()}: $${order.cost().toFixed(2)}`);

const plain = new PlainCoffee();
console.log(`${plain.description()}: $${plain.cost().toFixed(2)}`);
```

### `src/07-design-patterns/adapterPattern.ts`

**Covers:** A `PaymentProcessor` interface, an incompatible `LegacyGateway` (cents, different method), and an adapter that translates calls.

**Remember:** The adapter translates between an incompatible class and the interface the client expects.

```ts
// ─────────────────────────────────────────────
// 1. The Adapter pattern - convert the interface
//    of an existing class into another interface
//    that the client code actually expects
// ─────────────────────────────────────────────
interface PaymentProcessor {
  pay(amountInDollars: number): void;
}

// ─────────────────────────────────────────────
// 2. The existing (incompatible) class - maybe it's
//    a third-party library you can't change, with its
//    own shape: cents instead of dollars, different method name
// ─────────────────────────────────────────────
class LegacyGateway {
  sendPaymentInCents(cents: number): void {
    console.log(`LegacyGateway charged ${cents} cents`);
  }
}

// ─────────────────────────────────────────────
// 3. The adapter - implements the interface the
//    client expects, and translates each call into
//    whatever the wrapped class actually needs
// ─────────────────────────────────────────────
class LegacyGatewayAdapter implements PaymentProcessor {
  constructor(private legacyGateway: LegacyGateway) {}

  pay(amountInDollars: number): void {
    const cents = Math.round(amountInDollars * 100);
    this.legacyGateway.sendPaymentInCents(cents);
  }
}

// ─────────────────────────────────────────────
// 4. A second, already-compatible implementation,
//    so the client can treat both the same way
// ─────────────────────────────────────────────
class ModernGateway implements PaymentProcessor {
  pay(amountInDollars: number): void {
    console.log(`ModernGateway charged $${amountInDollars.toFixed(2)}`);
  }
}

// ─────────────────────────────────────────────
// 5. Client code only ever talks to PaymentProcessor -
//    it doesn't know or care whether it's using the
//    legacy gateway through an adapter or a native one
// ─────────────────────────────────────────────
function checkout(processor: PaymentProcessor, amount: number): void {
  processor.pay(amount);
}

checkout(new LegacyGatewayAdapter(new LegacyGateway()), 19.99);
checkout(new ModernGateway(), 19.99);
```

### `src/07-design-patterns/builderPattern.ts`

**Covers:** A `PizzaBuilder` with chained setters and a `build()` that returns the finished object.

**Remember:** Each setter returns `this`, and `build()` copies the arrays so the result is independent of the builder.

```ts
// ─────────────────────────────────────────────
// 1. The Builder pattern - construct a complex
//    object step by step, instead of a constructor
//    with a long list of (possibly optional) parameters
// ─────────────────────────────────────────────
interface Pizza {
  size: "small" | "medium" | "large";
  toppings: string[];
  extraCheese: boolean;
}

// ─────────────────────────────────────────────
// 2. The builder - each method sets one piece of
//    the final object and returns `this`, so calls
//    can be chained in any order the caller wants
// ─────────────────────────────────────────────
class PizzaBuilder {
  private size: Pizza["size"] = "medium";
  private toppings: string[] = [];
  private extraCheese = false;

  setSize(size: Pizza["size"]): this {
    this.size = size;
    return this;
  }

  addTopping(topping: string): this {
    this.toppings.push(topping);
    return this;
  }

  withExtraCheese(): this {
    this.extraCheese = true;
    return this;
  }

  // ───────────────────────────────────────────
  // 3. build() assembles the final, immutable
  //    object only once every step is done
  // ───────────────────────────────────────────
  build(): Pizza {
    return {
      size: this.size,
      toppings: [...this.toppings],
      extraCheese: this.extraCheese,
    };
  }
}

// ─────────────────────────────────────────────
// 4. The client never touches the Pizza constructor
//    directly - it just chains builder calls and asks
//    for the finished product
// ─────────────────────────────────────────────
const pizza = new PizzaBuilder()
  .setSize("large")
  .addTopping("mushrooms")
  .addTopping("olives")
  .withExtraCheese()
  .build();

console.log(pizza);

// a second pizza, built independently with its own builder
const simplePizza = new PizzaBuilder().addTopping("pepperoni").build();
console.log(simplePizza);
```

### `src/07-design-patterns/commandPattern.ts`

**Covers:** A `Command` interface with `execute` and `undo`, concrete insert and uppercase commands on a `TextDocument`, and a `CommandHistory` that undoes in reverse order.

**Remember:** Each command stores what it needs to reverse itself.

```ts
// ─────────────────────────────────────────────
// 1. The Command pattern - wrap a request (and
//    everything needed to undo it) as an object,
//    so callers can queue, log, or undo actions
//    without knowing how each one is implemented
// ─────────────────────────────────────────────
interface Command {
  execute(): void;
  undo(): void;
}

// ─────────────────────────────────────────────
// 2. The receiver - the object commands actually
//    operate on. It knows nothing about undo history
//    or command objects at all
// ─────────────────────────────────────────────
class TextDocument {
  content = "";
}

// ─────────────────────────────────────────────
// 3. Concrete commands - each one captures what it
//    needs to both do and undo a single action
// ─────────────────────────────────────────────
class InsertTextCommand implements Command {
  constructor(
    private document: TextDocument,
    private text: string,
  ) {}

  execute(): void {
    this.document.content += this.text;
  }

  undo(): void {
    this.document.content = this.document.content.slice(0, -this.text.length);
  }
}

class UppercaseCommand implements Command {
  private previousContent = "";

  constructor(private document: TextDocument) {}

  execute(): void {
    this.previousContent = this.document.content;
    this.document.content = this.document.content.toUpperCase();
  }

  undo(): void {
    this.document.content = this.previousContent;
  }
}

// ─────────────────────────────────────────────
// 4. The invoker - keeps a history of executed
//    commands and can undo them in reverse order,
//    without knowing what any of them actually do
// ─────────────────────────────────────────────
class CommandHistory {
  private history: Command[] = [];

  run(command: Command): void {
    command.execute();
    this.history.push(command);
  }

  undoLast(): void {
    const command = this.history.pop();
    command?.undo();
  }
}

// ─────────────────────────────────────────────
// 5. Running commands and undoing them
// ─────────────────────────────────────────────
const document = new TextDocument();
const history = new CommandHistory();

history.run(new InsertTextCommand(document, "Hello, "));
history.run(new InsertTextCommand(document, "world!"));
console.log(document.content);

history.run(new UppercaseCommand(document));
console.log(document.content);

history.undoLast();
console.log(document.content);

history.undoLast();
console.log(document.content);
```

---

## 08 — AI

Folder: `src/08-AI/`

Calling the Claude API from TypeScript with the official `@anthropic-ai/sdk`. Each real example has a `.mock.ts` counterpart that runs with no API key and no credits. The real files need `ANTHROPIC_API_KEY` and spend credits.

### `src/08-AI/claudeapi.ts`

**Covers:** The smallest request: one user message, then reading the `text` block from the response.

**Remember:** Uses the model ID `claude-opus-5`. Newer examples in this folder use `claude-opus-5-5`.

```ts
import AnthropicSDK = require("@anthropic-ai/sdk");

const client = new AnthropicSDK.Anthropic();

async function main() {
  const msg = await client.messages.create({
    model: "claude-opus-5",
    max_tokens: 1024,
    messages: [{
      role: "user",
      content: "Hello, Claude"
    }],
  });
  for (const block of msg.content) {
    if (block.type === "text") {
      console.log(block.text);
    }
  }
}

main();
```

### `src/08-AI/claudeapi.mock.ts`

**Covers:** A fake response with the same text-block handling, so the logic runs offline.

**Remember:** Mock files keep the same response-handling shape as the real file.

```ts
// Fake stand-in for the real Anthropic API call in claudeapi.ts.
// Lets you test the response-handling logic for free, with no API key or credits.

const msg = {
  content: [
    { type: "text", text: "Hello! This is a fake reply for testing." },
  ],
};

for (const block of msg.content) {
  if (block.type === "text") {
    console.log(block.text);
  }
}
```

### `src/08-AI/claudeapiConversation.ts`

**Covers:** A two-turn conversation with a system prompt, resending the full history, and typed error handling.

**Remember:** The API is stateless. Resend the history on every call and push the assistant turn back in.

```ts
import AnthropicSDK = require("@anthropic-ai/sdk");

const client = new AnthropicSDK.Anthropic();

// A multi-turn conversation with a system prompt and typed error handling -
// the API is stateless, so each call resends the full message history.
async function main() {
  const messages: AnthropicSDK.Anthropic.MessageParam[] = [
    { role: "user", content: "My name is Ali. What's a fun fact about octopuses?" },
  ];

  try {
    const first = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1024,
      system: "You are a friendly, concise marine biology assistant.",
      messages,
    });

    const firstReply = first.content.find((block) => block.type === "text");
    if (firstReply?.type === "text") {
      console.log(`Claude: ${firstReply.text}`);
      messages.push({ role: "assistant", content: first.content });
    }

    messages.push({ role: "user", content: "What's my name?" });

    const second = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1024,
      system: "You are a friendly, concise marine biology assistant.",
      messages,
    });

    const secondReply = second.content.find((block) => block.type === "text");
    if (secondReply?.type === "text") {
      console.log(`Claude: ${secondReply.text}`);
    }
  } catch (error) {
    if (error instanceof AnthropicSDK.Anthropic.AuthenticationError) {
      console.error("Invalid or missing API key.");
    } else if (error instanceof AnthropicSDK.Anthropic.RateLimitError) {
      console.error("Rate limited - retry later.");
    } else if (error instanceof AnthropicSDK.Anthropic.APIError) {
      console.error(`API error ${error.status}: ${error.message}`);
    } else {
      throw error;
    }
  }
}

main();
```

### `src/08-AI/claudeapiConversation.mock.ts`

**Covers:** Offline version of the conversation, showing how history is appended between turns.

**Remember:** Same flow as the real file, minus the network call.

```ts
// Fake stand-in for the real Anthropic calls in claudeapiConversation.ts.
// Lets you see the multi-turn shape - resending history, picking out the
// text block, appending the assistant turn - with no API key or credits.

interface FakeMessage {
  content: { type: string; text?: string }[];
}

function fakeReply(userText: string): FakeMessage {
  if (userText.includes("my name")) {
    return { content: [{ type: "text", text: "Your name is Ali!" }] };
  }
  return {
    content: [
      { type: "text", text: "Fun fact: octopuses have three hearts and blue blood!" },
    ],
  };
}

const messages: { role: string; content: unknown }[] = [
  { role: "user", content: "My name is Ali. What's a fun fact about octopuses?" },
];

const first = fakeReply("fun fact about octopuses");
const firstReply = first.content.find((block) => block.type === "text");
if (firstReply?.text) {
  console.log(`Claude: ${firstReply.text}`);
  messages.push({ role: "assistant", content: first.content });
}

messages.push({ role: "user", content: "What's my name?" });

const second = fakeReply("what's my name");
const secondReply = second.content.find((block) => block.type === "text");
if (secondReply?.text) {
  console.log(`Claude: ${secondReply.text}`);
}
```

### `src/08-AI/claudeapiToolUse.ts`

**Covers:** A `get_weather` custom tool, a loop that continues while `stop_reason` is `tool_use`, and returning all tool results in one message.

**Remember:** Your code runs the tool. Claude only asks for it.

```ts
import AnthropicSDK = require("@anthropic-ai/sdk");

const client = new AnthropicSDK.Anthropic();

// A custom tool - Claude decides when to call it and with what arguments,
// but the actual function always runs in your own code, not Anthropic's.
const tools: AnthropicSDK.Anthropic.Tool[] = [
  {
    name: "get_weather",
    description: "Get the current weather for a city",
    input_schema: {
      type: "object",
      properties: {
        city: { type: "string", description: "The city name" },
      },
      required: ["city"],
    },
  },
];

function getWeather(city: string): string {
  // a real implementation would call a weather API here
  return `${city}: 18°C, partly cloudy`;
}

// The agentic loop - keep sending the conversation back until Claude
// stops asking for tools and returns a final text answer.
async function main() {
  const messages: AnthropicSDK.Anthropic.MessageParam[] = [
    { role: "user", content: "What's the weather like in Berlin?" },
  ];

  while (true) {
    const response = await client.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 1024,
      tools,
      messages,
    });

    messages.push({ role: "assistant", content: response.content });

    if (response.stop_reason !== "tool_use") {
      const finalText = response.content.find((block) => block.type === "text");
      if (finalText?.type === "text") {
        console.log(`Claude: ${finalText.text}`);
      }
      break;
    }

    // Run every requested tool call and return all results in one message -
    // splitting them across multiple messages discourages parallel tool use.
    const toolResults: AnthropicSDK.Anthropic.ToolResultBlockParam[] = [];
    for (const block of response.content) {
      if (block.type === "tool_use" && block.name === "get_weather") {
        const input = block.input as { city: string };
        toolResults.push({
          type: "tool_result",
          tool_use_id: block.id,
          content: getWeather(input.city),
        });
      }
    }
    messages.push({ role: "user", content: toolResults });
  }
}

main();
```

### `src/08-AI/claudeapiToolUse.mock.ts`

**Covers:** Offline two-step round trip: Claude asks for the tool, then answers using the result.

**Remember:** Shows the order of tool request, tool result, final answer.

```ts
// Fake stand-in for the real Anthropic calls in claudeapiToolUse.ts.
// Simulates the two-round trip - Claude asks for a tool, we run it and
// hand back the result, then Claude answers - with no API key or credits.

function getWeather(city: string): string {
  return `${city}: 18°C, partly cloudy`;
}

// Round 1: Claude's (fake) response asking to call get_weather("Berlin")
const toolRequest = {
  stopReason: "tool_use" as const,
  toolUseId: "toolu_fake_1",
  toolName: "get_weather",
  input: { city: "Berlin" },
};

console.log(`Claude wants to call ${toolRequest.toolName}(${JSON.stringify(toolRequest.input)})`);

const toolResult = getWeather(toolRequest.input.city);
console.log(`Tool result: ${toolResult}`);

// Round 2: Claude's (fake) final answer, now that it has the tool result
const finalReply = `The weather in ${toolRequest.input.city} is ${toolResult}.`;
console.log(`Claude: ${finalReply}`);
```

---

## Project configuration and layout

| Path | What it is |
|---|---|
| `README.md` | Root overview: topic table, install, run, typecheck, build, and how to add a topic. |
| `package.json` | npm scripts: `run` (tsx), `typecheck` (`tsc --noEmit`), `build` (`tsc`), `test` (Node test runner glob). Dev dependencies `tsx`, `typescript`, `@types/node`. Runtime dependency `@anthropic-ai/sdk`. |
| `package-lock.json` | Exact locked versions of every dependency. |
| `tsconfig.json` | Compiler settings: CommonJS output, ES2022 target, `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`, `rootDir` set to `src`, `outDir` set to `dist`, and `types: ["node"]`. |
| `.gitignore` | Ignores `node_modules/`, `dist/`, and `.env` files. |
| `.vscode/launch.json` | VS Code debug configuration "Run Current TS File" that runs `npx tsx` on the open file. |
| `.claude/settings.local.json` | Local Claude Code permission setting that allows `git push` without prompting. |
| `src/index.ts` | A standalone hello-world (a typed variable and a function). It is not inside any topic folder. |

