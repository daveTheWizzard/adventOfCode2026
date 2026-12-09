export abstract class Puzzle {
  protected inputLines: string[];
  protected inputMatrix: string[][];
  protected inputMatrixOfWords: string[][];
  constructor(inputPath: string) {
    console.log(inputPath);
    this.inputLines = this.load(inputPath);
    this.inputMatrix = this.inputLines.map((line) => line.split(''));
    this.inputMatrixOfWords = this.inputLines.map((line) =>
      line.trim().split(/\s+/),
    );
  }
  mod = (n: number, m: number) => ((n % m) + m) % m;

  private load(path: string): string[] {
    return require('fs').readFileSync(path, 'utf8').split('\n').filter(Boolean);
  }

  transpose(matrix: any[][]): any[][] {
    return matrix[0]!.map((_, colIndex) => matrix.map((row) => row[colIndex]));
  }

  printMap(map: string[][]) {
    map.forEach((row) => console.log(row.join('') + '\n'));
  }

  printMatrix(matrix: any[][]) {
    console.log(matrix.map((row) => row.join(' ')).join('\n'));
  }

  abstract solvePart1(): any;
  abstract solvePart2(): any;
}
