import {
  Array,
  Console,
  Effect,
  FileSystem,
  flow,
  Number,
  Option,
  Path,
  String,
} from "effect";

export const day_04 = Effect.fn("day_04")(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const filename = yield* path.fromFileUrl(
    new URL("./input.txt", import.meta.url),
  );

  const input = yield* fs.readFileString(filename);

  const barcodeParser = flow(String.split("\n"));

  const barcodes = barcodeParser(input.trim());

  const results = Array.map(barcodes, (barcode) => {
    const result = barcodeReader(barcode);
    if (Option.isSome(result)) {
      return result.value;
    }
    return undefined;
  });

  yield* Console.log("results: \n", results);
  return Number.sumAll(results.filter((r) => r !== undefined));
});

export const barcodeReader = (input: string): Option.Option<number> => {
  for (let length = 1; length <= input.length; length++) {
    const instructions: string[] = [];
    let matches = true;

    for (let i = 0; i < input.length; i++) {
      const color = input[i]!;
      if (color === "?") continue;

      const slot = i % length;
      if (instructions[slot] !== undefined && instructions[slot] !== color) {
        matches = false;
        break;
      }

      instructions[slot] = color;
    }

    if (matches) return Option.some(length);
  }

  return Option.none();
};
