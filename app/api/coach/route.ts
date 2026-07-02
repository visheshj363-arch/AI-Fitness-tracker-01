import { NextResponse } from 'next/server';
import { generateFromGemini } from '@/lib/gemini';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const prompt = `You are a supportive AI fitness coach. Respond briefly to this message: ${body.message}`;
    const text = await generateFromGemini(prompt);
    return NextResponse.json({ reply: text });
  } catch (error: any) {
    return NextResponse.json({ error: error.message ?? 'Unable to respond.' }, { status: 500 });
  }
}
