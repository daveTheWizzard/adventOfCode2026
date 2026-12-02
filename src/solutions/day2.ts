import { Puzzle } from '../core/Puzzle';

enum Color {
  Red = 'r',
  Orange = 'o',
  Yellow = 'y',
  Green = 'g',
  Blue = 'b',
  Violet = 'v',
}
class Day2 extends Puzzle {
  wayPointsSequence: Color[];
  distancesOfColors: Map<string, number>; // string is pair of colors that are mapped
  program: Color[];
  constructor(inputPath: string) {
    super(inputPath);
    this.wayPointsSequence = 'roygbv'.split('').map((x) => x as Color);
    this.program = this.inputMatrix[0].map((x) => x as Color);
    this.distancesOfColors = new Map();
    this.setDistancesOfColors();
  }

  setDistancesOfColors() {
    Object.values(Color).forEach((x) => {
      this.distancesOfColors.set(
        this.key([x, x]),
        this.wayPointsSequence.length,
      );
    });
    this.wayPointsSequence.forEach((startColor, startIndex) => {
      this.wayPointsSequence
        .slice(startIndex + 1)
        .forEach((endColor, endColorPosition) => {
          let endIndex = endColorPosition + 1 + startIndex; // Because the sliced array starts at index 0
          let distance = endIndex - startIndex;
          this.distancesOfColors.set(
            this.key([startColor, endColor]),
            distance,
          );
          this.distancesOfColors.set(
            this.key([endColor, startColor]),
            this.wayPointsSequence.length - distance,
          );
        });
    });
  }
  key(tuple: [Color, Color]): string {
    return `${tuple[0]}-${tuple[1]}`;
  }

  solvePart1() {
    let result = 0;
    let currentColor: Color = Color.Red;
    this.program.forEach((nextColor) => {
      result +=
        this.distancesOfColors.get(this.key([currentColor, nextColor])) ?? 0;
      currentColor = nextColor;
    });
    return result;
  }

  solvePart2() {
    return 42;
  }
}

const day2 = new Day2('input/day2.txt');
console.log('Solution Part 1: ' + day2.solvePart1());
console.log('Solution Part 2: ' + day2.solvePart2());
