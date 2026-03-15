"use client";

import { useState, useEffect } from "react";
import { BookOpenText, CheckCircle2 } from "lucide-react";
import { addMemoryToStorage, getRandomMemory } from "@/lib/countdown";

export default function MemoryJar() {
  const [memory, setMemory] = useState("");
  const [currentMemory, setCurrentMemory] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Rotate memories every 5 seconds
    const interval = setInterval(() => {
      const newMem = getRandomMemory();
      setCurrentMemory(newMem);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (memory.trim()) {
      addMemoryToStorage(memory);
      setMemory("");
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2000);

      // Update current memory display
      const randomMem = getRandomMemory();
      setCurrentMemory(randomMem);
    }
  };

  return (
    <div className="bg-linear-to-br from-pink-50 to-purple-50 rounded-2xl p-6 shadow-lg border border-pink-100">
      <div className="mb-4 flex items-center gap-3 text-purple-900">
        <BookOpenText className="h-6 w-6" />
        <h2 className="text-2xl font-bold">Memory Jar</h2>
      </div>
      <p className="text-sm text-purple-700 mb-4">
        Leave an anonymous memory or thought for the batch. Watch memories
        appear below!
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 mb-4">
        <textarea
          value={memory}
          onChange={(e) => setMemory(e.target.value)}
          placeholder="Share a memory, joke, or message for the batch..."
          className="w-full p-3 rounded-lg border-2 border-pink-200 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200 resize-none"
          rows={3}
        />
        <button
          type="submit"
          className="w-full bg-linear-to-r from-pink-400 to-purple-400 hover:from-pink-500 hover:to-purple-500 text-white font-bold py-2 px-4 rounded-lg transition transform hover:scale-105"
        >
          Add to Jar
        </button>
      </form>

      {submitted && (
        <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-green-600">
          <CheckCircle2 className="h-4 w-4" />
          Memory saved! It&apos;ll rotate in soon...
        </p>
      )}

      {currentMemory && (
        <div className="bg-white rounded-lg p-4 border-l-4 border-purple-400 italic text-purple-900">
          &ldquo;{currentMemory}&rdquo;
        </div>
      )}
    </div>
  );
}
