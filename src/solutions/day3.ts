import { Puzzle } from '../core/Puzzle';

class Day3 extends Puzzle {
  cMax: number;
  rMax: number;

  constructor(inputPath: string) {
    super(inputPath);
    this.cMax = this.inputMatrix.length - 1;
    this.rMax = this.inputMatrix[0].length - 1;
  }

  solvePart1() {
    let result = 0;
    for (let r = 0; r <= this.rMax; r++)
      for (let c = 0; c <= this.cMax; c++)
        if (this.inputMatrix[r][c] === '#')
          result =
            result + this.getNumberOfSquaresWithGivenUpperLeftCorner(r, c);
    return result;
  }

  getNumberOfSquaresWithGivenUpperLeftCorner(
    rowIndex: number,
    columnIndex: number,
  ): number {
    let numberOfSquares = 0;
    for (
      let sideLength = 1;
      sideLength <= this.cMax - columnIndex;
      sideLength++
    ) {
      if (
        this.doPositionsContainOnlyTrees([
          [rowIndex + sideLength, columnIndex], // lower left corner
          [rowIndex, columnIndex + sideLength], // upper right corneer
          [rowIndex + sideLength, columnIndex + sideLength], // lower right corner
        ])
      )
        numberOfSquares++;
    }
    return numberOfSquares;
  }

  doPositionsContainOnlyTrees(positions: [number, number][]): Boolean {
    return positions.every((x) => this.isTreeAtPosition(x[0], x[1]));
  }

  isTreeAtPosition(rowIndex: number, columnIndex: number): Boolean {
    return (
      rowIndex <= this.rMax &&
      columnIndex <= this.cMax &&
      this.inputLines[rowIndex][columnIndex] === '#'
    );
  }

  solvePart2() {
  /*   let result = 0;
    for (const [position, symbol] of this.positionToSymbol) {
      if (symbol === Symbol.Tree)
        result =
          result +
          this.getNumberOfPossiblyRotatedSquaresWithUpperLeftCornerAtGivenPosition(
            this.toTuple(position),
          );
    }
    return result; */
    return 42;
  }

/*   getNumberOfPossiblyRotatedSquaresWithUpperLeftCornerAtGivenPosition(
    position: [number, number],
  ): number {
    // where to seatch for the possible positions? for the lower left: only go down (if you dont go down, the other point is the upper left)
    // go left and right to the side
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
  } */
} 

const day3 = new Day3('input/day3.txt');
console.log('Solution Part 1: ' + day3.solvePart1());
console.log('Solution Part 2: ' + day3.solvePart2());
