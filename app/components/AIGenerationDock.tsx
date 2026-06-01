"use client";
import { motion } from "framer-motion";
import { Sparkles, Send, Loader } from "lucide-react";
import { useEffect, useState, type FormEvent, type Dispatch, type SetStateAction } from "react";

interface AIGenerationDockProps {
  prompt: string;
  setPrompt: Dispatch<SetStateAction<string>>;
  content: string;
  setContent: Dispatch<SetStateAction<string>>;
  onGenerate: (e: FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
  onExit: () => void;
}

export default function AIGenerationDock({
  prompt,
  setPrompt,
  content,
  setContent,
  onGenerate,
  isLoading,
  onExit,
}: AIGenerationDockProps) {
  const [displayedContent, setDisplayedContent] = useState("");
  const [charCount, setCharCount] = useState(0);

  // Typewriter effect
  useEffect(() => {
    if (!content) {
      setDisplayedContent("");
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index <= content.length) {
        setDisplayedContent(content.substring(0, index));
        setCharCount(index);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [content]);

  const charPercentage = (charCount / 280) * 100;
  const charColor =
    charPercentage > 90 ? "bg-red-500" : charPercentage > 70 ? "bg-amber-400" : "bg-cyan-400";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-2xl mx-auto px-4 py-12"
    >
      <div className="relative">
        {/* Glow background */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -inset-4 bg-linear-to-r from-indigo-600/20 via-cyan-600/20 to-indigo-600/20 blur-2xl rounded-2xl"
        />

        {/* Main container */}
        <div className="relative bg-slate-900/60 border border-white/10 rounded-2xl backdrop-blur-xl overflow-hidden">
          {/* Console header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-linear-to-r from-indigo-600/10 to-cyan-600/10">
            <div className="flex items-center gap-3">
              <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 2, repeat: Infinity }}>
                <Sparkles className="w-4 h-4 text-indigo-400" />
              </motion.div>
              <span className="text-sm font-mono text-cyan-300 tracking-widest">
                AI_GENERATION_INTERFACE
              </span>
            </div>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-full bg-amber-400/40" />
              <div className="w-3 h-3 rounded-full bg-cyan-400/40" />
              <div className="w-3 h-3 rounded-full bg-indigo-400/40" />
            </div>
          </div>

          {/* Content area */}
          <div className="p-6 space-y-6">
            {content ? (
              // Display generated content
              <>
                <div className="space-y-3">
                  <label className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                    Generated Output:
                  </label>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="min-h-24 bg-slate-950/40 border border-cyan-400/30 rounded-lg p-4 font-mono text-sm text-cyan-300 leading-relaxed overflow-y-auto max-h-40"
                  >
                    {displayedContent}
                    {isLoading && <span className="animate-pulse">▌</span>}
                  </motion.div>
                </div>

                {/* Character counter */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                      Character Count:
                    </label>
                    <span className={`text-xs font-mono ${charCount > 280 ? "text-red-400" : charCount > 200 ? "text-amber-400" : "text-cyan-400"}`}>
                      {charCount} / 280
                    </span>
                  </div>
                  <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(charPercentage, 100)}%` }}
                      transition={{ duration: 0.3 }}
                      className={`h-full ${charColor}`}
                    />
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 pt-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onExit}
                    className="flex-1 px-4 py-2 bg-indigo-500/20 border border-indigo-400/50 rounded-lg text-sm font-medium text-indigo-300 hover:bg-indigo-500/30 transition-all"
                  >
                    Generate Another
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setContent("")}
                    className="flex-1 px-4 py-2 bg-cyan-500/20 border border-cyan-400/50 rounded-lg text-sm font-medium text-cyan-300 hover:bg-cyan-500/30 transition-all"
                  >
                    Use This Post
                  </motion.button>
                </div>
              </>
            ) : (
              // Prompt input
              <form onSubmit={onGenerate} className="space-y-4">
                <div className="space-y-3">
                  <label className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                    Enter Prompt:
                  </label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the post you want to create..."
                    className="w-full h-32 bg-slate-950/40 border border-cyan-400/30 rounded-lg p-4 font-mono text-sm text-cyan-300 placeholder-gray-600 focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading || !prompt.trim()}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-linear-to-r from-indigo-500 to-cyan-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-indigo-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                  {isLoading ? (
                    <>
                      <Loader className="w-4 h-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Generate with AI
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
