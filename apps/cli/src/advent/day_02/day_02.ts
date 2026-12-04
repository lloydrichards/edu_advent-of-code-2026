import {
  Array,
  Console,
  Effect,
  FileSystem,
  flow,
  Number,
  Option,
  Order,
  Path,
  pipe,
  String,
} from "effect";

export const day_02 = Effect.fn("day_01")(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const filename = yield* path.fromFileUrl(
    new URL("./input.txt", import.meta.url),
  );
  const input = yield* fs.readFileString(filename);

  const parser = flow(String.split(""), Array.drop(1));
  const pattern = "roygbv";
  let waypoint: string[] = parser(pattern);

  yield* Console.log(`waypoint: ${waypoint}`);
  let distance = 0;
  for (const next of input) {
    yield* Console.log(`next: ${next}`);
    const found = Array.findFirstIndex(waypoint, (value) => value === next);

    if (Option.isNone(found)) {
      break;
    }

    distance += found.value + 1;
    yield* Console.log(`index: ${found.value} distance: ${distance}`);

    waypoint = pipe(
      waypoint,
      Array.drop(found.value + 1),
      Array.appendAll(String.split(pattern, "")),
    );
    yield* Console.log(`new waypoint: ${waypoint}`);
  }

  yield* Console.log(distance);

  // return distance;
});
