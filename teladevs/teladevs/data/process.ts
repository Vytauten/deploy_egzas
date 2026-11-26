// The five stages of a project, in order. Order is the content: the
// /about spine draws downward as the reader descends, so the sequence
// enacts the process it describes.
//
// The five stages of a project, in order. This file owns only the
// sequence — every word of the copy lives in messages/*.json under
// about.stages.<id>, so both locales stay in step.

export const STAGE_IDS = ["call", "design", "build", "launch", "after"] as const;

export type StageId = (typeof STAGE_IDS)[number];
