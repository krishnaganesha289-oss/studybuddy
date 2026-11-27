import { NextRequest, NextResponse } from "next/server";
import { generateAIContent } from "@/lib/gemini";
import { getUserId } from "@/lib/auth-server";

export async function POST(req: NextRequest) {
  try {
    const userId = await getUserId();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { notes } = await req.json();
    if (!notes?.trim()) {
      return NextResponse.json({ error: "Notes are required" }, { status: 400 });
    }

    const prompt = `Summarize the following study notes clearly and concisely.
Use bullet points for key concepts. Keep it under 200 words. Be student-friendly.

Notes:
${notes}`;

    const summary = await generateAIContent(prompt);
    return NextResponse.json({ summary });
  } catch (error: any) {
    console.error("Summary generation error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to generate summary. Try again." },
      { status: 500 }
    );
  }
}
