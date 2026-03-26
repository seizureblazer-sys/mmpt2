import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireHQ } from '@/lib/auth';

export async function GET() {
  const auth = await requireHQ();
  if (auth.error) return auth.error;

  try {
    const alerts = await db.sOSAlert.findMany({
      where: { hqId: auth.session!.hqId },
      include: {
        patrol: true,
        camp: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({
      success: true,
      alerts: alerts.map(alert => ({
        id: alert.id,
        patrolId: alert.patrolId,
        patrolName: alert.patrol.name,
        campId: alert.campId,
        campName: alert.camp?.name,
        latitude: alert.latitude,
        longitude: alert.longitude,
        message: alert.message,
        status: alert.status,
        alertedNearby: alert.alertedNearby ? JSON.parse(alert.alertedNearby) : [],
        createdAt: alert.createdAt,
        updatedAt: alert.updatedAt
      }))
    });
  } catch (error) {
    console.error('SOS alerts retrieval error:', error);
    return NextResponse.json({ error: 'Failed to retrieve SOS alerts' }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const auth = await requireHQ();
  if (auth.error) return auth.error;

  try {
    const body = await request.json();
    const { sosId, status } = body;

    if (!sosId || !status) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const alert = await db.sOSAlert.findUnique({ where: { id: sosId } });
    if (!alert || alert.hqId !== auth.session!.hqId) {
      return NextResponse.json({ error: 'SOS alert not found' }, { status: 404 });
    }

    const updatedAlert = await db.sOSAlert.update({
      where: { id: sosId },
      data: { status }
    });

    return NextResponse.json({ success: true, alert: updatedAlert });
  } catch (error) {
    console.error('SOS update error:', error);
    return NextResponse.json({ error: 'Failed to update SOS alert' }, { status: 500 });
  }
}
