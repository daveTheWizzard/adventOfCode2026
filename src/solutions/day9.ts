import { Puzzle } from '../core/Puzzle';

enum Dir {
  Up,
  Down,
  Left,
  Right,
}
class DayN extends Puzzle {
  connections: Map<string, number[][]>;
  off: number[][];
  constructor(inputPath: string) {
    super(inputPath);
    this.connections = new Map();
    this.off = [
      [-1, 0],
      [1, 0],
      [0, -1],
      [0, 1],
    ];
    this.connections.set('-', [this.off[Dir.Left]!, this.off[Dir.Right]!]);
    this.connections.set('|', [this.off[Dir.Up]!, this.off[Dir.Down]!]);
    this.connections.set('F', [this.off[Dir.Down]!, this.off[Dir.Right]!]);
    this.connections.set('7', [this.off[Dir.Left]!, this.off[Dir.Down]!]);
    this.connections.set('L', [this.off[Dir.Up]!, this.off[Dir.Right]!]);
    this.connections.set('J', [this.off[Dir.Up]!, this.off[Dir.Left]!]);
  }

  solvePart1() {
    this.inputMatrix.forEach((row, rowNum) => {
      row.forEach((entry, columnNum) => {
        if (entry === '.') {
          let connectableNeighbors = this.getConnectableNeighbors(
            rowNum,
            columnNum,
          );
          if (connectableNeighbors.length === 2) {
          }
        }
      });
    });
  }

  getConnectableNeighbors(rowNum: number, columnNum: number): number[][] {
    let neighbors = [];
    if (this.connectsRight(rowNum, columnNum - 1)) neighbors.push([0, -1]);
    if (this.connectsUp(rowNum + 1, columnNum)) neighbors.push([1, 0]);
    if (this.connectsLeft(rowNum, columnNum + 1)) neighbors.push([0, 1]);
    if (this.connectsDown(rowNum - 1, columnNum)) neighbors.push([-1, 0]);
    return neighbors;
  }

  connectsUp(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum - 1]?.[columnNum];
    if (!trace) return false;
    return ['|', 'L', 'J', '.'].includes(trace);
  }

  connectsDown(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum - 1]?.[columnNum];
    if (!trace) return false;
    return ['|', 'F', '7', '.'].includes(trace);
  }

  connectsLeft(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum - 1]?.[columnNum];
    if (!trace) return false;
    return ['-', '7', 'J', '.'].includes(trace);
  }

  connectsRight(rowNum: number, columnNum: number): boolean {
    let trace = this.inputMatrix[rowNum - 1]?.[columnNum];
    if (!trace) return false;
    return ['-', 'F', 'L', '.'].includes(trace);
  }

  getTraceForNeighbors(neighbors: number[][]) {}

  solvePart2() {
    return 42;
  }
}

const dayN = new DayN('input/day1/day1.txt');
console.log('Solution Part 1: ' + dayN.solvePart1());
console.log('Solution Part 2: ' + dayN.solvePart2());
