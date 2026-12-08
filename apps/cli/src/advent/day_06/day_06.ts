import {
  Array,
  Console,
  Effect,
  flow,
  Graph,
  Number,
  Option,
  pipe,
  Record,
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
  const dist = manhattanDistance(graph);

  const corners = pipe(
    Graph.nodes(graph),
    Graph.indices,
    Array.fromIterable,
    Array.filter((node) => Graph.degree(graph, node) === 2),
    Array.map((node) => Graph.getNode(graph, node)),
    Array.getSomes,
  );

  const origin = corners[0]!;
  const otherCorners = Array.drop(corners, 1);

  const sideLength = Math.min(
    ...Array.map(otherCorners, (corner) => dist(origin, corner)),
  );

  const adjacentCorners = Array.filter(otherCorners, (corner) => {
    const distance = dist(origin, corner);
    return distance === sideLength;
  });

  const tmpCoord = (node: string) => {
    const fromA = dist(origin, node);
    const fromB = dist(adjacentCorners[0]!, node);

    const x = (fromA - fromB + sideLength) / 2;
    const y = fromA - x;

    return [x, y] as const;
  };

  // The light with ID 2 goes at coordinates 29,59.
  // The light with ID 3 goes at coordinates 56,35.
  // The light with ID 1 goes at coordinates 47,30.
  const knownCoord = new Map<string, [number, number]>([
    ["1", [47, 30]],
    ["2", [29, 59]],
    ["3", [56, 35]],
  ]);

  const anchors = Array.map(Array.fromIterable(knownCoord), ([id, coord]) => ({
    actual: coord,
    tmp: tmpCoord(id),
  }));

  for (const swapped of [true, false]) {
    for (const [signX, signY] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ] as const) {
      const orient = ([x, y]: readonly [number, number]) =>
        swapped ? [y * signY, x * signX] : [x * signX, y * signY];

      const da = anchors[0]!;
      const [dx, dy] = orient(da.tmp);

      const offsetX = da.actual[0] - dx!;
      const offsetY = da.actual[1] - dy!;

      const fits = anchors.every(({ actual, tmp }) => {
        const [tx, ty] = orient(tmp);
        return actual[0] === tx! + offsetX && actual[1] === ty! + offsetY;
      });

      if (fits) {
        const [x, y] = orient(tmpCoord("2026"));
        return [x! + offsetX, y! + offsetY] as const;
      }
    }
  }

  return "No valid orientation found for the coordinates.";
});

const manhattanDistance =
  (graph: Graph.UndirectedGraph<string, number>) => (a: string, b: string) => {
    const nodeA = Graph.findNode(graph, (n) => n === a);
    const nodeB = Graph.findNode(graph, (n) => n === b);

    if (Option.isNone(nodeA) || Option.isNone(nodeB)) {
      throw new Error(
        `One of the nodes ${a} or ${b} was not found in the graph.`,
      );
    }

    const distances = Graph.unweightedDistances(graph, nodeA.value);
    return distances.get(nodeB.value) ?? Number.Number.MAX_SAFE_INTEGER;
  };
