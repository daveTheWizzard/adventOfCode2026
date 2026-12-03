import { Puzzle } from '../core/Puzzle';

enum Symbol {
  Tree = '#',
  Ground = '.',
}

class Day3 extends Puzzle {
  positionToSymbol: Map<string, Symbol>; // positions are of the form "[x,y]"
  dimensions: [number, number];

  constructor(inputPath: string) {
    super(inputPath);
    this.dimensions = [this.inputMatrix.length, this.inputMatrix[0].length];
    this.positionToSymbol = new Map();
    this.inputMatrix.forEach((line, rowNumber) => {
      line.forEach((value, columnNumber) => {
        this.positionToSymbol.set(
          this.toString([rowNumber, columnNumber]),
          value as Symbol,
        );
      });
    });
  }

  toString(tuple: [number, number]) {
    return JSON.stringify(tuple);
  }

  solvePart1() {
    let result = 0;
    for (const [position, symbol] of this.positionToSymbol) {
      if (symbol === Symbol.Tree)
        result =
          result +
          this.getNumberOfSquaresWithUpperLeftCornerAtGivenPosition(
            this.toTuple(position),
          );
    }
    return result;
  }

  toTuple(input: string) {
    return JSON.parse(input) as [number, number];
  }

  getNumberOfSquaresWithUpperLeftCornerAtGivenPosition(
    position: [number, number],
  ): number {
    let numberOfSquares = 0;
    for (
      let sideLength = 1;
      sideLength < this.dimensions[0] - position[0];
      sideLength++
    ) {
      if (
        this.doPositionsContainOnlyTrees([
          [position[0] + sideLength, position[1]], // lower left corner
          [position[0], position[1] + sideLength], // upper right corneer
          [position[0] + sideLength, position[1] + sideLength], // lower right corner
        ])
      )
        numberOfSquares++;
    }
    return numberOfSquares;
  }

  doPositionsContainOnlyTrees(positions: [number, number][]): Boolean {
    return positions.every((x) => this.isTreeAtPosition(x));
  }

  isTreeAtPosition(position: [number, number]): Boolean {
    return (
      position[0] < this.dimensions[0] &&
      position[1] < this.dimensions[1] &&
      (this.positionToSymbol.get(
        this.toString([position[0], position[1]]),
      ) as Symbol) === Symbol.Tree
    );
  }
  solvePart2() {
    return 42;
  }
}

const day3 = new Day3('input/day3.txt');
console.log('Solution Part 1: ' + day3.solvePart1());
console.log('Solution Part 2: ' + day3.solvePart2());
