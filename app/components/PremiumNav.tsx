"use client";
import { motion } from "framer-motion";
import { Zap, Wifi } from "lucide-react";

interface PremiumNavProps {
  mode: "draft" | "queue";
  onModeChange: (mode: "draft" | "queue") => void;
  isConnected?: boolean;
}

export default function PremiumNav({
  mode,
  onModeChange,
  isConnected = true,
}: PremiumNavProps) {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full z-50 border-b border-white/10 backdrop-blur-xl bg-slate-950/40"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-3 group cursor-pointer"
          whileHover={{ scale: 1.05 }}
        >
          <div className="relative">
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-indigo-500/30 blur-xl rounded-full"
            />
            <Zap className="w-6 h-6 text-indigo-400 relative z-10" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-widest text-white">
              ✨ AETHER_POST
            </span>
            <span className="text-xs text-cyan-400/60 font-light tracking-wide">
              NEURAL SCHEDULER
            </span>
          </div>
        </motion.div>

        {/* Center - Mode Toggle */}
        <div className="flex items-center gap-4">
          <motion.div
            className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full p-1"
            whileHover={{ bg: "rgba(255,255,255,0.08)" }}
          >
            {["draft", "queue"].map((m) => (
              <motion.button
                key={m}
                onClick={() => onModeChange(m as "draft" | "queue")}
                className={`px-4 py-2 rounded-full font-medium text-sm transition-all tracking-wide ${
                  mode === m
                    ? "bg-indigo-500/40 text-indigo-200 border border-indigo-400/50"
                    : "text-gray-400 hover:text-white"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                {m === "draft" ? "Draft Machine" : "Chronos Queue"}
              </motion.button>
            ))}
          </motion.div>
        </div>

        {/* Right - Connection Status */}
        <motion.div
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
          whileHover={{ bg: "rgba(255,255,255,0.08)" }}
        >
          <motion.div
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`w-2 h-2 rounded-full ${
              isConnected ? "bg-emerald-400" : "bg-red-400"
            }`}
          />
          <span className="text-xs font-medium tracking-wide text-gray-300">
            {isConnected ? "API CONNECTED" : "DISCONNECTED"}
          </span>
          <Wifi className="w-3 h-3 text-gray-400" />
        </motion.div>
      </div>
    </motion.nav>
  );
}
