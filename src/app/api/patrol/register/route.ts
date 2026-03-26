import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { getSessionFromRequest } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { camp, unit, name, strength, hqCode } = body;

    if (!camp || !unit || !name || !strength) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const hqSession = getSessionFromRequest(request, 'hq');
    let hq = hqSession?.hqId
      ? await db.hQ.findUnique({ where: { id: hqSession.hqId } })
      : null;

    if (!hq) {
      if (!hqCode) {
        return NextResponse.json({ error: 'HQ code is required for patrol registration' }, { status: 400 });
      }
      hq = await db.hQ.findUnique({ where: { code: String(hqCode).trim() } });
    }

    if (!hq || !hq.isActive || !hq.isApproved) {
      return NextResponse.json({ error: 'A valid approved HQ is required' }, { status: 400 });
    }

    let campRecord = await db.camp.findFirst({
      where: { name: camp, hqId: hq.id }
    });

    if (!campRecord) {
      campRecord = await db.camp.create({
        data: {
          name: camp,
          unit,
          hqId: hq.id,
          latitude: 0,
          longitude: 0,
          description: `Camp ${camp}`
        }
      });
    }

    let patrol = await db.patrol.findFirst({
      where: { name, unit, hqId: hq.id }
    });

    if (patrol) {
      patrol = await db.patrol.update({
        where: { id: patrol.id },
        data: {
          campId: campRecord.id,
          hqId: hq.id,
          strength,
        }
      });
    } else {
      const uniqueSuffix = name.substring(0, 3).toUpperCase() + unit.substring(0, 3).toUpperCase();
      const patrolCode = `1526-${uniqueSuffix}-${Date.now().toString().slice(-4)}`;

      patrol = await db.patrol.create({
        data: {
          code: patrolCode,
          name,
          campId: campRecord.id,
          hqId: hq.id,
          unit,
          strength,
          status: 'idle'
        }
      });
    }

    return NextResponse.json({
      success: true,
      patrol: {
        id: patrol.id,
        code: patrol.code,
        name: patrol.name,
        camp: campRecord.name,
        unit: patrol.unit,
        strength: patrol.strength,
        status: patrol.status,
        hqId: patrol.hqId,
        hqName: hq.displayName || hq.name,
      }
    });
  } catch (error) {
    console.error('Patrol registration error:', error);
    return NextResponse.json({ error: 'Registration failed' }, { status: 500 });
  }
}
