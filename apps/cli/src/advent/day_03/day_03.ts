import {
  Array,
  Console,
  Effect,
  FileSystem,
  flow,
  Option,
  Path,
  String,
} from "effect";

export const day_03 = Effect.fn("day_03")(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const filename = yield* path.fromFileUrl(
    new URL("./input.txt", import.meta.url),
  );

  const input = yield* fs.readFileString(filename);

  const parser = flow(
    String.split("\n"),
    Array.map(String.split("")),
    Array.map(Array.map(Option.liftPredicate((c) => c === "#"))),
  );

  const map = parser(input);
  const isSquare = makeIsSquare(map);
  const trees = Array.flatMap(map, (row, y) =>
    Array.map(row, (cell, x) =>
      Option.isSome(cell) ? ([x, y] as const) : undefined,
    ),
  );

  let total = 0;
  for (const [index, tree] of trees.entries()) {
    const remainingTrees = Array.drop(trees, index + 1);
    if (!tree) {
      continue;
    }
    for (const nextTree of remainingTrees) {
      if (!nextTree || nextTree[1] > tree[1]) {
        continue;
      }

      const offset = nextTree[0]! - tree[0]!;

      if (isSquare(tree, offset)) {
        total += 1;
      }
    }
  }

  return total;
});

const makeIsSquare =
  (
    map: [
      [Option.Option<"#">, ...Option.Option<"#">[]],
      ...[Option.Option<"#">, ...Option.Option<"#">[]][],
    ],
  ) =>
  (current: readonly [number, number], offset: number) => {
    const [x0, y0] = current;

    const x1 = (x0 + offset) % map[0]!.length;
    const y1 = y0 + offset;

    if (y1 >= map.length) {
      return false;
    }

    const topRight = map[y1]![x1];
    const bottomLeft = map[y0]![x0];
    const bottomRight = map[y1]![x0];

    return [topRight, bottomRight, bottomLeft].every(
      (d) => d !== undefined && Option.isSome(d),
    );
  };
