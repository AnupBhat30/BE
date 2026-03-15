"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock3, Laugh, TriangleAlert } from "lucide-react";
import { getMoodQuote, getEngineeringJoke } from "@/lib/countdown";

export default function EngineeringEasterEggs() {
  const [showTerminal, setShowTerminal] = useState(false);
  const [showTimeComplexity, setShowTimeComplexity] = useState(false);
  const [quote, setQuote] = useState(getMoodQuote());
  const [joke, setJoke] = useState(getEngineeringJoke());

  return (
    <div className="space-y-4">
      {/* Terminal Easter Egg */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-gray-900 rounded-xl p-4 font-mono text-green-400 text-sm cursor-pointer overflow-hidden"
        onClick={() => setShowTerminal(!showTerminal)}
      >
        <div className="flex items-center gap-2 mb-2">
          <span className="text-red-400">●</span>
          <span className="text-yellow-400">●</span>
          <span className="text-green-400">●</span>
          <span className="text-gray-600 text-xs ml-2">Terminal</span>
        </div>

        {showTerminal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <p>$ loading_college_memories.sh</p>
            <p className="text-blue-400">▌ 98% complete...</p>
            <p>$ console.log(&quot;404: Student life ending soon&quot;)</p>
            <p>&quot;404: Student life ending soon&quot;</p>
            <p>$ npm run graduate</p>
            <p className="text-yellow-400">
              Warning: Adulting.exe not found
            </p>
          </motion.div>
        )}
      </motion.div>

      {/* Mood Quote */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-linear-to-r from-cyan-100 to-blue-100 rounded-xl p-4 cursor-pointer"
        onClick={() => setQuote(getMoodQuote())}
      >
        <p className="text-gray-900 font-mono text-sm">
          <span className="text-green-600">{">"}</span> {quote}
        </p>
        <p className="text-xs text-blue-600 mt-2">(Click for new quote)</p>
      </motion.div>

      {/* Time Complexity */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-linear-to-r from-purple-100 to-pink-100 rounded-xl p-4 cursor-pointer"
        onClick={() => setShowTimeComplexity(!showTimeComplexity)}
      >
        <div className="mb-2 flex items-center gap-2 text-purple-900">
          <Clock3 className="h-5 w-5" />
          <p className="font-bold">Time Complexity Analysis</p>
        </div>
        {showTimeComplexity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-1 font-mono text-sm text-purple-800"
          >
            <p>const college_duration = O(4 years)</p>
            <p>const exam_stress = O(n²)</p>
            <p>const sleep_deprivation = O(∞)</p>
            <p>const learning_efficiency = O(log n)</p>
            <p>const nostalgia = O(n!) ← Factorial!</p>
          </motion.div>
        )}
      </motion.div>

      {/* Engineering Joke */}
      <motion.div
        whileHover={{ y: -5 }}
        className="bg-linear-to-r from-amber-100 to-orange-100 rounded-xl p-4 cursor-pointer"
        onClick={() => setJoke(getEngineeringJoke())}
      >
        <div className="mb-2 flex items-center gap-2 text-gray-900">
          <Laugh className="h-5 w-5" />
          <p className="font-semibold">Daily Engineers Joke</p>
        </div>
        <p className="text-gray-800">{joke}</p>
        <p className="text-xs text-amber-600 mt-2">(Click for new joke)</p>
      </motion.div>

      {/* "Last Time" Checklist */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-linear-to-r from-emerald-100 to-teal-100 rounded-xl p-4"
      >
        <div className="mb-3 flex items-center gap-2 text-emerald-900">
          <TriangleAlert className="h-5 w-5" />
          <p className="font-bold">&ldquo;Last Time&rdquo; Checklist</p>
        </div>
        <div className="space-y-2 text-sm text-emerald-900">
          {[
            { item: "Last viva", done: true },
            { item: "Last canteen lunch", done: false },
            { item: "Last submission panic", done: false },
            { item: "Last group study session", done: false },
            { item: "Last class presentation", done: false },
            { item: "Last 9 AM lecture", done: false },
          ].map((checklist, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="checkbox"
                defaultChecked={checklist.done}
                className="w-4 h-4 cursor-pointer"
                readOnly
              />
              <span className={checklist.done ? "line-through opacity-50" : ""}>
                {checklist.item}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
