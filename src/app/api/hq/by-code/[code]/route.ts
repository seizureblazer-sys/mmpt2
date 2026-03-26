import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { createHQSession } from '@/lib/auth';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params;

    const hq = await db.hQ.findUnique({
      where: { code },
      include: {
        subscriptions: {
          include: {
            plan: true
          },
          where: { isActive: true },
          orderBy: {
            createdAt: 'desc'
          },
          take: 1
        }
      }
    });

    if (!hq) {
      return NextResponse.json(
        { success: false, error: 'HQ not found' },
        { status: 404 }
      );
    }

    const response = NextResponse.json({
      success: true,
      hq: {
        ...hq,
        currentSubscription: hq.subscriptions[0] || null
      }
    });

    createHQSession(response, { id: hq.id, code: hq.code });
    return response;
  } catch (error) {
    console.error('Error fetching HQ:', error);
    return NextResponse.json(
      { error: 'Failed to fetch HQ' },
      { status: 500 }
    );
  }
}
