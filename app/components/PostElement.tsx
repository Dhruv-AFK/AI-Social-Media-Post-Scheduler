import type { Post } from "../types";

type PostElementProps = {
	post: Post;
};

const formatReadableTime = (isoString: string) => {
	const date = new Date(isoString);
	return date.toLocaleString(undefined, {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: true,
	});
};

export default function PostElement({ post }: PostElementProps) {
	return (
		<div className='p-4 border flex items-center justify-between  space-x-4 rounded mb-2 hover:bg-gray-100 cursor-pointer'>
			<div>
				<p className='font-semibold text-sm'>{post.content.slice(0, 100)}</p>
				<p className='text-blue-400 text-xs'>
					Scheduled for: {formatReadableTime(post.scheduledFor)}
				</p>
			</div>

				<p className='text-sm text-red-500'>{post.status}</p>
		</div>
	);
}