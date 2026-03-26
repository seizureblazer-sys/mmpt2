import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireHQ } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const auth = await requireHQ();
  if (auth.error) return auth.error;

  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const unit = searchParams.get('unit');
    const camp = searchParams.get('camp');
    const date = searchParams.get('date');

    const where: any = { hqId: auth.session!.hqId };
    if (status) where.status = status;
    if (unit) where.unit = unit;
    if (camp) where.camp = { name: camp };

    const patrols = await db.patrol.findMany({
      where,
      include: {
        camp: true,
        sessions: date ? {
          where: { date },
          include: { locations: { orderBy: { timestamp: 'desc' } } }
        } : false,
        _count: { select: { sessions: true, sosAlerts: true } }
      },
      orderBy: { updatedAt: 'desc' }
    });

    return NextResponse.json({
      success: true,
      patrols: patrols.map(p => ({
        id: p.id,
        name: p.name,
        unit: p.unit,
        camp: p.camp?.name,
        strength: p.strength,
        status: p.status,
        currentLatitude: p.currentLatitude,
        currentLongitude: p.currentLongitude,
        lastLocationAt: p.lastLocationAt,
        sessionCount: p._count.sessions,
        sosCount: p._count.sosAlerts,
        sessions: p.sessions
      }))
    });
  } catch (error) {
    console.error('Patrols retrieval error:', error);
    return NextResponse.json({ error: 'Failed to retrieve patrols' }, { status: 500 });
  }
}
