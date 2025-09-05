import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function QueueVisualizer() {
  const [queue, setQueue] = useState([]);
  const [input, setInput] = useState("");

  const enqueue = () => {
    if (input.trim() === "") return;
    setQueue([...queue, input]);
    setInput("");
  };

  const dequeue = () => {
    if (queue.length === 0) return;
    setQueue(queue.slice(1));
  };

  return (
    <div className="text-center p-6">
      <h2 className="text-xl font-semibold mb-4">📦 Queue Visualizer</h2>

      {/* Input box */}
      <div className="flex justify-center gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter value"
          className="border p-2 rounded-lg w-40"
        />
        <button
          onClick={enqueue}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
        >
          Enqueue
        </button>
        <button
          onClick={dequeue}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600"
        >
          Dequeue
        </button>
      </div>

      {/* Queue display */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <AnimatePresence>
          {queue.map((item, index) => (
            <motion.div
              key={item + index}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              className="px-6 py-3 bg-green-300 rounded-lg shadow-md font-semibold"
            >
              {item}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Front & Rear markers */}
      {queue.length > 0 && (
        <div className="flex justify-between mx-auto w-2/3 mt-4 text-sm font-semibold">
          <span>⬅️ Front</span>
          <span>Rear ➡️</span>
        </div>
      )}
    </div>
  );
}

export default QueueVisualizer;
