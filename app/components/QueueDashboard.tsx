"use client";
import { motion } from "framer-motion";
import { Loader, Zap } from "lucide-react";
import PostCard from "./PostCard";
import type { Post } from "../types";

interface QueueDashboardProps {
  posts: Post[];
  isLoading: boolean;
}

export default function QueueDashboard({ posts, isLoading }: QueueDashboardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="w-full max-w-4xl mx-auto px-4 py-12"
    >
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Zap className="w-6 h-6 text-indigo-400" />
            </motion.div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">Chronos Queue</h2>
              <p className="text-sm text-gray-400 mt-1">
                {posts.length} post{posts.length !== 1 ? "s" : ""} scheduled
              </p>
            </div>
          </div>
        </div>

        {/* Posts container with timeline effect */}
        {isLoading ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-center h-40 gap-3 text-gray-400"
          >
            <Loader className="w-5 h-5 animate-spin" />
            <span className="text-sm font-mono">Loading scheduled posts...</span>
          </motion.div>
        ) : posts.length > 0 ? (
          <div className="relative space-y-4">
            {/* Timeline line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute left-4 top-0 bottom-0 w-0.5 bg-linear-to-b from-indigo-500 via-cyan-500 to-indigo-500 origin-top"
            />

            {/* Posts */}
            <div className="space-y-4 pl-12">
              {posts.map((post, index) => (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2,
                    }}
                    className="absolute -left-12 top-5 w-6 h-6 bg-linear-to-br from-cyan-400 to-indigo-500 rounded-full border-2 border-slate-950 shadow-lg shadow-cyan-500/50"
                  />

                  <PostCard post={post} />
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center h-40 bg-slate-900/40 border border-dashed border-white/10 rounded-xl"
          >
            <Zap className="w-10 h-10 text-gray-600 mb-3" />
            <p className="text-gray-400 text-sm font-mono">No scheduled posts yet</p>
            <p className="text-gray-600 text-xs mt-2">Create your first post to get started</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
