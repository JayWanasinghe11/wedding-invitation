// app/api/rsvp/route.ts
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwXABLsIFNVGZKxqmuYVy4NCY4Uqh19oDWrOahG0-BNdQ-ofp6_QIaKPh9pFPfIeAF-/exec';

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const result = await response.json();
    return NextResponse.json(result);
    
  } catch (error) {
    return NextResponse.json({ status: 'error', message: 'Failed to submit RSVP' }, { status: 500 });
  }
}