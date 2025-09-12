import { NextResponse } from 'next/server';
import { compile } from '@/services/compiler';

export async function POST(request: Request) {
  try {
    const { code, type } = await request.json();
    
    if (!code || !type) {
      return NextResponse.json({ message: 'Missing code or type' }, { status: 400 });
    }

    const result = await compile(code, type);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Compiler API Error:', error);
    return NextResponse.json({ message: 'An error occurred during compilation' }, { status: 500 });
  }
}
