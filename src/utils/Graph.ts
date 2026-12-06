export class Graph {
  adjacencyList: Map<number, number[]>;

  constructor() {
    this.adjacencyList = new Map();
  }

  numberOfNodes(): number {
    return this.adjacencyList.keys().toArray().length;
  }

  getNodes(): number[] {
    return this.adjacencyList.keys().toArray();
  }

  nodeExists(n: number): boolean {
    return this.adjacencyList.get(n) !== undefined;
  }

  addNode(n: number) {
    if (!this.nodeExists(n)) this.adjacencyList.set(n, []);
  }

  addUndirectedEdge(v: number, w: number) {
    if (!this.nodeExists(v)) this.addNode(v);
    if (!this.nodeExists(w)) this.addNode(w);
    this.adjacencyList.get(v)!.push(w);
    this.adjacencyList.get(w)!.push(v);
  }

  addUndirectedEdges(start: number, neighbours: number[]) {
    neighbours.forEach((n) => this.addUndirectedEdge(start, n));
  }

  getNeighbours(v: number): number[] {
    if (!this.nodeExists(v)) return [];
    return this.adjacencyList.get(v)!;
  }

  // result does not contain any of the given nodes
  getAdjacentNodes(nodes: number[]): number[] {
    let result = new Set<number>();
    nodes.forEach((v) => {
      this.getNeighbours(v).forEach((w) => {
        if (!nodes.some((x) => x === w)) result.add(w);
      });
    });
    return [...result.values()];
  }

  getShortestPath(source: number, target: number): number[] | undefined {
    const visited: Set<number> = new Set();
    // The queue contains the known paths from start (first entry is the target, second entry is the path)
    const queue: [number, number[]][] = [];
    queue.push([source, [source]]);
    visited.add(source);
    while (queue.length > 0) {
      const [currentNode, currentPath] = queue.shift()!;

      if (currentNode === target) return currentPath;

      for (const neighbour of this.getNeighbours(currentNode)) {
        if (!visited.has(neighbour))
          queue.push([neighbour, [...currentPath, neighbour]]);
        visited.add(neighbour);
      }
    }
    return undefined;
  }

  getLengthOfShortestPath(source: number, target: number): number | undefined{
    let numberOfVisitedNodes =  this.getShortestPath(source, target)?.length;
    if(numberOfVisitedNodes)
      return numberOfVisitedNodes - 1
    else
      return undefined
  }

  printGraph() {
    var nodes = this.adjacencyList.keys();

    for (var n of nodes) {
      var neighbours = this.adjacencyList.get(n);
      var neighboursString = '';

      for (var neighbour of neighbours!) neighboursString += neighbour + ' ';
      console.log(n + ' -> ' + neighboursString);
    }
  }
}
