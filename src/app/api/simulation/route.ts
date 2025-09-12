import { NextResponse } from 'next/server';
import { runSimulation } from '@/services/simulation';

export async function POST(request: Request) {
  try {
    const { compiledCode } = await request.json();
    
    if (!compiledCode) {
      return NextResponse.json({ message: 'Missing compiled code for simulation' }, { status: 400 });
    }

    const result = await runSimulation(compiledCode);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Simulation API Error:', error);
    return NextResponse.json({ message: 'An error occurred during simulation' }, { status: 500 });
  }
}
