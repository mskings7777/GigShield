import { NextResponse } from 'next/server';


export async function POST(request) {
  // Simulate network delay (300-800ms)
  const delay = Math.floor(Math.random() * 500) + 300;
  await new Promise((resolve) => setTimeout(resolve, delay));
  
  return NextResponse.json({ success: true, policyId: "pol_newly_purchased" });
}
