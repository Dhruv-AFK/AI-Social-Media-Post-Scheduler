import { NextRequest, NextResponse } from "next/server";
import utc from "dayjs/plugin/utc";
import dayjs from "dayjs";

dayjs.extend(utc);

export async function POST(req: NextRequest) {
	const { content, publishAt } = await req.json();

	if (!content || typeof content !== "string") {
		return NextResponse.json(
			{ message: "Content is required.", success: false },
			{ status: 400 },
		);
	}

	const apiKey = process.env.LATE_API_KEY;
	const accountId = process.env.ACCOUNT_ID;

	if (!apiKey || !accountId) {
		console.error("Missing API credentials", { apiKey, accountId });
		return NextResponse.json(
			{ message: "Server configuration error. Missing API credentials.", success: false },
			{ status: 500 },
		);
	}

	const publishAtUTC = publishAt
		? dayjs(publishAt).utc().toISOString()
		: null;

	try {
		const body: Record<string, unknown> = {
			content,
			platforms: [
				{
					platform: "twitter",
					accountId,
				},
			],
			publishNow: !publishAt,
		};

		if (publishAtUTC) {
			body.scheduledFor = publishAtUTC;
		}

		const response = await fetch("https://getlate.dev/api/v1/posts", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${apiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify(body),
		});

		const data = await response.json();

		if (!response.ok) {
			const errorMessage = data?.message || "Failed to schedule post.";
			console.error("Late API error", response.status, errorMessage, data);
			return NextResponse.json(
				{ message: errorMessage, success: false },
				{ status: response.status },
			);
		}

		if (data?.post?._id) {
			return NextResponse.json({ message: data.message || "Post scheduled.", success: true }, { status: 201 });
		}

		return NextResponse.json(
			{ message: data?.message || "Error occurred while scheduling the post.", success: false },
			{ status: 500 },
		);
	} catch (error) {
		const errorMsg = error instanceof Error ? error.message : String(error);
		console.error("Error scheduling post:", errorMsg, error);
		return NextResponse.json(
			{ message: `Error scheduling post: ${errorMsg}`, success: false },
			{ status: 500 },
		);
	}
}

export async function GET() {
	try {
		const response = await fetch(
			"https://getlate.dev/api/v1/posts?platform=twitter",
			{
				method: "GET",
				headers: {
					Authorization: `Bearer ${process.env.LATE_API_KEY}`,
					"Content-Type": "application/json",
				},
			},
		);

		const { posts } = await response.json();

		return NextResponse.json({ posts }, { status: 200 });
	} catch (error) {
		console.error("Error fetching posts:", error);
		return NextResponse.json(
			{ message: "Error fetching posts.", success: false },
			{ status: 500 },
		);
	}
}