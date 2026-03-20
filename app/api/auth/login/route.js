import { NextResponse } from 'next/server';
import { mockWorker } from '@/lib/mockData';

export async function POST(request) {
  // Simulate network delay (300-800ms)
  const delay = Math.floor(Math.random() * 500) + 300;
  await new Promise((resolve) => setTimeout(resolve, delay));
  
  return NextResponse.json(mockWorker);
}
