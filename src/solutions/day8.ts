import { off } from 'process';
import { Puzzle } from '../core/Puzzle';

class Day8 extends Puzzle {
  seed: string;
  passwordStart: number;
  passwordLength: number;

  constructor(inputPath: string) {
    super(inputPath);
    this.seed = 'abcde';
    this.passwordStart = 100000000000060;
    this.passwordLength = 8;
  }

  solvePart1() {
    let password = this.seed;
    let step = 1;
    while (password.length < this.passwordStart + this.passwordLength) {
      password = this.step(password, step);
      step++;
    }
    return password.slice(
      this.passwordStart - 1,
      this.passwordStart - 1 + this.passwordLength,
    );
  }

  step(input: string, step: number): string {
    let letters = input.slice(step - 1, 2 * step - 1);
    letters = letters.split('').reverse().join('');
    return input + letters;
  }

  solvePart2() {
    let result = '';
    for (let i = 0; i < this.passwordLength; i++) {
      result += this.getCharAtPosition(this.passwordStart + i);
    }
    console.log(result);
  }

  getCharAtPosition(position: number): string {
    if (position <= this.seed.length) {
      return this.seed[position - 1]!;
    } else {
      let stepNumber = this.getStepNumber(position); // need step-many steps to reach this position
      let sizeOfStep = this.getLength(stepNumber);
      let positionBeforeLast = sizeOfStep - position;
      let newPosition = stepNumber + positionBeforeLast;
      return this.getCharAtPosition(newPosition);
    }
  }

  getStepNumber(position: number) {
    return Math.ceil(
      0.5 * (Math.sqrt(-8 * this.seed.length + 8 * position + 1) - 1),
    );
  }

  getLength(step: number) {
    return this.seed.length + (step * (step + 1)) / 2;
  }
}

const day8 = new Day8('input/day7/input.txt');
// console.log('Solution Part 1: ' + day8.solvePart1());
console.log('Solution Part 2: ' + day8.solvePart2());
