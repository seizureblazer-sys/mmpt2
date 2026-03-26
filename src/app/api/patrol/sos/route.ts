import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patrolId, latitude, longitude, message } = body;

    if (!patrolId || latitude == null || longitude == null) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const patrol = await db.patrol.findUnique({
      where: { id: patrolId },
      include: { camp: true }
    });

    if (!patrol) {
      return NextResponse.json({ error: 'Patrol not found' }, { status: 404 });
    }

    const allPatrols = await db.patrol.findMany({
      where: {
        id: { not: patrolId },
        hqId: patrol.hqId,
        status: 'patrolling',
        currentLatitude: { not: null },
        currentLongitude: { not: null }
      }
    });

    const patrolsWithDistance = allPatrols
      .map((p) => {
        if (p.currentLatitude != null && p.currentLongitude != null) {
          const distance = calculateDistance(latitude, longitude, p.currentLatitude, p.currentLongitude);
          return { patrol: p, distance };
        }
        return null;
      })
      .filter((value): value is { patrol: typeof allPatrols[number]; distance: number } => value !== null)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 3);

    const nearbyPatrolIds = patrolsWithDistance.map((p) => p.patrol.id);

    const sosAlert = await db.sOSAlert.create({
      data: {
        patrolId,
        campId: patrol.campId,
        hqId: patrol.hqId,
        latitude,
        longitude,
        message: message || 'SOS - Emergency',
        status: 'active',
        alertedNearby: JSON.stringify(nearbyPatrolIds)
      }
    });

    await db.patrol.update({
      where: { id: patrolId },
      data: { status: 'sos' }
    });

    return NextResponse.json({
      success: true,
      sosAlert: {
        id: sosAlert.id,
        patrolId: sosAlert.patrolId,
        latitude: sosAlert.latitude,
        longitude: sosAlert.longitude,
        message: sosAlert.message,
        status: sosAlert.status,
        createdAt: sosAlert.createdAt
      },
      nearbyPatrols: nearbyPatrolIds
    });
  } catch (error) {
    console.error('SOS creation error:', error);
    return NextResponse.json({ error: 'SOS alert creation failed' }, { status: 500 });
  }
}

function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export async function GET() {
  try {
    const activeAlerts = await db.sOSAlert.findMany({
      where: { status: { in: ['active', 'responding'] } },
      include: {
        patrol: true,
        camp: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ success: true, alerts: activeAlerts });
  } catch (error) {
    console.error('SOS retrieval error:', error);
    return NextResponse.json({ error: 'Failed to retrieve SOS alerts' }, { status: 500 });
  }
}
