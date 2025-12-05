import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Call Modal function
    const modalUrl = process.env.MODAL_GENERATE_READING_URL || 'https://your-modal-app.modal.run';
    
    const response = await fetch(modalUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error('Modal function failed');
    }

    const data = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Error calling Modal:', error);
    
    // Fallback response with proper 3-stage format
    return NextResponse.json({
      warmup: "Greetings, seeker. The spirits gather to share their wisdom with you. They see the threads of your journey woven through time.",
      recent_past: "They observe your recent struggles and triumphs. The challenges you face are not obstacles, but gateways. The light you've kindled shines brighter than you know.",
      twist: "But wait... the ink darkens. The spirits see a pattern you haven't named yet. What you call a challenge is actually a threshold. The answer you seek is already within you.",
      micro_actions: [
        "Trust your intuition today",
        "Take one small brave step",
        "Honor your journey's wisdom"
      ],
      mood: "ominous",
      handwriting_style: "cursive",
      disclaimer: "For entertainment and creative reflection."
    });
  }
}
