import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";

function RandomStr() {
  const [randomStr, setRandomeStr] = useState("");
  const [length, setLength] = useState(15);
  const [copied, setCopied] = useState(false);

  const GenerateString = useCallback(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setRandomeStr(result);
  }, [length]);

  useEffect(() => {
    GenerateString();
  }, [GenerateString]);

  const handleCopy = () => {
    navigator.clipboard.writeText(randomStr);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-green-300 via-purple-400 to-teal-500">
      <div className="backdrop-blur-lg bg-white/20 shadow-2xl rounded-3xl p-10 w-full max-w-lg text-center border border-white/30">
        <h1 className="text-3xl font-extrabold text-white drop-shadow-md mb-8">
          🎲 Random String Generator
        </h1>

        <div className="flex items-center justify-center gap-3 mb-6">
          <label className="font-semibold text-white drop-shadow">
            Length:
          </label>
          <input
            type="number"
            min="1"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="border border-gray-300 rounded-lg p-2 w-24 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>

        <div className="bg-white/80 rounded-xl p-4 mb-6 shadow-md relative">
          <p className="text-lg font-mono text-gray-800 break-words">
            {randomStr}
          </p>
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 text-sm bg-gray-200 px-2 py-1 rounded hover:bg-gray-300 transition"
          >
            {copied ? "✅ Copied" : "📋 Copy"}
          </button>
        </div>
        <div className=" flex flex-col">
          <button
            onClick={GenerateString}
            className="relative px-8 py-3 font-semibold text-white bg-gradient-to-r from-pink-500 to-purple-600 rounded-xl shadow-lg transition-transform transform hover:scale-105 hover:shadow-2xl"
          >
            Generate New String
            <span className="absolute inset-0 rounded-xl bg-white opacity-20 blur-md animate-pulse"></span>
          </button>
          <h4 className=" text-purple-600 font-bold mt-2.5 text-right">
            <Link to="/"> ➡️Go to TanslatorApp</Link>
          </h4>
        </div>
      </div>
    </div>
  );
}

export default RandomStr;
