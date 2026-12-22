/** What the editor and the framed preview say to each other. Both check that the other side is on this site. */
export type ToFrame = { type: "run"; code: string; /** Edge to edge, for whole screens. */ screen: boolean };
export type FromFrame = { type: "ready" } | { type: "ok" } | { type: "error"; message: string };
