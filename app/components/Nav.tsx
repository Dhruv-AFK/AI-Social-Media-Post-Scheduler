export default function Nav({
	showPostQueue,
	setShowPostQueue,
}: {
	showPostQueue: boolean;
	setShowPostQueue: React.Dispatch<React.SetStateAction<boolean>>;
}) {
	return (
		<nav className='w-full h-[10vh] py-2 bg-gray-800 flex items-center justify-between px-4'>
			<h2 className='text-white font-bold text-xl'>Post Scheduler</h2>

			<button
				onClick={() => setShowPostQueue(!showPostQueue)}
				className='px-4 py-2 bg-gray-600 text-white rounded hover:bg-white hover:text-blue-950 transition cursor-pointer text-sm'
			>
				{showPostQueue ? "New Post" : "Schedule Queue"}
			</button>
		</nav>
	);
}