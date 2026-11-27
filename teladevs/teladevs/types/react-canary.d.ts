// <ViewTransition> ships in Next's bundled React but its types live in the
// opt-in @types/react canary file. A reference pulls them in globally.
//
// The documented alternative — adding "react/canary" to compilerOptions.types
// — would be wrong here: tsconfig.json has no "types" array, so creating one
// would stop TypeScript auto-including every other @types package.
/// <reference types="react/canary" />
