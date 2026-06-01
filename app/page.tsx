"use client";

import { useState, useEffect, type FormEvent } from "react";
import PremiumNav from "./components/PremiumNav";
import AIGenerationDock from "./components/AIGenerationDock";
import SchedulingSection from "./components/SchedulingSection";
import QueueDashboard from "./components/QueueDashboard";
import type { Post } from "./types";

export default function Page() {
	// Mode state
	const [mode, setMode] = useState<"draft" | "queue">("draft");

	// Form states
	const [useAI, setUseAI] = useState(false);
	const [prompt, setPrompt] = useState("");
	const [content, setContent] = useState("");
	const [date, setDate] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	// Queue states
	const [posts, setPosts] = useState<Post[]>([]);
	const [queueLoading, setQueueLoading] = useState(true);

	// Fetch posts when switching to queue mode
	useEffect(() => {
		if (mode === "queue") {
			fetchPosts();
		}
	}, [mode]);

	// Auto-fetch posts every 30 seconds in queue mode
	useEffect(() => {
		if (mode !== "queue") return;

		const interval = setInterval(fetchPosts, 30000);
		return () => clearInterval(interval);
	}, [mode]);

	const fetchPosts = async () => {
		try {
			setQueueLoading(true);
			const response = await fetch("/api/post", { method: "GET" });
			const data = await response.json();
			if (data.posts) {
				setPosts(data.posts);
			}
		} catch (error) {
			console.error("Error fetching posts:", error);
		} finally {
			setQueueLoading(false);
		}
	};

	const handleGeneratePost = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setIsLoading(true);
		try {
			const result = await fetch("/api/generate", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ prompt }),
			});

			const data = await result.json();
			if (data.success) {
				setUseAI(false);
				setContent(data.message);
				setPrompt("");
			} else {
				alert("Error: " + (data.message || "Failed to generate post"));
			}
		} catch (error) {
			const errorMsg = error instanceof Error ? error.message : "Unknown error";
			console.error("Error generating post:", errorMsg);
			alert("Error: " + errorMsg);
		} finally {
			setIsLoading(false);
		}
	};

	const handlePostSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setIsLoading(true);
		try {
			const now = new Date();
			const selected = date ? new Date(date) : null;
			const publishAt = !selected || selected <= now ? null : date;

			const result = await fetch("/api/post", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ content, publishAt }),
			});

			const { message, success } = await result.json();
			if (success) {
				setContent("");
				setDate("");
				setPrompt("");
				setUseAI(false);
				alert("Success: " + message);
				setMode("queue");
				setTimeout(() => fetchPosts(), 500);
			} else {
				console.error("Post scheduling failed:", { status: result.status, message });
				alert("Error: " + message);
			}
		} catch (error) {
			const errorMsg = error instanceof Error ? error.message : "Unknown error";
			console.error("Error submitting post:", errorMsg);
			alert("Error: " + errorMsg);
		} finally {
			setIsLoading(false);
		}
	};

	const handlePostSubmitWrapper = async (e: React.FormEvent<HTMLFormElement>) => {
		await handlePostSubmit(e);
	};

	return (
		<div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
			{/* Background gradient glow */}
			<div className="fixed inset-0 bg-linear-to-br from-indigo-950/20 via-slate-950 to-cyan-950/20 pointer-events-none" />

			{/* Animated background elements */}
			<div className="fixed inset-0 overflow-hidden pointer-events-none">
				<div className="absolute top-1/4 -left-1/3 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl animate-pulse" />
				<div className="absolute bottom-1/4 -right-1/3 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl animate-pulse" />
			</div>

			{/* Main content */}
			<div className="relative z-10">
				{/* Navigation */}
				<PremiumNav
					mode={mode}
					onModeChange={setMode}
					isConnected={true}
				/>

				{/* Page content */}
				<main className="pt-20 pb-20">
					{mode === "draft" ? (
						// Draft Mode
						<div className="space-y-12">
							{useAI ? (
								<AIGenerationDock
									prompt={prompt}
									setPrompt={setPrompt}
									content={content}
									setContent={setContent}
									onGenerate={handleGeneratePost}
									isLoading={isLoading}
									onExit={() => setUseAI(false)}
								/>
							) : (
								<>
									{/* Manual Post Input */}
									<div className="w-full max-w-2xl mx-auto px-4 py-12">
										<div className="relative">
											{/* Glow background */}
											<div className="absolute -inset-4 bg-linear-to-r from-indigo-600/20 via-cyan-600/20 to-indigo-600/20 blur-2xl rounded-2xl" />

											{/* Form container */}
											<div className="relative bg-slate-900/60 border border-white/10 rounded-2xl backdrop-blur-xl p-6 space-y-4">
												<textarea
													value={content}
													onChange={(e) => setContent(e.target.value)}
													placeholder="Write your post here..."
													maxLength={280}
													className="w-full min-h-32 bg-slate-950/40 border border-cyan-400/30 rounded-lg p-4 font-mono text-sm text-cyan-300 placeholder-gray-600 focus:outline-none focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20 resize-none"
												/>

												{/* Character count */}
												<div className="flex justify-between items-center text-xs">
													<span className="text-gray-400">{content.length} / 280</span>
													<button
														type="button"
														onClick={() => setUseAI(true)}
														className="text-indigo-400 hover:text-indigo-300 underline"
													>
														Or use AI
													</button>
												</div>
											</div>
										</div>
									</div>

									{/* Scheduling section */}
									<form onSubmit={handlePostSubmitWrapper}>
										<SchedulingSection
											date={date}
											setDate={setDate}
											content={content}
											onSubmit={handlePostSubmitWrapper}
											isLoading={isLoading}
										/>
									</form>
								</>
							)}
						</div>
					) : (
						// Queue Mode
						<QueueDashboard posts={posts} isLoading={queueLoading} />
					)}
				</main>
			</div>
		</div>
	);
}
