# 05 — Advanced Types

Mapped types, conditional types, and the built-in utility types (`Partial`, `Pick`, `Omit`, etc.).

## Files

- `mappedAndConditionalTypes.ts` — custom mapped types (`ReadonlyVersion`, `OptionalVersion`), the built-in utility types `Pick`/`Omit`/`Record` built on the same idea, conditional types with `extends ? :`, extracting a type with `infer`, and distributive conditional types over a union
- `templateLiteralAndIndexedAccessTypes.ts` — template literal types combining unions into string literal types, indexed access types (`T["key"]`, `T["items"][number]`), a generic `getProperty` using `keyof`, and `satisfies` for checking a value against a type without widening it
- `recursiveAndDeepUtilityTypes.ts` — a recursive `Json` type alias, recursive `DeepReadonly`/`DeepPartial` mapped types that reach into nested objects, and variadic tuple types that spread one tuple into another
- `brandedTypesAndAssertions.ts` — branded (nominal) types so structurally-identical strings like `UserId`/`OrderId` can't be mixed up, assertion functions (`asserts value is string`) that narrow by throwing instead of returning a boolean, and `asserts this is ...` for narrowing a method's own instance
- `functionTypesAndKeyRemapping.ts` — `Parameters`, `ReturnType` and `Awaited` for pulling types out of a function, a custom `infer` on a function type, and key remapping with `as` to generate new property names or drop keys
- `mappedModifiersAndConstGenerics.ts` — the `-?` and `-readonly` mapped modifiers, hand-written `Exclude`/`Extract`/`NonNullable`, `const` type parameters for literal inference, and `NoInfer<T>`
- `templateLiteralParsingAndPaths.ts` — parsing a string type with `infer` in a template literal (a recursive `Split`), generating every dot-notation path of a nested object type, and a typed `getPath` that rejects invalid paths

## Run

```bash
npm run run -- src/05-advanced-types/mappedAndConditionalTypes.ts
npm run run -- src/05-advanced-types/templateLiteralAndIndexedAccessTypes.ts
npm run run -- src/05-advanced-types/recursiveAndDeepUtilityTypes.ts
npm run run -- src/05-advanced-types/brandedTypesAndAssertions.ts
npm run run -- src/05-advanced-types/functionTypesAndKeyRemapping.ts
npm run run -- src/05-advanced-types/mappedModifiersAndConstGenerics.ts
npm run run -- src/05-advanced-types/templateLiteralParsingAndPaths.ts
```
