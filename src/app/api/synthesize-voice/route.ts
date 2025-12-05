import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { text, is_possessed } = body;
    
    // Call ElevenLabs API directly
    const voiceId = is_possessed 
      ? "Kdml8PEmIIjBLQIzfejO"  // Creepy voice
      : "xYWUvKNK6zWCgsdAK7Wi";  // Mystical voice
    
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
      {
        method: 'POST',
        headers: {
          'Accept': 'audio/mpeg',
          'Content-Type': 'application/json',
          'xi-api-key': 'sk_43787779a4a6ec053db85bd89dab40a4857295813c1f8a50',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_monolingual_v1',
          voice_settings: {
            stability: is_possessed ? 0.3 : 0.7,
            similarity_boost: is_possessed ? 0.3 : 0.8,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error('ElevenLabs API failed');
    }

    const audioBuffer = await response.arrayBuffer();
    
    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': 'audio/mpeg',
      },
    });
    
  } catch (error) {
    console.error('Error synthesizing voice:', error);
    
    // Return empty audio on error
    return new NextResponse(new ArrayBuffer(0), {
      status: 500,
      headers: {
        'Content-Type': 'audio/mpeg',
      },
    });
  }
}
