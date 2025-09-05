import { useState } from "react";

function StackVisualizer() {
  const [stack, setStack] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const push = () => {
    if (inputValue.trim() === "") return;
    setStack([...stack, inputValue]);
    setInputValue("");
  };

  const pop = () => {
    if (stack.length === 0) return;
    setStack(stack.slice(0, -1));
  };

  const peek = () => {
    if (stack.length === 0) return;
    alert(`Top Element: ${stack[stack.length - 1]}`);
  };

  const reset = () => {
    setStack([]);
  };

  return (
    <div className="flex flex-col items-center p-6">
      <h2 className="text-2xl font-bold mb-4">📚 Stack Visualizer</h2>

      {/* Input + Buttons */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border px-2 py-1 rounded"
          placeholder="Enter value"
        />
        <button
          onClick={push}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Push
        </button>
        <button
          onClick={pop}
          className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Pop
        </button>
        <button
          onClick={peek}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Peek
        </button>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700"
        >
          Reset
        </button>
      </div>

      {/* Stack Visualization */}
      <div className="flex flex-col-reverse items-center gap-2 mt-6">
        {stack.length === 0 ? (
          <p className="text-gray-400">Stack is empty</p>
        ) : (
          stack.map((item, index) => (
            <div
              key={index}
              className="w-32 h-12 flex items-center justify-center bg-purple-600 text-white font-bold rounded shadow-lg animate-bounce"
            >
              {item}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default StackVisualizer;
