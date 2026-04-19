import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { meetingTitle, meetingType, attendees, duration, goal, topics, decisions, followUps } = body;

    const prompt = `You are a professional meeting facilitator assistant. Create a structured meeting agenda with discussion points.

**Meeting Details:**
- Title: ${meetingTitle || 'Untitled Meeting'}
- Type: ${meetingType || 'general'}
- Attendees: ${attendees || 'Not specified'}
- Duration: ${duration || '30'} minutes
- Goal/Objective: ${goal || 'Not specified'}
- Topics to cover: ${topics || 'None specified'}
- Decisions needed: ${decisions || 'None specified'}
- Previous follow-ups: ${followUps || 'None specified'}

Create a detailed, time-allocated agenda with:

## 📋 Meeting Overview
- Title, type, date/time placeholder, attendees

## 🎯 Objectives
- Primary and secondary goals

## 📝 Agenda Items
- Numbered items with time allocations (total = ${duration || 30} minutes)
- Each item with purpose and expected outcome

## 💬 Discussion Points
- Key questions and talking points per agenda item

## ✅ Decisions to Make
- Clearly framed decisions with context

## 📌 Action Items & Follow-ups
- Owners and deadlines for each action

## 🔜 Next Steps
- What happens after the meeting

Format as clean markdown. Be specific and actionable. Use emoji headers.`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `API error ${response.status}`);
    }

    const data = await response.json();
    const result = data.choices?.[0]?.message?.content || 'No result generated.';

    return NextResponse.json({ result });
  } catch (error: unknown) {
    console.error('Generate error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}