"use client";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { type Dispatch, type SetStateAction } from "react";

interface SchedulingSectionProps {
  date: string;
  setDate: Dispatch<SetStateAction<string>>;
  content: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  isLoading: boolean;
}

export default function SchedulingSection({
  date,
  setDate,
  content,
  onSubmit,
  isLoading,
}: SchedulingSectionProps) {
  const getNowForDatetimeLocal = () => {
    const now = new Date();
    return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 16);
  };

  const scheduledDate = date ? new Date(date) : null;
  const isScheduled = scheduledDate && scheduledDate > new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full max-w-2xl mx-auto px-4 py-8"
    >
      <div className="relative">
        {/* Glow background */}
        <motion.div
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -inset-4 bg-linear-to-r from-cyan-600/20 via-indigo-600/20 to-cyan-600/20 blur-2xl rounded-2xl"
        />

        {/* Main container */}
        <div className="relative bg-slate-900/60 border border-white/10 rounded-2xl backdrop-blur-xl p-6 space-y-6">
          {/* Header */}
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Calendar className="w-5 h-5 text-cyan-400" />
            </motion.div>
            <div>
              <h3 className="text-sm font-mono text-cyan-300 uppercase tracking-widest">
                Schedule Transmission
              </h3>
              <p className="text-xs text-gray-500 mt-1">Choose when to publish</p>
            </div>
          </div>

          {/* DateTime Input */}
          <div className="space-y-3">
            <label className="text-xs font-mono text-gray-400 uppercase tracking-widest block">
              Scheduled Time (Optional):
            </label>
            <div className="relative">
              <input
                type="datetime-local"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={getNowForDatetimeLocal()}
                className="w-full px-4 py-3 bg-slate-950/40 border border-cyan-400/30 rounded-lg font-mono text-sm text-cyan-300 placeholder-gray-600 focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 appearance-none"
              />
              <Clock className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600 pointer-events-none" />
            </div>
          </div>

          {/* Status indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg border ${
              isScheduled
                ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-300"
                : date
                  ? "bg-amber-500/10 border-amber-400/30 text-amber-300"
                  : "bg-indigo-500/10 border-indigo-400/30 text-indigo-300"
            }`}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={`w-2 h-2 rounded-full ${
                isScheduled
                  ? "bg-emerald-400"
                  : date
                    ? "bg-amber-400"
                    : "bg-indigo-400"
              }`}
            />
            <span className="text-xs font-medium">
              {isScheduled
                ? `Publishing at ${new Date(date).toLocaleString()}`
                : date
                  ? "Invalid time (must be in future)"
                  : "Publish immediately when submitted"}
            </span>
          </motion.div>

          {/* Submit button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => onSubmit(e as any)}
            disabled={isLoading || !content}
            className="w-full px-6 py-3 bg-linear-to-r from-cyan-500 to-indigo-500 rounded-lg font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isLoading ? "Processing..." : "Schedule Post"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
