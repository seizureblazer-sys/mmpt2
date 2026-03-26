import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patrolId, latitude, longitude, altitude, accuracy, timestamp, sessionId } = body;

    if (!patrolId || latitude == null || longitude == null) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const patrol = await db.patrol.update({
      where: { id: patrolId },
      data: {
        currentLatitude: latitude,
        currentLongitude: longitude,
        lastLocationAt: new Date(timestamp || Date.now())
      }
    });

    await db.locationHistory.create({
      data: {
        patrolId,
        sessionId: sessionId || null,
        latitude,
        longitude,
        altitude: altitude ?? null,
        accuracy: accuracy ?? null,
        timestamp: new Date(timestamp || Date.now())
      }
    });

    return NextResponse.json({
      success: true,
      patrol: {
        id: patrol.id,
        latitude: patrol.currentLatitude,
        longitude: patrol.currentLongitude,
        lastLocationAt: patrol.lastLocationAt
      }
    });
  } catch (error) {
    console.error('Location update error:', error);
    return NextResponse.json(
      { error: 'Location update failed' },
      { status: 500 }
    );
  }
}
