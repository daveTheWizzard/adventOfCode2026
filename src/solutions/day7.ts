import { writeFileSync } from 'fs';
import { Puzzle } from '../core/Puzzle';

class Day7 extends Puzzle {
  positions: [string, number, number][];
  from: [string, string, number, number][];
  between: [string, string, string][];
  constructor(inputPath: string) {
    super(inputPath);
    this.positions = [];
    this.from = [];
    this.between = [];
    for (const line of this.inputLines) {
      if (line.includes('at')) {
        let words = line.split(' ');
        let coordinates = words[3]!.split(',');
        this.positions.push([
          words[0]!,
          Number(coordinates[0]),
          Number(coordinates[1]),
        ]);
      }
      if (line.includes('from')) {
        let words = line.split(' ');
        let coordinates = words[2]!.split(',');
        this.from.push([
          words[0]!,
          words[4]!,
          Number(coordinates[0]),
          Number(coordinates[1]),
        ]);
      }
      if (line.includes('between')) {
        let words = line.split(' ');
        this.between.push([words[0]!, words[3]!, words[5]!]);
      }
    }
  }

  solvePart1(): [number, number] {
    while (this.positions.find((x) => x[0] === 'SHOVEL') === undefined) {
      for (const [v, w, x, y] of this.from) {
        if (this.isPositionKnown(w) && !this.isPositionKnown(v)) {
          let wPos = this.getPosition(w);
          this.positions.push([v, wPos![0] + x, wPos![1] + y]);
        }
      }
      for (const [w, a, b] of this.between)
        if (
          this.isPositionKnown(a) &&
          this.isPositionKnown(b) &&
          !this.isPositionKnown(w)
        ) {
          let aPos = this.getPosition(a);
          let bPos = this.getPosition(b);
          this.positions.push([
            w,
            (aPos![0] + bPos![0]) / 2,
            (aPos![1] + bPos![1]) / 2,
          ]);
        }
    }
    return this.getPosition('SHOVEL')!;
  }

  getPosition(name: string): [number, number] | undefined {
    let element = this.positions.find((x) => x[0] === name);
    return element ? [element![1], element![2]] : undefined;
  }

  isPositionKnown(name: string): boolean {
    return this.getPosition(name) !== undefined;
  }

  solvePart2() {
    let variables = this.getAllVariables();
    let variableDefinitions = 'set I := 0..1;\n';
    variables.forEach((v) => {
      variableDefinitions += `var ${v}{I};\n`;
    });
    let constraints = '';
    this.positions.forEach(([v, x, y]) => {
      constraints += `subject to positionOf${v}X:\n`;
      constraints += `${v}[0] = ${x};\n`;
      constraints += `subject to positionOf${v}Y:\n`;
      constraints += `${v}[1] = ${y};\n`;
    });
    this.from.forEach(([v, w, x, y]) => {
      constraints += `subject to ${v}From${w}X:\n`;
      constraints += `${v}[0] = ${w}[0] + ${x};\n`;
      constraints += `subject to ${v}From${w}Y:\n`;
      constraints += `${v}[1] = ${w}[1] + ${y};\n`;
    });
    this.between.forEach(([v, a, b]) => {
      constraints += `subject to ${v}Between${a}And${b}{i in I}:\n`;
      constraints += `${v}[i] = (${a}[i] + ${b}[i])/2;\n`;
    });
    let lp = variableDefinitions + "minimize Objective:\nX[0];\n" + constraints
    lp += `\nsolve; \n\ndisplay X;\n\nend;`
    writeFileSync('out/lip_day7.mod', lp);
    // solve with glpsol --math lip_ay7.mod
  }

  getAllVariables(): string[] {
    let result = new Set<string>();
    this.positions.forEach(([n]) => result.add(n));
    this.from.forEach(([n, m]) => {
      result.add(n);
      result.add(m);
    });
    this.between.forEach(([n, m, p]) => {
      result.add(n);
      result.add(m);
      result.add(p);
    });
    return [...result];
  }
}

const day7 = new Day7('input/day7/input.txt');
// console.log('Solution Part 1: ' + day7.solvePart1());
console.log('Solution Part 2: ' + day7.solvePart2());
