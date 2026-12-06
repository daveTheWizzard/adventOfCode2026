import { Puzzle } from '../core/Puzzle';
import { Graph } from '../utils/Graph';

class Day6 extends Puzzle {
  graph: Graph;
  constructor(inputPath: string) {
    super(inputPath);
    this.graph = new Graph();
    this.inputLines.forEach((line) => {
      let parts = line.split('-');
      let node = Number(parts[0]);
      let neighbours = parts[1]!.split(',').map((x) => Number(x));
      this.graph.addUndirectedEdges(node, neighbours);
    });
    this.graph.printGraph();
  }

  solvePart1() {
    let visitedNodes = this.getBorderNodes(this.graph);
    while (visitedNodes.size !== this.graph.numberOfNodes() - 1) {
      let neighbours = new Set(this.graph.getAdjacentNodes([...visitedNodes]));
      visitedNodes = neighbours.union(visitedNodes);
    }
    let centerNode = this.graph.getNodes().find((n) => !visitedNodes.has(n));
    return centerNode;
  }

  getBorderNodes(graph: Graph): Set<number> {
    let result = new Set<number>();
    graph.adjacencyList.entries().forEach(([node, neighbours]) => {
      if (neighbours.length <= 3) result.add(node);
    });
    return result;
  }

  solvePart2() {
    return 42;
  }
}

const day6 = new Day6('input/day6/input.txt');
console.log('Solution Part 1: ' + day6.solvePart1());
console.log('Solution Part 2: ' + day6.solvePart2());
