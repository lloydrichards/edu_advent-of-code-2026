import {
  Array,
  Console,
  Effect,
  FileSystem,
  flow,
  Match,
  Number,
  Option,
  Path,
  pipe,
  String,
} from "effect";

export const day_05 = Effect.fn("day_05")(function* () {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;

  const filename = yield* path.fromFileUrl(
    new URL("./input.txt", import.meta.url),
  );

  const input = yield* fs.readFileString(filename);

  const example = "[9] [*9] [/2] [1->9] [oct] [bksp]";

  const parseButtons = flow(
    String.trim,
    String.split(" "),
    Array.map((s) =>
      Match.value(s).pipe(
        Match.when(
          (t) => /^\[\d+\]$/.test(t),
          () => mAppend(Number.parse(s.slice(1, -1))),
        ),
        Match.when(
          (t) => /^\[\*\d+\]$/.test(t),
          () => mMultiply(Number.parse(s.slice(2, -1))),
        ),
        Match.when(
          (t) => /^\[\/\d+\]$/.test(t),
          () => mDivide(Number.parse(s.slice(2, -1))),
        ),
        Match.when(
          (t) => /^\[\d+->\d+\]$/.test(t),
          () => {
            const [a, b] = s.slice(1, -1).split("->").map(Number.parse);
            if (!a || !b) {
              return () => s;
            }
            return mReplace(a, b);
          },
        ),
        Match.when(
          (t) => /^\[oct\]$/.test(t),
          () => mOctal(),
        ),
        Match.when(
          (t) => /^\[bksp\]$/.test(t),
          () => mBackspace(),
        ),
        Match.orElse(() => () => s),
      ),
    ),
  );

  const buttons = parseButtons(input);

  const seed: (typeof buttons)[number][][] = [[]];

  const combos = pipe(
    Array.range(1, 3),
    Array.scan(seed, (sequences) =>
      Array.cartesianWith(sequences, buttons, (sequence, button) => [
        ...sequence,
        button,
      ]),
    ),
    Array.drop(1),
    Array.flatten,
  );

  const result = Number.sumAll(
    pipe(
      combos,
      Array.map((sequence) =>
        sequence.reduce((current, button) => button(current), "0"),
      ),
      Array.map(Number.parse),
      Array.dedupe,
      Array.getSomes,
    ),
  );

  return result;
});

const mAppend = (a: Option.Option<number>) => (current: string) => {
  if (Option.isNone(a)) {
    return current;
  }
  if (current === "0") {
    return `${a.value}`;
  }
  return `${current}${a.value}`;
};

const mMultiply = (a: Option.Option<number>) => (current: string) => {
  const currentNum = Number.parse(current);
  if (Option.isNone(a) || Option.isNone(currentNum)) {
    return current;
  }
  return `${currentNum.value * a.value}`;
};

const mDivide = (a: Option.Option<number>) => (current: string) => {
  const currentNum = Number.parse(current);
  if (Option.isNone(a) || Option.isNone(currentNum) || a.value === 0) {
    return current;
  }
  return `${Math.floor(currentNum.value / a.value)}`;
};

const mReplace =
  (a: Option.Option<number>, b: Option.Option<number>) => (current: string) => {
    if (Option.isNone(a) || Option.isNone(b)) {
      return current;
    }

    return current.replace(
      new RegExp(a.value.toString(), "g"),
      b.value.toString(),
    );
  };

const mOctal = () => (current: string) => {
  const currentNum = Number.parse(current);
  if (Option.isNone(currentNum)) {
    return current;
  }

  return currentNum.value.toString(8);
};

const mBackspace = () => (current: string) => {
  if (current.length === 0) {
    return current;
  }
  if (current.length === 1) {
    return "0";
  }
  return current.slice(0, -1);
};
