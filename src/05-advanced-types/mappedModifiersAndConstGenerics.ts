// ─────────────────────────────────────────────
// 1. Mapped type modifiers - `-?` removes optionality,
//    `-readonly` removes readonly. The built-in
//    `Required<T>` is exactly `{ [K in keyof T]-?: T[K] }`
// ─────────────────────────────────────────────
interface Config {
  host?: string;
  port?: number;
  readonly mode: "dev" | "prod";
}

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Complete<T> = { [K in keyof T]-?: T[K] };

const writable: Mutable<Config> = { mode: "dev" };
writable.mode = "prod"; // allowed - readonly was removed

const complete: Complete<Config> = { host: "localhost", port: 3000, mode: "dev" };
// const incomplete: Complete<Config> = { mode: "dev" }; // Error: host and port are required now

// ─────────────────────────────────────────────
// 2. Exclude, Extract and NonNullable written by hand.
//    They work because `T extends U ? X : Y` distributes
//    over each member of a union separately.
// ─────────────────────────────────────────────
type MyExclude<T, U> = T extends U ? never : T;
type MyExtract<T, U> = T extends U ? T : never;
type MyNonNullable<T> = T extends null | undefined ? never : T;

type Status = "idle" | "loading" | "success" | "error";

type NotIdle = MyExclude<Status, "idle">; // "loading" | "success" | "error"
type Finished = MyExtract<Status, "success" | "error">; // "success" | "error"
type Defined = MyNonNullable<string | null | undefined>; // string

const finished: Finished = "success";
const defined: Defined = "still here";

// ─────────────────────────────────────────────
// 3. `const` type parameters - ask TypeScript to infer
//    the most specific literal type from the argument,
//    without the caller writing `as const`
// ─────────────────────────────────────────────
function directionsOf<const T extends readonly string[]>(...items: T): T {
  return items;
}

const dirs = directionsOf("north", "south"); // readonly ["north", "south"], not string[]
type Dir = (typeof dirs)[number]; // "north" | "south"

const chosen: Dir = "north";

// ─────────────────────────────────────────────
// 4. `NoInfer<T>` - stops a parameter from being used
//    as an inference site, so T is decided only by the
//    other argument(s)
// ─────────────────────────────────────────────
function withDefault<T>(value: T, fallback: NoInfer<T>): T {
  return value ?? fallback;
}

const name: string = "hello";
console.log(withDefault(name, "world")); // T is string, decided by `name` alone
// withDefault(name, 42); // Error: without NoInfer, T would widen to string | number and this would compile

console.log(complete, writable, finished, defined, chosen, dirs);
