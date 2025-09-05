import { useState } from "react";
import SortingVisualizer from "../components/SortingVisualizer";
import SearchingVisualizer from "../components/SearchingVisualizer";
import StackVisualizer from "../components/StackVisualizer";
import QueueVisualizer from "../components/QueueVisualizer";
import TreeVisualizer from "../components/TreeVisualizer";
import GraphVisualizer from "../components/GraphVisualizer";

function Visualizer() {
  const [active, setActive] = useState("sorting");

  return (
    <div className="min-h-screen bg-black text-green-400 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        ⚡ DSA Visualizer
      </h1>

      <div className="flex justify-center gap-4 mb-8 flex-wrap">
        <button onClick={() => setActive("sorting")} className="btn">Sorting</button>
        <button onClick={() => setActive("searching")} className="btn">Searching</button>
        <button onClick={() => setActive("stack")} className="btn">Stack</button>
        <button onClick={() => setActive("queue")} className="btn">Queue</button>
        <button onClick={() => setActive("tree")} className="btn">Tree</button>
        <button onClick={() => setActive("graph")} className="btn">Graph</button>
      </div>

      <div className="bg-neutral-900 border border-neutral-700 p-6 rounded-xl shadow-lg">
        {active === "sorting" && <SortingVisualizer />}
        {active === "searching" && <SearchingVisualizer />}
        {active === "stack" && <StackVisualizer />}
        {active === "queue" && <QueueVisualizer />}
        {active === "tree" && <TreeVisualizer />}
        {active === "graph" && <GraphVisualizer />}
      </div>
    </div>
  );
}

export default Visualizer;
