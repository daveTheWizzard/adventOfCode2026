import { Puzzle } from '../core/Puzzle';

class Day1 extends Puzzle {
  solvePart1() {
    const tuples = this.getIdsAndOccurences()
    tuples.sort((a, b) => b[1] - a[1])
    return tuples[0]![0] * tuples[1]![0] * tuples[2]![0]
  }

   getIdsAndOccurences(){
    const occurences = new Map<number, number>();
    this.inputLines.forEach((id) => {
      const id_number = Number(id)
      occurences.set(id_number, (occurences.get(id_number) ?? 0) + 1)
    })
    let tuples = Array.from(occurences.entries())
    return tuples
  }

  solvePart2() {
    const tuples = this.getIdsAndOccurences()
    tuples.sort((a, b) => a[1] - b[1])
    return tuples[0]![0] * tuples[1]![0] * tuples[2]![0]
  }
}

const day1 = new Day1('input/day1.txt');
console.log('Solution Part 1: ' + day1.solvePart1());
console.log('Solution Part 2: ' + day1.solvePart2());
