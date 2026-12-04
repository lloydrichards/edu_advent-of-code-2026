import { Console, Effect, Option } from "effect";
import { Argument, Command, Flag } from "effect/cli";

const day = Argument.Int("day");

export const advent = Command.make("advent", { day }, ({ day }) =>
  Effect.gen(function* () {
    yield* Console.log(`Advent of Code - Day ${day}`);

    return Option.some(0);
  }),
).pipe(
  Command.withDescription("Run the code for the Advent of Code challenge"),
);
