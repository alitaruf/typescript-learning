// ─────────────────────────────────────────────
// 1. Parsing a string type - `infer` inside a template
//    literal type pulls pieces out of a string literal,
//    and recursion repeats it until the string is used up
// ─────────────────────────────────────────────
type Split<S extends string, D extends string> =
  S extends `${infer Head}${D}${infer Tail}` ? [Head, ...Split<Tail, D>] : [S];

type PathParts = Split<"user.profile.name", ".">; // ["user", "profile", "name"]

type Length<T extends readonly unknown[]> = T["length"];
type PartCount = Length<PathParts>; // 3

// ─────────────────────────────────────────────
// 2. Generating every dot-notation path of a nested object
//    type - a recursive mapped type whose values are
//    indexed back out to form one union of strings
// ─────────────────────────────────────────────
type Paths<T> = T extends object
  ? { [K in keyof T & string]: T[K] extends object ? K | `${K}.${Paths<T[K]>}` : K }[keyof T & string]
  : never;

interface Settings {
  theme: { color: string; fontSize: number };
  notifications: { email: boolean };
  version: number;
}

type SettingsPath = Paths<Settings>;
// "theme" | "theme.color" | "theme.fontSize" | "notifications" | "notifications.email" | "version"

// ─────────────────────────────────────────────
// 3. Looking up the type at a path - split the path on
//    its first dot and recurse into the matching property
// ─────────────────────────────────────────────
type Get<T, P extends string> = P extends `${infer Head}.${infer Rest}`
  ? Head extends keyof T
    ? Get<T[Head], Rest>
    : never
  : P extends keyof T
    ? T[P]
    : never;

type EmailSetting = Get<Settings, "notifications.email">; // boolean
type ColorSetting = Get<Settings, "theme.color">; // string

// ─────────────────────────────────────────────
// 4. A typed getter - only valid paths are accepted, and
//    the return type follows the path that was passed in
// ─────────────────────────────────────────────
function getPath<T, P extends Paths<T> & string>(obj: T, path: P): Get<T, P> {
  return path.split(".").reduce<any>((current, key) => current[key], obj);
}

const settings: Settings = {
  theme: { color: "dark", fontSize: 14 },
  notifications: { email: true },
  version: 3,
};

const color: ColorSetting = getPath(settings, "theme.color");
const email: EmailSetting = getPath(settings, "notifications.email");

console.log(`color: ${color}, email: ${email}, fontSize: ${getPath(settings, "theme.fontSize")}`);
const parts: PathParts = ["user", "profile", "name"];
console.log(`parts: ${parts.join(" > ")}`);
// getPath(settings, "theme.colour"); // Error: "theme.colour" is not a valid path
