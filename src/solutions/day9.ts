import { Puzzle } from '../core/Puzzle';

enum Dir {
  Up,
  Down,
  Left,
  Right,
}

class Day9 extends Puzzle {
  connections: Map<string, Dir[]>;
  off: number[][];
  printTimes: [string, number][];
  constructor(inputPath: string) {
    super(inputPath);
    this.connections = new Map();
    this.off = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];
    this.connections.set('-', [Dir.Left, Dir.Right]);
    this.connections.set('|', [Dir.Up, Dir.Down]);
    this.connections.set('F', [Dir.Down, Dir.Right]);
    this.connections.set('7', [Dir.Left, Dir.Down]);
    this.connections.set('L', [Dir.Up, Dir.Right]);
    this.connections.set('J', [Dir.Up, Dir.Left]);
    this.printTimes = [
      ['|', 2],
      ['-', 3],
      ['F', 5],
      ['7', 7],
      ['L', 11],
      ['J', 13],
    ];
  }

  solvePart1() {
    this.fillTraces();
    let score = this.getScore();
    return score;
  }

  getScore(): number {
    let score = 0;
    this.inputMatrix.forEach((row, rowNum) => {
      row.forEach((entry, columnNum) => {
        score += this.getScoreOfField(entry, rowNum, columnNum);
      });
    });
    return score;
  }

  getScoreOfField(trace: string, rowNum: number, colNum: number): number {
    if (trace === '.' || trace === '#') return 0;
    let printTime = this.printTimes.find(([v, t]) => v === trace)![1];
    let positionFactor = 1 + rowNum + colNum * 1000;
    return printTime * positionFactor;
  }

  fillTraces() {
    let newTraceFound = true;
    while (newTraceFound) {
      newTraceFound = false;
      this.inputMatrix.forEach((row, rowNum) => {
        row.forEach((entry, columnNum) => {
          if (entry === '.') {
            let connectableNeighbors = this.getConnectableNeighbors(
              rowNum,
              columnNum,
            );
            let trace = this.getTraceForNeighbors(connectableNeighbors);
            if (trace) {
              this.inputMatrix[rowNum]![columnNum] = trace;
              newTraceFound = true;
            }
          }
        });
      });
    }
  }

  getConnectableNeighbors(rowNum: number, columnNum: number): [Dir, boolean][] {
    // second argument of return value gives whether the connection is enforced
    let neighbors: [Dir, boolean][] = [];
    const isEnforced = (x: number, y: number): boolean =>
      this.inputMatrix[x]?.[y] !== '.';
    if (this.connectsRight(rowNum, columnNum - 1)) {
      neighbors.push([Dir.Left, isEnforced(rowNum, columnNum - 1)]);
    }
    if (this.connectsUp(rowNum + 1, columnNum)) {
      neighbors.push([Dir.Down, isEnforced(rowNum + 1, columnNum)]);
    }
    if (this.connectsLeft(rowNum, columnNum + 1)) {
      neighbors.push([Dir.Right, isEnforced(rowNum, columnNum + 1)]);
    }
    if (this.connectsDown(rowNum - 1, columnNum)) {
      neighbors.push([Dir.Up, isEnforced(rowNum - 1, columnNum)]);
    }
    return neighbors;
  }

  connectsUp(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum]?.[columnNum];
    if (!trace) return false;
    return ['|', 'L', 'J', '.'].includes(trace);
  }

  connectsDown(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum]?.[columnNum];
    if (!trace) return false;
    return ['|', 'F', '7', '.'].includes(trace);
  }

  connectsLeft(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum]?.[columnNum];
    if (!trace) return false;
    return ['-', '7', 'J', '.'].includes(trace);
  }

  connectsRight(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum]?.[columnNum];
    if (!trace) return false;
    return ['-', 'F', 'L', '.'].includes(trace);
  }

  getTraceForNeighbors(neighbors: [Dir, boolean][]): string | undefined {
    let trace;
    let n1: Dir | undefined = undefined;
    let n2: Dir | undefined = undefined;
    if (neighbors.length === 2) {
      n1 = neighbors[0]![0];
      n2 = neighbors[1]![0];
    } else {
      let neighborsEnforcingDirection = neighbors.filter(
        ([, isEnforced]) => isEnforced,
      );
      if (neighborsEnforcingDirection.length === 2) {
        n1 = neighborsEnforcingDirection[0]![0];
        n2 = neighborsEnforcingDirection[1]![0];
      }
    }
    if (n1 !== undefined && n2 !== undefined) {
      let connection = this.connections
        .entries()
        .find(
          ([, [td1, td2]]) =>
            (td1 === n1 && td2 === n2) || (td2 === n1 && td1 === n2),
        );
      trace = connection![0];
    }
    return trace;
  }

  solvePart2() {
    return 42;
  }
}

const day9 = new Day9('input/day9/input.txt');
console.log('Solution Part 1: ' + day9.solvePart1());
console.log('Solution Part 2: ' + day9.solvePart2());
