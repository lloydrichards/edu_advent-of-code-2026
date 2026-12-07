import { Effect, FileSystem, Path } from "effect";

export const readInput = Effect.fn("readInput")(function* (url: URL) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const file = yield* path.fromFileUrl(url);

  const input = yield* fs.readFileString(file);

  return input;
});
