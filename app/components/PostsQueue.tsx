"use client";
import { useEffect, useState, useCallback } from "react";
import type { Post } from "../types";
import PostElement from "./PostElement";

export default function PostsQueue() {
	const [posts, setPosts] = useState<Post[]>([]);
	const [loading, setLoading] = useState<boolean>(true);

	const fetchScheduledPosts = useCallback(async () => {
			try {
				const response = await fetch("/api/post", {
					method: "GET",
					headers: {
						"Content-Type": "application/json",
					},
				});
				const data = await response.json();
				setPosts(data.posts);
				setLoading(false);
			} catch (error) {
				console.error("Error fetching scheduled posts:", error);
				setLoading(false);
			}
	}, [])

	useEffect(() => {
		fetchScheduledPosts();
	}, [fetchScheduledPosts]);

	return (
		<div className='p-4'>
			<h2 className='text-xl font-bold'>Scheduled Posts</h2>

			{loading ? (
				<p className='text-sm'>Loading scheduled posts...</p>
			) : (
				<div className='mt-4'>
					{posts.length > 0 ? (
						posts.map((post) => <PostElement key={post._id} post={post} />)
					) : (
						<p>No scheduled posts available.</p>
					)}
				</div>
			)}
		</div>
	);
}