import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { image } = body;
    
    // Call Modal vision analysis endpoint
    const modalUrl = process.env.MODAL_ANALYZE_FRAME_URL || 
                     'https://itsarnavsalkade--possessed-oracle-analyze-camera-frame.modal.run';
    
    const response = await fetch(modalUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image }),
    });

    if (!response.ok) {
      throw new Error('Modal vision analysis failed');
    }

    const data = await response.json();
    return NextResponse.json(data);
    
  } catch (error) {
    console.error('Error analyzing frame:', error);
    
    return NextResponse.json({
      action: 'unknown',
      detected: false
    });
  }
}
