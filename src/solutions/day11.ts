import { Puzzle } from '../core/Puzzle';

type Instruction = [string, number, [string, number] | undefined];
class Day11 extends Puzzle {
  instructions: Instruction[]; // e.g.["+", 48, ["<", 460]]

  constructor(inputPath: string) {
    super(inputPath);
    this.instructions = [];
  }
  solvePart1() {
    this.readInstructions();
    let accumulator = 412;
    this.instructions.forEach((i) => {
      accumulator = this.executeInstruction(i, accumulator);
    });
    return accumulator;
  }

  readInstructions() {
    this.inputLines.forEach((line) => {
      let words = line.split(' ');
      let operation = words[3]!;
      let value = this.getValue(words);
      let condition = this.getCondition(words);
      this.instructions.push([operation, value, condition]);
    });
  }

  getValue(line: string[]): number {
    if (line[2] !== 'acc') return Number(line[2]!);
    else return Number(line[4]!);
  }

  getCondition(line: string[]): [string, number] | undefined {
    if (line.length <= 5) return undefined;
    let inequalitySymbol = line[7]!;
    let comparedTo = Number(line[8]!);
    return [inequalitySymbol, comparedTo];
  }

  executeInstruction(instruction: Instruction, accumulator: number): number {
    if (!this.conditionIsSatisfied(accumulator, instruction[2]))
      return accumulator;
    if (instruction[0] === '-') return instruction[1] - accumulator;
    return instruction[1] + accumulator;
  }

  conditionIsSatisfied(
    value: number,
    condition: [string, number] | undefined,
  ): boolean {
    if (condition === undefined) return true;
    if (condition[0] === '<') return value < condition[1];
    return value > condition[1];
  }

  solvePart2() {
    return 42;
  }
}

const day11 = new Day11('input/day11/example.txt');
console.log('Solution Part 1: ' + day11.solvePart1());
console.log('Solution Part 2: ' + day11.solvePart2());
