// ─────────────────────────────────────────────
// 1. Function utility types - pull the parameter
//    list, return type, or awaited result out of an
//    existing function, without retyping it
// ─────────────────────────────────────────────
function fetchUser(id: number, includeOrders: boolean): Promise<{ id: number; name: string }> {
  return Promise.resolve({ id, name: `User${id}${includeOrders ? " (with orders)" : ""}` });
}

type FetchParams = Parameters<typeof fetchUser>; // [id: number, includeOrders: boolean]
type FetchResult = ReturnType<typeof fetchUser>; // Promise<{ id: number; name: string }>
type FetchedUser = Awaited<FetchResult>; // { id: number; name: string }

const params: FetchParams = [7, true];
const user: FetchedUser = { id: 7, name: "Ali" };

// ─────────────────────────────────────────────
// 2. `infer` on a function type - write your own
//    version of Parameters-style utilities by naming
//    the piece you want to extract
// ─────────────────────────────────────────────
type FirstArgument<F> = F extends (first: infer A, ...rest: any[]) => any ? A : never;

type Greeting = FirstArgument<(name: string, times: number) => string>; // string

// ─────────────────────────────────────────────
// 3. Key remapping with `as` in a mapped type -
//    generate new property names from the old ones
// ─────────────────────────────────────────────
type Person = { name: string; age: number; email: string };

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type PersonGetters = Getters<Person>; // { getName, getAge, getEmail }

const personGetters: PersonGetters = {
  getName: () => "Ali",
  getAge: () => 28,
  getEmail: () => "ali@example.com",
};

// ─────────────────────────────────────────────
// 4. Filtering keys with `as` - map a key to `never`
//    to drop it from the result entirely
// ─────────────────────────────────────────────
type OnlyStringFields<T> = {
  [K in keyof T as T[K] extends string ? K : never]: T[K];
};

type StringFields = OnlyStringFields<Person>; // { name: string; email: string }

const contact: StringFields = { name: "Ali", email: "ali@example.com" };

console.log(params, user);
console.log(personGetters.getName(), personGetters.getAge());
console.log(contact);
