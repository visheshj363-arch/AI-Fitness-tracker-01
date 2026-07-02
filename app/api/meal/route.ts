import { NextResponse } from 'next/server';
import { generateFromGemini } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prompt = `Create a simple one-day meal plan for a user whose goal is ${body.goal}. Include a short title, summary, and meals as a string array. Keep it practical and balanced.`;
    const text = await generateFromGemini(prompt);

    const match = text.match(/\{[\s\S]*\}/);
    const parsed = match ? JSON.parse(match[0]) : { title: 'Balanced meal plan', summary: text, meals: [text] };

    return NextResponse.json(parsed);
  } catch (error: any) {
    return NextResponse.json({ error: error.message ?? 'Unable to generate meal plan.' }, { status: 500 });
  }
}
