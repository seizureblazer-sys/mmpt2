import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await params;
    const body = await request.json();
    const { planId } = body;

    if (!planId) {
      return NextResponse.json({ error: 'Plan ID is required' }, { status: 400 });
    }

    const plan = await db.subscriptionPlan.findUnique({ where: { id: planId } });
    if (!plan) {
      return NextResponse.json({ error: 'Plan not found' }, { status: 404 });
    }

    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + plan.durationDays);

    await db.subscription.updateMany({
      where: { hqId: id, isActive: true },
      data: { isActive: false }
    });

    const subscription = await db.subscription.create({
      data: {
        hqId: id,
        planId,
        startDate,
        endDate,
        isActive: true,
        warningSent: false
      },
      include: { plan: true }
    });

    return NextResponse.json({ success: true, subscription });
  } catch (error) {
    console.error('Error activating subscription:', error);
    return NextResponse.json({ error: 'Failed to activate subscription' }, { status: 500 });
  }
}
