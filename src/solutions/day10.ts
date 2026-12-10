import { Puzzle } from '../core/Puzzle';
import { Graph } from '../utils/Graph';

class Day10 extends Puzzle {
  graphs: [Graph, number[], number[]][]; // graph, startPositions, endPositions
  constructor(inputPath: string) {
    super(inputPath);
    this.graphs = this.readGraphs();
  }

  solvePart1() {
    let numberOfInstructions = this.graphs.map((g) =>
      this.minimalNumberOfInstructions(g),
    );
    let result = numberOfInstructions.reduce((p, c) => p * c, 1);
    return result;
  }

  minimalNumberOfInstructions(graphEntry: [Graph, number[], number[]]): number {
    let result = 0;
    let graph = graphEntry[0];
    let startPositions = graphEntry[1];
    let endPositions = graphEntry[2];
    startPositions.forEach((s) => {
      endPositions.forEach((e) => {
        let distance = graph.getLengthOfShortestPath(s, e);
        result += distance ?? 0;
      });
    });
    return result;
  }

  readGraphs() {
    let graphs: [Graph, number[], number[]][] = [];
    let graphInputs = this.getInputsForGraphs();
    graphInputs.forEach((input) => {
      let startPositions = this.getPositionsWithEntry(input, '@');
      let startNodes = startPositions.map(([x, y]) =>
        this.nodeNumber(x, y, input),
      );
      let endPositions = this.getPositionsWithEntry(input, 'S');
      let endNodes = endPositions.map(([x, y]) => this.nodeNumber(x, y, input));
      let graph = this.inputToGraph(input);
      graphs.push([graph, startNodes, endNodes]);
    });
    return graphs;
  }
  getPositionsWithEntry(graph: string[][], entry: string): [number, number][] {
    let positions: [number, number][] = [];
    graph.forEach((row, rowNum) => {
      row.forEach((e, colNum) => {
        if (entry === e) positions.push([rowNum, colNum]);
      });
    });
    return positions;
  }

  getInputsForGraphs(): string[][][] {
    let result: string[][][] = [];
    let emptyLines = this.inputLines
      .map((line, index) => {
        if (line === '') return index;
        else return undefined;
      })
      .filter((x) => x !== undefined)
      .concat([this.inputLines.length]);
    let startLine = 0;
    for (let lastLine = 0; lastLine < emptyLines.length; lastLine++) {
      let endLine = emptyLines[lastLine]!;
      let inputForGraph = this.inputMatrix.slice(startLine, endLine);
      result.push(inputForGraph);
      startLine = endLine + 1;
    }
    return result;
  }

  inputToGraph(input: string[][]) {
    let graph = new Graph();
    input.forEach((row, rowNum) => {
      row.forEach((entry, colNum) => {
        if (entry !== '#') {
          let neighbors = this.getNeighbors(input, rowNum, colNum);
          neighbors.forEach(([x, y]) => {
            graph.addUndirectedEdge(
              this.nodeNumber(rowNum, colNum, input),
              this.nodeNumber(x, y, input),
            );
          });
        }
      });
    });
    return graph;
  }

  getNeighbors(input: string[][], r: number, c: number): [number, number][] {
    let neighbors: [number, number][] = [];
    const isValidPosition = (r: number, c: number): boolean => {
      return (
        r >= 0 &&
        c >= 0 &&
        r < input.length &&
        c < input[0]!.length &&
        input[r]![c] !== '#'
      );
    };
    let candidates: [number, number][] = [
      [r - 1, c],
      [r + 1, c],
      [r, c - 1],
      [r, c + 1],
    ];
    candidates.forEach((c) => {
      if (isValidPosition(c[0], c[1])) neighbors.push([c[0], c[1]]);
    });
    return neighbors;
  }

  nodeNumber(row: number, col: number, input: string[][]) {
    return col + row * input[0]!.length;
  }

  solvePart2() {
    return 42;
  }
}

const day10 = new Day10('input/day10/input.txt');
console.log('Solution Part 1: ' + day10.solvePart1());
console.log('Solution Part 2: ' + day10.solvePart2());
