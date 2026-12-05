import { Puzzle } from '../core/Puzzle';

class Day5 extends Puzzle {
  instructions: string[];

  constructor(inputPath: string) {
    super(inputPath);
    this.instructions = this.inputLines[0]!.split(' ');
    this.instructions = this.instructions.map((i) => i.slice(1, i.length - 1));
  }

  solvePart1() {
    let possibleNumbers = new Set<number>();
    let numberOfInstructions = this.instructions.length;
    for (let i1 = 0; i1 < numberOfInstructions; i1++)
      for (let i2 = 0; i2 < numberOfInstructions; i2++) {
        for (let i3 = 0; i3 < numberOfInstructions; i3++) {
          let number = this.executeInstructions([
            this.instructions[i1]!,
            this.instructions[i2]!,
            this.instructions[i3]!,
          ]);
          possibleNumbers.add(number);
        }
      }
    let result = [...possibleNumbers.values()].reduce(
      (prev, curr) => prev + curr,
      0,
    );
    return result;
  }

  executeInstructions(instructions: string[]) {
    let result = 0;
    for (let i of instructions) result = this.executeInstruction(result, i);
    return result;
  }

  executeInstruction(value: number, instruction: string): number {
    if (instruction === 'bksp') {
      if (value <= 10) return 0;
      else {
        let valueAsString = value
          .toString()
          .slice(0, value.toString().length - 1);
        return Number(valueAsString);
      }
    } else if (instruction === 'oct') {
      return Number(value.toString(8));
    } else if (instruction.includes('->')) {
      let toBeReplaced = instruction.slice(0, instruction.indexOf('->'));
      let useToReplace = instruction.slice(instruction.indexOf('>') + 1);
      return Number(value.toString().replaceAll(toBeReplaced, useToReplace));
    } else if (instruction.includes('/')) {
      return Math.floor(value / Number(instruction.slice(1)));
    } else if (instruction.includes('*')) {
      return value * Number(instruction.slice(1));
    } else {
      if (value === 0) return Number(instruction);
      else {
        return Number(value.toString().concat(instruction));
      }
    }
  }

  solvePart2() {
    let explored = new Set<number>();
    let unexplored = new Set<number>([1]);
    while (unexplored.size > 0) {
      let unexploredValue = unexplored.values().next().value;
      for (const instruction of this.instructions) {
        let newCandidate = this.executeInstruction(
          unexploredValue!,
          instruction,
        );
        if (
          newCandidate.toString().length <= 4 &&
          !explored.has(newCandidate)
        )
          unexplored.add(newCandidate);
      }
      unexplored.delete(unexploredValue!);
      explored.add(unexploredValue!);
    }
    let result = explored.values().reduce((acc, res) => acc + res, 0);
    return result;
  }
}

const day5 = new Day5('input/day5/input.txt');
console.log('Solution Part 1: ' + day5.solvePart1());
console.log('Solution Part 2: ' + day5.solvePart2());
