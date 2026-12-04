import { Puzzle } from '../core/Puzzle';

class Day4 extends Puzzle {
  solvePart1() {
    let result = 0;
    this.inputMatrix.forEach((line) => {
      result += this.minimalNumberOfInstructions(line);
    });
    return result;
  }

  minimalNumberOfInstructions(barcode: string[]): number {
    let firstQuestionmarkIndex = barcode.findIndex((x) => x === '?');
    if (firstQuestionmarkIndex === -1)
      return this.numberOfInstructions(barcode);
    else {
      let res = barcode.length;
      'roygbv'.split('').forEach((color) => {
        let modBarcode = [...barcode];
        modBarcode.splice(firstQuestionmarkIndex, 1, color);
        let numberOfInstructions = this.minimalNumberOfInstructions(modBarcode);
        if (numberOfInstructions <= res) res = numberOfInstructions;
      });
      return res;
    }
  }

  numberOfInstructions(barcode: string[]): number {
    for (let i = 0; i <= barcode.length; i++) {
      let candidate = barcode.slice(0, i + 1);
      if (this.isValidInstructionForBarcode(barcode, candidate)) return i + 1;
    }
    return NaN;
  }

  isValidInstructionForBarcode(
    barcode: string[],
    instruction: string[],
  ): boolean {
    for (const [index, color] of barcode.entries()) {
      if (color !== instruction[this.mod(index, instruction.length)])
        return false;
    }
    return true;
  }

  solvePart2() {
    return 42;
  }
}

const day4 = new Day4('input/day4/input.txt');

console.log('Solution Part 1: ' + day4.solvePart1());
console.log('Solution Part 2: ' + day4.solvePart2());
