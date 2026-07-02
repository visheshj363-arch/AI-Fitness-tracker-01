import { NextResponse } from 'next/server';
import { generateFromGemini } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prompt = `Create a concise workout plan for a user with age ${body.age}, weight ${body.weight} kg, height ${body.height} cm, goal ${body.goal}, and equipment ${body.equipment}. Return valid JSON with fields title, summary, exercises as an array of strings, and duration.`;
    const text = await generateFromGemini(prompt);

    const match = text.match(/\{[\s\S]*\}/);
    const parsed = match ? JSON.parse(match[0]) : { title: 'Personalized workout', summary: text, exercises: [text], duration: '30 minutes' };

    return NextResponse.json(parsed);
  } catch (error: any) {
    return NextResponse.json({ error: error.message ?? 'Unable to generate workout.' }, { status: 500 });
  }
}
