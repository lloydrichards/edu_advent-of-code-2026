import { BunRuntime, BunServices } from "@effect/platform-bun";
import { Effect, Layer } from "effect";
import { Command } from "effect/cli";
import { advent } from "./commands/advent";

const root = Command.make("aoc");

// NOTE: Modules inject additional subcommands through Command.withSubcommands.
const AllCommands = Command.withSubcommands([advent]);

// NOTE: Modules append additional runtime layers through Layer.mergeAll.
const RuntimeLayers = Layer.mergeAll(BunServices.layer);

root.pipe(
  AllCommands,
  Command.run({ version: "0.0.0" }),
  Effect.provide(RuntimeLayers),
  BunRuntime.runMain,
);
