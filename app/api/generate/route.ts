import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function POST(req: NextRequest) {
	const { prompt } = await req.json();

	try {
		const response = await ai.models.generateContent({
			model: "gemini-3-flash-preview",
			contents: `
	You are a social media post generator, very efficient in generating engaging posts for Twitter (X). Given a topic, generate a creative and engaging post that captures attention and encourages interaction. This posts will always be within the character limit of X (Twitter) which is 280 characters, which includes any hashtags or mentions, spaces, punctuation, and emojis.
	
	The user will provide a topic or theme, and you will generate a post based on that input.
	Here is the instruction from the user:
	"${prompt}"`,
		});
		if (!response.text) {
			return NextResponse.json(
				{
					message: "Encountered an error generating the post.",
					success: false,
				},
				{ status: 400 },
			);
		}

		return NextResponse.json(
			{ message: response.text, success: true },
			{ status: 200 },
		);
	} catch (error) {
		console.error("Error generating post:", error);
		return NextResponse.json(
			{ message: "Error generating post.", success: false },
			{ status: 500 },
		);
	}
}