import {
  Array,
  Console,
  Effect,
  FileSystem,
  flow,
  Number,
  Order,
  Path,
  pipe,
  String,
} from "effect";

export const day_01 = Effect.fn("day_01")(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const filename = yield* path.fromFileUrl(
    new URL("./input_01.txt", import.meta.url),
  );
  const input = yield* fs.readFileString(filename);

  const parser = flow(
    String.split("\n"),
    Array.map(Number.parse),
    Array.getSomes,
  );

  const countMap = new Map<number, number>();

  const countOrder = Order.mapInput(
    Order.Number,
    (pair: [number, number]) => pair[1],
  );

  for (const value of parser(input)) {
    const count = countMap.get(value) ?? 0;
    countMap.set(value, count + 1);
  }

  const getTopThree = flow(
    Array.sort(countOrder),
    // Array.reverse,
    Array.take(3),
  );

  yield* Console.log(getTopThree(countMap.entries()));

  return pipe(
    countMap.entries(),
    getTopThree,
    Array.map(([value]) => value),
    Number.multiplyAll,
  );
});
