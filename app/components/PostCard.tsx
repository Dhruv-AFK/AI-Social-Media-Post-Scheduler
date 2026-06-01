"use client";
import { motion } from "framer-motion";
import { Twitter, Clock, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import type { Post } from "../types";

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const scheduled = new Date(post.scheduledFor);
      const diff = scheduled.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft("Live Now");
        setProgress(100);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      if (days > 0) {
        setTimeLeft(`${days}d ${hours}h`);
      } else if (hours > 0) {
        setTimeLeft(`${hours}h ${minutes}m`);
      } else {
        setTimeLeft(`${minutes}m ${seconds}s`);
      }

      // Progress toward publish time
      const scheduledTime = new Date("2024-01-01").getTime() + diff;
      const totalTime = 7 * 24 * 60 * 60 * 1000; // Assume max 7 days
      setProgress(Math.max(0, Math.min(100, (1 - diff / totalTime) * 100)));
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [post.scheduledFor]);

  const isLive = post.status === "published" || post.status === "live";
  const isPending = post.status === "scheduled";

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02, translateY: -2 }}
      transition={{ duration: 0.3 }}
      className="group relative"
    >
      {/* Gradient border effect on hover */}
      <motion.div
        className="absolute -inset-0.5 bg-linear-to-r from-cyan-500/20 via-indigo-500/20 to-cyan-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"
      />

      {/* Main card */}
      <div className="relative bg-linear-to-br from-slate-900/60 to-slate-950/60 border border-white/10 group-hover:border-cyan-400/30 rounded-xl p-5 backdrop-blur-xl transition-all overflow-hidden">
        {/* Top accent line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-cyan-400 to-transparent origin-left"
        />

        <div className="space-y-4">
          {/* Header with platform badge */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3 flex-1">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="shrink-0"
              >
                <div className="p-2 bg-cyan-500/10 border border-cyan-400/30 rounded-lg">
                  <Twitter className="w-5 h-5 text-cyan-400" />
                </div>
              </motion.div>
              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-semibold text-white truncate">
                  {post.content.slice(0, 50)}...
                </h4>
                <p className="text-xs text-gray-500 mt-1">
                  {new Date(post.scheduledFor).toLocaleString()}
                </p>
              </div>
            </div>

            {/* Status badge */}
            <motion.div
              className={`px-3 py-1 rounded-full text-xs font-mono font-semibold whitespace-nowrap ml-2 ${
                isLive
                  ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
                  : isPending
                    ? "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                    : "bg-indigo-500/20 text-indigo-300 border border-indigo-400/30"
              }`}
              whileHover={{ scale: 1.05 }}
            >
              {isLive ? "PUBLISHED" : isPending ? "SCHEDULED" : "DRAFT"}
            </motion.div>
          </div>

          {/* Post preview */}
          <div className="bg-slate-950/40 border border-white/5 rounded-lg p-3 max-h-24 overflow-hidden">
            <p className="text-xs text-gray-300 leading-relaxed line-clamp-4">
              {post.content}
            </p>
          </div>

          {/* Progress bar and countdown */}
          <div className="space-y-2">
            {!isLive && (
              <>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-cyan-400" />
                    <span className="text-xs font-mono text-cyan-300">Time to launch:</span>
                  </div>
                  <motion.span
                    key={timeLeft}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="text-xs font-bold text-cyan-400 font-mono"
                  >
                    {timeLeft}
                  </motion.span>
                </div>

                {/* Progress bar */}
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-linear-to-r from-cyan-500 to-indigo-500"
                  />
                </div>
              </>
            )}

            {isLive && (
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex items-center gap-2 text-xs font-mono text-emerald-300"
              >
                <CheckCircle className="w-3 h-3" />
                Live on Twitter
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
