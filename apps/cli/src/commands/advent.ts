import { Console, Effect, Match } from "effect";
import { Argument, Command } from "effect/cli";
import { day_01 } from "../advent/day_01/day_01";
import { day_02 } from "../advent/day_02/day_02";
import { day_03 } from "../advent/day_03/day_03";
import { day_04 } from "../advent/day_04/day_04";
import { day_05 } from "../advent/day_05/day_05";
import { day_06 } from "../advent/day_06/day_06";

const day = Argument.Int("day");

export const advent = Command.make(
  "advent",
  { day },
  Effect.fn(function* ({ day }) {
    yield* Console.log(`Advent of Code - Day ${day}\n`);

    const result = yield* Match.value(day).pipe(
      Match.when(1, () => day_01()),
      Match.when(2, () => day_02()),
      Match.when(3, () => day_03()),
      Match.when(4, () => day_04()),
      Match.when(5, () => day_05()),
      Match.when(6, () => day_06()),
      Match.orElse(() => Effect.succeed(`No code available for Day ${day}`)),
    );

    yield* Console.log(result);
    return result;
  }),
).pipe(
  Command.withDescription("Run the code for the Advent of Code challenge"),
);
