import React, { useState, useEffect, useRef } from "react";

const SortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [speed, setSpeed] = useState(300);
  const [sorting, setSorting] = useState(false);
  const isSorting = useRef(false); // <- yaha ref banaya

  useEffect(() => {
    resetArray();
  }, []);

  const resetArray = () => {
    if (isSorting.current) return;
    const arr = Array.from({ length: 20 }, () =>
      Math.floor(Math.random() * 200) + 10
    );
    setArray(arr);
  };

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const bubbleSort = async () => {
    setSorting(true);
    isSorting.current = true;
    let arr = [...array];
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        if (!isSorting.current) {
          setSorting(false);
          return;
        }
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          setArray([...arr]);
          await sleep(speed);
        }
      }
    }
    setSorting(false);
    isSorting.current = false;
  };

  const selectionSort = async () => {
    setSorting(true);
    isSorting.current = true;
    let arr = [...array];
    for (let i = 0; i < arr.length; i++) {
      let minIndex = i;
      for (let j = i + 1; j < arr.length; j++) {
        if (!isSorting.current) {
          setSorting(false);
          return;
        }
        if (arr[j] < arr[minIndex]) minIndex = j;
      }
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      setArray([...arr]);
      await sleep(speed);
    }
    setSorting(false);
    isSorting.current = false;
  };

  const insertionSort = async () => {
    setSorting(true);
    isSorting.current = true;
    let arr = [...array];
    for (let i = 1; i < arr.length; i++) {
      let key = arr[i];
      let j = i - 1;
      while (j >= 0 && arr[j] > key) {
        if (!isSorting.current) {
          setSorting(false);
          return;
        }
        arr[j + 1] = arr[j];
        j--;
        setArray([...arr]);
        await sleep(speed);
      }
      arr[j + 1] = key;
      setArray([...arr]);
      await sleep(speed);
    }
    setSorting(false);
    isSorting.current = false;
  };

  const stopSorting = () => {
    isSorting.current = false; // stop flag
    setSorting(false);
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-green-400 p-6">
      <h1 className="text-3xl font-bold mb-6">Sorting Visualizer</h1>

      <div className="flex gap-3 mb-6">
        <button
          onClick={resetArray}
          className="px-4 py-2 bg-green-600 rounded-lg shadow-md"
          disabled={sorting}
        >
          Generate New Array
        </button>
        <button
          onClick={bubbleSort}
          className="px-4 py-2 bg-blue-600 rounded-lg shadow-md"
          disabled={sorting}
        >
          Bubble Sort
        </button>
        <button
          onClick={selectionSort}
          className="px-4 py-2 bg-purple-600 rounded-lg shadow-md"
          disabled={sorting}
        >
          Selection Sort
        </button>
        <button
          onClick={insertionSort}
          className="px-4 py-2 bg-pink-600 rounded-lg shadow-md"
          disabled={sorting}
        >
          Insertion Sort
        </button>
        <button
          onClick={stopSorting}
          className="px-4 py-2 bg-red-600 rounded-lg shadow-md"
        >
          Stop
        </button>
      </div>

      <div className="flex items-end gap-1 h-64 w-full justify-center bg-gray-900 p-4 rounded-lg">
        {array.map((value, idx) => (
          <div
            key={idx}
            style={{ height: `${value}px` }}
            className="w-6 bg-green-500"
          ></div>
        ))}
      </div>
    </div>
  );
};

export default SortingVisualizer;
