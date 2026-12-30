// Make Graph and Add Vertex;
class Graph {
  constructor() {
    this.data = {};
  }
  addVertix(vertex) {
    if (!this.data[vertex]) {
      this.data[vertex] = [];
    }
  }
  // Connect Vertex with Edge
  addEdge(v1, v2) {
    if (!this.data[v1]) {
      this.addVertix(v1);
    }
    if (!this.data[v2]) {
      this.addVertix(v2);
    }
    this.data[v1].push(v2);
    this.data[v2].push(v1);
  }
  // Remove Edge in Graph
  removeEdge(v1, v2) {
    this.data[v1] = this.data[v1].filter((item) => {
      return item != v2;
    });
    this.data[v2] = this.data[v2].filter((item) => {
      return item != v1;
    });
  }
  // Remove Vertex in Graph
  removeVertex(vertex) {
    if (!this.data[vertex]) {
      return;
    }
    for (let item of this.data[vertex]) {
      this.removeEdge(vertex, item);
    }
    delete this.data[vertex];
  }
}

let graph = new Graph();
graph.addVertix("A");
graph.addVertix("B");
graph.addVertix("C");
graph.addVertix("D");

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "C");
graph.addEdge("D", "B");

graph.removeEdge("A", "B");
graph.removeEdge("B", "C");
graph.removeEdge("D", "B");
graph.removeEdge("A", "C");

graph.removeVertex("B");
console.log(graph.data);

// ==========================================================================
