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

    const prompt = `You are a study assistant. Generate exactly 5 multiple-choice quiz questions from the notes below.
Return ONLY a valid JSON array — no extra text, no markdown.

Format:
[
  {
    "question": "What is X?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct": "Option A"
  }
]

Notes:
${notes}`;

    const text = await generateAIContent(prompt);

    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.error("AI response did not contain JSON array:", text);
      throw new Error("Could not parse AI response as JSON");
    }

    const questions = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ questions });
  } catch (error: any) {
    console.error("Quiz generation error:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to generate quiz. Try again." },
      { status: 500 }
    );
  }
}
