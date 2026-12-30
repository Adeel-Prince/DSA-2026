// Dijkstra’s algorithm?

// Dijkstra's algorithm finds the shortest paths from a starting node to all other nodes in a weighted graph with non-negative edge weights. Created by Edsger W. Dijkstra in 1956, it's a staple for GPS routing, game pathfinding, and network protocols like OSPF.

// How It Works:
// 1. Initialize: Set the distance to the start node to 0 and all other nodes to ∞. Push (0, start) into a min-priority queue (min-heap).
// 2. Pick the closest node: Pop the unvisited node u with the smallest known distance d. If d > dist[u], skip it (lazy deletion for stale heap entries).
// 3. Relax neighbors: For each neighbor v with edge weight w, check if d + w < dist[v]. If so, update dist[v] = d + w, record parent[v] = u (if you need the path), and push (dist[v], v) to the queue.
// 4. Repeat: Keep going until the queue is empty—or stop early if you only needed a single target node.

// Complexity & Gotchas:
// • Time complexity: O((V + E) log V) with a binary heap; O(V²) with a simple array scan.
// • Space complexity: O(V + E) (or O(V) for distance/parent arrays plus queue/graph storage).
// • Negative edges break it: Once a node is popped as final, a later negative edge can't pull its cost back down. Use Bellman–Ford for negative weights (or Johnson's algorithm for all-pairs).
// • Integer overflow: Watch out for d + w overflowing fixed-width ints if using large sentinel values.

// Common Variants

// • Path reconstruction: Track a parent array and walk backward from the target.
// • A*: Adds a heuristic lower bound to steer toward one goal faster.
// • Bidirectional Dijkstra: Searches forward from the source and backward from the target until the frontiers meet.
// • 0-1 BFS: Uses a deque in O(V + E) when weights are only 0 or 1.

// ===================================================================================
