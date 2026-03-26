import { NextResponse } from 'next/server';
import { clearHQSession } from '@/lib/auth';

export async function POST() {
  const response = NextResponse.json({ success: true });
  clearHQSession(response);
  return response;
}
