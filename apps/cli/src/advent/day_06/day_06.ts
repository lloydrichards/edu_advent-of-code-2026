import {
  Array,
  Console,
  Effect,
  flow,
  Graph,
  Number,
  Option,
  String,
} from "effect";
import { readInput } from "../utils";

export const day_06 = Effect.fn("day_06")(function* () {
  const input = yield* readInput(new URL("./input.txt", import.meta.url));

  const example = String.stripMargin(`|7-8
|6-9,8
|1-4,6
|5-7,6,2
|9-2,4
|3-1
|8-3`);

  const graphParser = flow(
    String.trim,
    String.split("\n"),
    Array.map((line) => {
      const [node, edges] = line.split("-");
      const edgeList = edges!.split(",").map((e) => e.trim());

      return [node, edgeList] as const;
    }),
    Array.reduce(Graph.undirected<string, number>(), (graph, [node, edges]) =>
      Graph.mutate(graph, (mutated) => {
        const getNode = (label: string) =>
          Graph.findNode(mutated, (n) => n === label).pipe(
            Option.getOrElse(() => Graph.addNode(mutated, label)),
          );
        const a = getNode(node!);
        for (const edge of edges) {
          Graph.addEdge(mutated, a, getNode(edge), 1);
        }
      }),
    ),
  );

  const graph = graphParser(input);

  const nodes = Array.fromIterable(Graph.indices(Graph.nodes(graph)));

  const min = Array.reduce(
    nodes,
    [-1, Number.Number.MAX_SAFE_INTEGER] as readonly [number, number],
    (min, node) => {
      const distances = Graph.unweightedDistances(graph, node);
      const sum = Math.max(...distances.values());
      return min[1] < sum ? min : ([node, sum] as const);
    },
  );

  return Option.getOrElse(Graph.getNode(graph, min[0]), () => "No node found");
});
