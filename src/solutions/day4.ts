import { Puzzle } from '../core/Puzzle';

class Day4 extends Puzzle {
  solvePart1() {
    let result = 0;
    this.inputMatrix.forEach(line => {
      result += this.minimalNumberOfInstructions(line);
    });
    return result;
  }

  minimalNumberOfInstructions(barcode: string[]): number {
    for (let nI = 1; nI <= barcode.length; nI++) {
      if (this.isNumberOfInstructionsPossible(barcode, nI)) return nI;
    }
    throw new Error('Unreachable code reached');
  }

  isNumberOfInstructionsPossible(
    barcode: string[],
    numberOfInstructions: number,
  ): boolean {
    for (let i = 0; i < numberOfInstructions; i++) {
      let entries = barcode
        .slice(i)
        .filter(
          (value, index) =>
            (this.mod(index, numberOfInstructions) ?? 0) === 0 && value !== '?',
        );
      if (entries.some(v => v !== entries[0])) return false;
    }
    return true;
  }

  solvePart2() {
    return this.minimalNumberOfInstructions(this.inputMatrix.flatMap(x => x))
  }
}

const day4 = new Day4('input/day4/input.txt');

console.log('Solution Part 1: ' + day4.solvePart1());
console.log('Solution Part 2: ' + day4.solvePart2());
