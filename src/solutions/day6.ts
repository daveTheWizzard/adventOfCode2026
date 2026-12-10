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
    let coordinates = this.getCoordinatesOfNodes();
    let one = coordinates.find(([n]) => n === 1);
    let two = coordinates.find(([n]) => n === 2);
    let three = coordinates.find(([n]) => n === 3);
    let light = coordinates.find(([n]) => n === 2026);
    let rotated = coordinates.map(([n, [x, y]]) => [n, [40 - y, x]]); // rotate to the left (figured out by drawing it)
    let newLight = rotated.find(([n]) => n === 2026);
    let newOne = rotated.find(([n]) => n === 1);
    console.log(one, two, three, light, newLight, newOne)
    // compute it by hand with the values above
  }

  getCoordinatesOfNodes() {
    let upperLeft = this.graph
      .getNodes()
      .find((n) => this.graph.getNeighbours(n).length === 2)!;
    let lowerRight = this.graph
      .getNodes()
      .find((n) => this.graph.getLengthOfShortestPath(n, upperLeft!) === 80)!; // 80 because field is 40x40
    let lowerLeft = this.graph
      .getNodes()
      .find(
        (n) =>
          n !== upperLeft &&
          n !== lowerRight &&
          this.graph.getNeighbours(n).length === 2,
      )!;
    let coordinates: [number, [number, number]][] = []; // mapping each node to its position
    this.graph.getNodes().forEach((n) => {
      let distanceToOrigin = this.graph.getLengthOfShortestPath(n, upperLeft)!;
      let distanceToLowerRight = this.graph.getLengthOfShortestPath(
        n,
        lowerLeft,
      )!;
      let y = (distanceToLowerRight + distanceToOrigin - 40) / 2;
      let x = distanceToOrigin - y;
      coordinates.push([n, [x, y]]);
    });
    return coordinates;
  }
}

const day6 = new Day6('input/day6/input.txt');
console.log('Solution Part 1: ' + day6.solvePart1());
console.log('Solution Part 2: ' + day6.solvePart2());
