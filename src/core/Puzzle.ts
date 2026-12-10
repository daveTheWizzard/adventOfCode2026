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
    return require('fs').readFileSync(path, 'utf8').split('\n')
  }

  transpose(matrix: any[][]): any[][] {
    return matrix[0]!.map((_, colIndex) => matrix.map((row) => row[colIndex]));
  }

  printMap(map: string[][]) {
    map.forEach((row) => console.log(row.join('') + '\n'));
  }

  toString(matrix: any[][]) : string{
    let string = matrix.map((row) => row.join(' ')).join('\n')
    return string
  }

  printMatrix(matrix: any[][]) {
    console.log(this.toString(matrix))
  }

  abstract solvePart1(): any;
  abstract solvePart2(): any;
}
