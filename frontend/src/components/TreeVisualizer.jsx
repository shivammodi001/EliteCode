import React, { useState } from "react";
import { motion } from "framer-motion";

// Tree Node Component
const TreeNode = ({ node, highlighted }) => {
  if (!node) return null;

  return (
    <div className="flex flex-col items-center">
      <motion.div
        className={`w-12 h-12 flex items-center justify-center rounded-full border-2 ${
          highlighted ? "bg-yellow-300 border-yellow-600" : "bg-white border-black"
        }`}
        animate={{ scale: highlighted ? 1.2 : 1 }}
        transition={{ duration: 0.3 }}
      >
        {node.value}
      </motion.div>

      <div className="flex space-x-4 mt-2">
        <TreeNode node={node.left} highlighted={highlighted && node.left?.highlight} />
        <TreeNode node={node.right} highlighted={highlighted && node.right?.highlight} />
      </div>
    </div>
  );
};

// Insert Function
const insertNode = (root, value) => {
  if (!root) return { value, left: null, right: null };
  if (value < root.value) root.left = insertNode(root.left, value);
  else root.right = insertNode(root.right, value);
  return root;
};

// Traversals
const inorder = (node, result = []) => {
  if (!node) return result;
  inorder(node.left, result);
  result.push(node);
  inorder(node.right, result);
  return result;
};

const preorder = (node, result = []) => {
  if (!node) return result;
  result.push(node);
  preorder(node.left, result);
  preorder(node.right, result);
  return result;
};

const postorder = (node, result = []) => {
  if (!node) return result;
  postorder(node.left, result);
  postorder(node.right, result);
  result.push(node);
  return result;
};

export default function BSTVisualizer() {
  const [root, setRoot] = useState(null);
  const [input, setInput] = useState("");
  const [highlightedNodes, setHighlightedNodes] = useState([]);

  const handleInsert = () => {
    const value = parseInt(input);
    if (!isNaN(value)) {
      const newRoot = insertNode(root, value);
      setRoot({ ...newRoot });
    }
    setInput("");
  };

  const traverse = (type) => {
    if (!root) return;
    let order = [];
    if (type === "inorder") order = inorder(root);
    else if (type === "preorder") order = preorder(root);
    else if (type === "postorder") order = postorder(root);

    let i = 0;
    const interval = setInterval(() => {
      if (i >= order.length) {
        clearInterval(interval);
        setHighlightedNodes([]);
        return;
      }
      setHighlightedNodes([order[i]]);
      i++;
    }, 1000);
  };

  const renderTree = (node) => {
    if (!node) return null;
    return (
      <div className="flex flex-col items-center">
        <motion.div
          className={`w-12 h-12 flex items-center justify-center rounded-full border-2 ${
            highlightedNodes.includes(node) ? "bg-green-300 border-green-600" : "bg-white border-black"
          }`}
          animate={{ scale: highlightedNodes.includes(node) ? 1.2 : 1 }}
          transition={{ duration: 0.3 }}
        >
          {node.value}
        </motion.div>
        <div className="flex space-x-4 mt-2">
          {renderTree(node.left)}
          {renderTree(node.right)}
        </div>
      </div>
    );
  };

  return (
    <div className="text-center p-4">
      <h2 className="text-2xl font-bold mb-4">🌳 BST Visualizer</h2>
      
      <div className="mb-4">
        <input
          type="number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border p-2 rounded mr-2"
          placeholder="Enter number"
        />
        <button onClick={handleInsert} className="bg-blue-500 text-white px-4 py-2 rounded">
          Insert
        </button>
      </div>

      <div className="flex justify-center space-x-4 mb-4">
        <button onClick={() => traverse("inorder")} className="bg-green-500 text-white px-4 py-2 rounded">
          Inorder
        </button>
        <button onClick={() => traverse("preorder")} className="bg-yellow-500 text-white px-4 py-2 rounded">
          Preorder
        </button>
        <button onClick={() => traverse("postorder")} className="bg-red-500 text-white px-4 py-2 rounded">
          Postorder
        </button>
      </div>

      <div className="flex justify-center mt-6">{renderTree(root)}</div>
    </div>
  );
}
