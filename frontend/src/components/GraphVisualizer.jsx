import React, { useState, useEffect } from "react";

const GraphVisualizer = () => {
  const [graph] = useState({
    A: ["B", "C"],
    B: ["D", "E"],
    C: ["F"],
    D: [],
    E: ["F"],
    F: []
  });

  const [visited, setVisited] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const dfs = async (start) => {
    setVisited([]);
    setIsRunning(true);
    const stack = [start];
    const seen = new Set();

    while (stack.length > 0) {
      const node = stack.pop();
      if (!seen.has(node)) {
        seen.add(node);
        setVisited((prev) => [...prev, node]);
        await new Promise((res) => setTimeout(res, 1000)); // delay for visualization
        for (let neighbor of [...graph[node]].reverse()) {
          stack.push(neighbor);
        }
      }
    }
    setIsRunning(false);
  };

  const bfs = async (start) => {
    setVisited([]);
    setIsRunning(true);
    const queue = [start];
    const seen = new Set();

    while (queue.length > 0) {
      const node = queue.shift();
      if (!seen.has(node)) {
        seen.add(node);
        setVisited((prev) => [...prev, node]);
        await new Promise((res) => setTimeout(res, 1000));
        for (let neighbor of graph[node]) {
          queue.push(neighbor);
        }
      }
    }
    setIsRunning(false);
  };

  const nodes = {
    A: { x: 200, y: 50 },
    B: { x: 100, y: 150 },
    C: { x: 300, y: 150 },
    D: { x: 50, y: 250 },
    E: { x: 150, y: 250 },
    F: { x: 300, y: 250 }
  };

  return (
    <div className="flex flex-col items-center p-6">
      <h2 className="text-2xl font-bold mb-4">🕸️ Graph Visualizer</h2>
      <div className="mb-4 flex gap-4">
        <button
          onClick={() => dfs("A")}
          disabled={isRunning}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg disabled:opacity-50"
        >
          Run DFS
        </button>
        <button
          onClick={() => bfs("A")}
          disabled={isRunning}
          className="px-4 py-2 bg-green-500 text-white rounded-lg disabled:opacity-50"
        >
          Run BFS
        </button>
      </div>

      <svg width="400" height="300" className="border rounded-lg shadow-lg">
        {/* Edges */}
        {Object.keys(graph).map((node) =>
          graph[node].map((neighbor) => (
            <line
              key={`${node}-${neighbor}`}
              x1={nodes[node].x}
              y1={nodes[node].y}
              x2={nodes[neighbor].x}
              y2={nodes[neighbor].y}
              stroke="black"
              strokeWidth="2"
            />
          ))
        )}

        {/* Nodes */}
        {Object.keys(nodes).map((node) => (
          <g key={node}>
            <circle
              cx={nodes[node].x}
              cy={nodes[node].y}
              r="20"
              fill={visited.includes(node) ? "orange" : "lightblue"}
              stroke="black"
              strokeWidth="2"
            />
            <text
              x={nodes[node].x}
              y={nodes[node].y + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="bold"
            >
              {node}
            </text>
          </g>
        ))}
      </svg>

      <div className="mt-4">
        <h3 className="font-semibold">Traversal Order:</h3>
        <p className="text-lg">{visited.join(" → ")}</p>
      </div>
    </div>
  );
};

export default GraphVisualizer;
