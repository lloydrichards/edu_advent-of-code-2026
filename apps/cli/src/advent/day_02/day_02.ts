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

  const parser = flow(String.split(""));
  const pattern = "roygbv";
  let waypoint: string[] = parser(pattern);

  yield* Console.log(`waypoint: ${waypoint}`);
  let distance = 0;

  let inputArray = [...input.trim()];

  while (inputArray.length > 0) {
    const best = bestNext(waypoint[0], inputArray);

    if (Option.isNone(best)) {
      yield* Console.log(`No next waypoint found for ${waypoint[0]}`);
      break;
    }

    const found = Array.findFirstIndex(
      Array.appendAll(Array.drop(waypoint, 1), Array.take(waypoint, 1)),
      (i) => i === inputArray[best.value],
    );

    if (Option.isNone(found)) {
      yield* Console.log(
        `No next waypoint found for ${waypoint[0]} in inputArray`,
      );
      break;
    }

    distance += found.value + 1;
    yield* Console.log(`index: ${found.value} distance: ${distance}`);

    inputArray = pipe(inputArray, Array.remove(best.value));
    waypoint = pipe(
      waypoint,
      Array.drop(found.value + 1),
      Array.appendAll(Array.take(waypoint, found.value + 1)),
    );
    yield* Console.log(`new waypoint: ${waypoint}`);
  }

  yield* Console.log(distance);

  // return distance;
});

const bestNext = (
  current: string | undefined,
  remaining: string[],
): Option.Option<number> => {
  const pattern = "roygbv";
  if (!current) {
    return Option.none();
  }
  const currentIndex = pattern.indexOf(current);
  if (currentIndex === -1) {
    return Option.none();
  }

  for (let i = pattern.length; i >= 1; i--) {
    const nextIndex = (currentIndex + i) % pattern.length;
    const nextChar = pattern[nextIndex];
    if (!nextChar) {
      return Option.none();
    }
    const foundIndex = remaining.indexOf(nextChar);
    if (foundIndex !== -1) {
      return Option.some(foundIndex);
    }
  }

  return Option.none();
};
