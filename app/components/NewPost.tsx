"use client";
import { useState, type FormEvent } from "react";
import type { AIFormProps, FormProps } from "../types";

export default function NewPost() {
	const [useAI, setUseAI] = useState<boolean>(false);
	const [prompt, setPrompt] = useState<string>("");
	const [content, setContent] = useState<string>("");
	const [disableBtn, setDisableBtn] = useState<boolean>(false);
	const [date, setDate] = useState<string>("");

	const handleGeneratePost = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setDisableBtn(true);
		try {
			const result = await fetch("/api/generate", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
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
			console.error("Error generating post:", errorMsg, error);
			alert("Error: " + errorMsg);
		} finally {
			setDisableBtn(false);
		}
	};

	const handlePostSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setDisableBtn(true);
		try {
			const now = new Date();
			const selected = date ? new Date(date) : null;
			const publishAt = !selected || selected <= now ? null : date;

			const result = await fetch("/api/post", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ content, publishAt }),
			});

			const { message, success } = await result.json();
			if (success) {
				setContent("");
				setDate("");
				alert("Success: " + message);
			} else {
				console.error("Post scheduling failed:", { status: result.status, message });
				alert("Error: " + message);
			}
		} catch (error) {
			const errorMsg = error instanceof Error ? error.message : "Unknown error";
			console.error("Error submitting post:", errorMsg, error);
			alert("Error: " + errorMsg);
		} finally {
			setDisableBtn(false);
		}
	};

	return (
		<div className='w-full p-4  h-[90vh] flex flex-col items-center justify-center border-t'>
			<h3 className='text-xl font-bold'>New Post</h3>

			{useAI ? (
				<AIPromptForm
					handleGeneratePost={handleGeneratePost}
					useAI={useAI}
					setUseAI={setUseAI}
					prompt={prompt}
					setPrompt={setPrompt}
					disableBtn={disableBtn}
				/>
			) : (
				<PostForm
					handlePostSubmit={handlePostSubmit}
					content={content}
					setContent={setContent}
					date={date}
					setDate={setDate}
					disableBtn={disableBtn}
					setUseAI={setUseAI}
					useAI={useAI}
				/>
			)}
		</div>
	);
}

const AIPromptForm = ({
	handleGeneratePost,
	useAI,
	setUseAI,
	prompt,
	setPrompt,
	disableBtn,
}: AIFormProps) => {
	return (
		<form
			onSubmit={handleGeneratePost}
			className='flex flex-col gap-2 md:w-1/2 w-full'
		>
			<p
				className='text-red-600 text-sm cursor-pointer hover:underline'
				onClick={() => setUseAI(!useAI)}
			>
				Exit AI{" "}
			</p>
			<textarea
				rows={3}
				required
				name='prompt'
				id='prompt'
				value={prompt}
				onChange={(e) => setPrompt(e.target.value)}
				className='w-full h-24 p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm'
				placeholder='Enter prompt...'
			/>
			<button
				type='submit'
				disabled={disableBtn}
				className='px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-900 transition cursor-pointer w-50 mx-auto'
			>
				{disableBtn ? "Generating..." : "Generate Post with AI"}
			</button>
		</form>
	);
};

const PostForm = ({
	handlePostSubmit,
	content,
	setContent,
	date,
	setDate,
	disableBtn,
	setUseAI,
	useAI,
}: FormProps) => {
	const getNowForDatetimeLocal = () => {
		const now = new Date();
		return new Date(now.getTime() - now.getTimezoneOffset() * 60000)
			.toISOString()
			.slice(0, 16);
	};

	return (
		<form
			className='flex flex-col gap-2 md:w-1/2 w-full'
			onSubmit={handlePostSubmit}
		>
			<p
				className='text-red-600 text-sm cursor-pointer hover:underline'
				onClick={() => setUseAI(!useAI)}
			>
				Generate posts with AI{" "}
			</p>
			<textarea
				id='content'
				name='content'
				value={content}
				onChange={(e) => setContent(e.target.value)}
				rows={4}
				className='w-full h-32 p-2 border border-gray-300 rounded resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm'
				placeholder="What's happening?"
				required
				maxLength={280}
			/>
			<input
				type='datetime-local'
				min={getNowForDatetimeLocal()}
				className='w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm'
				value={date}
				onChange={(e) => setDate(e.target.value)}
			/>
			<button
				disabled={disableBtn}
				type='submit'
				className='px-4 py-3 bg-blue-700 text-white rounded hover:bg-blue-900 transition cursor-pointer w-full mx-auto'
			>
				{disableBtn ? "Posting..." : "Create post"}
			</button>
		</form>
	);
};