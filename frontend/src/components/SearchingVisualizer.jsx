import { useState } from "react";

function SearchingVisualizer() {
  const [array, setArray] = useState([]);
  const [userInput, setUserInput] = useState("");
  const [target, setTarget] = useState("");
  const [currentIndex, setCurrentIndex] = useState(null);
  const [foundIndex, setFoundIndex] = useState(null);
  const [message, setMessage] = useState("");
  const [searching, setSearching] = useState(false);

  const handleArraySubmit = () => {
    if (userInput.trim() === "") return;
    const nums = userInput.split(",").map((n) => Number(n.trim()));
    setArray(nums);
    setUserInput("");
    reset();
  };

  const reset = () => {
    setCurrentIndex(null);
    setFoundIndex(null);
    setMessage("");
    setSearching(false);
  };

  const linearSearch = async () => {
    reset();
    setSearching(true);
    for (let i = 0; i < array.length; i++) {
      setCurrentIndex(i);
      await new Promise((resolve) => setTimeout(resolve, 800));
      if (array[i] === Number(target)) {
        setFoundIndex(i);
        setMessage(`✅ Element found at index ${i}`);
        setSearching(false);
        return;
      }
    }
    setMessage("❌ Element not found");
    setSearching(false);
  };

  const binarySearch = async () => {
    reset();
    setSearching(true);
    let left = 0,
      right = array.length - 1;
    while (left <= right) {
      let mid = Math.floor((left + right) / 2);
      setCurrentIndex(mid);
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (array[mid] === Number(target)) {
        setFoundIndex(mid);
        setMessage(`✅ Element found at index ${mid}`);
        setSearching(false);
        return;
      } else if (array[mid] < Number(target)) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    setMessage("❌ Element not found");
    setSearching(false);
  };

  return (
    <div className="text-center">
      <h2 className="text-xl font-semibold mb-4">🔍 Searching Visualizer</h2>
      <p className="mb-4">Enter your own array and visualize Linear & Binary Search</p>

      {/* Array Input */}
      <div className="mb-4">
        <input
          type="text"
          className="border px-2 py-1 rounded mr-2 w-64"
          placeholder="Enter numbers (comma separated)"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <button
          onClick={handleArraySubmit}
          className="bg-purple-500 text-white px-3 py-1 rounded"
        >
          Set Array
        </button>
      </div>

      {/* Target Input */}
      <input
        type="number"
        className="border px-2 py-1 rounded mr-2"
        placeholder="Enter target"
        value={target}
        onChange={(e) => setTarget(e.target.value)}
      />
      <button
        onClick={linearSearch}
        disabled={searching}
        className="bg-blue-500 text-white px-3 py-1 rounded mr-2"
      >
        Linear Search
      </button>
      <button
        onClick={binarySearch}
        disabled={searching}
        className="bg-green-500 text-white px-3 py-1 rounded"
      >
        Binary Search
      </button>

      {/* Array Boxes */}
      <div className="flex justify-center mt-6 space-x-4">
        {array.map((num, i) => (
          <div
            key={i}
            className={`w-12 h-12 flex items-center justify-center border rounded-lg text-lg font-bold
              ${i === currentIndex ? "bg-yellow-300" : ""}
              ${i === foundIndex ? "bg-green-400 text-white" : ""}`}
          >
            {num}
          </div>
        ))}
      </div>

      {/* Result */}
      {message && (
        <div className="mt-6 flex justify-center">
          <div className="bg-gray-800 text-white px-6 py-4 rounded-lg shadow-lg text-lg font-semibold">
            {message}
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchingVisualizer;
