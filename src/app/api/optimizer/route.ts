import { NextResponse } from 'next/server';
import { runOptimization } from '@/services/optimizer';

export async function POST(request: Request) {
  try {
    const config = await request.json();
    
    if (!config) {
      return NextResponse.json({ message: 'Missing optimizer configuration' }, { status: 400 });
    }

    const result = await runOptimization(config);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Optimizer API Error:', error);
    return NextResponse.json({ message: 'An error occurred during optimization' }, { status: 500 });
  }
}
