import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await params;
    const body = await request.json();
    const { name, displayName, logoUrl, isActive, isApproved } = body;

    const hq = await db.hQ.update({
      where: { id },
      data: {
        ...(name !== undefined && { name: name.trim() }),
        ...(displayName !== undefined && { displayName: displayName.trim() }),
        ...(logoUrl !== undefined && { logoUrl }),
        ...(isActive !== undefined && { isActive }),
        ...(isApproved !== undefined && {
          isApproved,
          approvedBy: isApproved ? auth.session!.sub : null,
          approvedAt: isApproved ? new Date() : null
        })
      }
    });

    return NextResponse.json({ success: true, hq });
  } catch (error) {
    console.error('Error updating HQ:', error);
    return NextResponse.json(
      { error: 'Failed to update HQ' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdmin();
  if (auth.error) return auth.error;

  try {
    const { id } = await params;

    await db.hQ.delete({ where: { id } });

    return NextResponse.json({
      success: true,
      message: 'HQ deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting HQ:', error);
    return NextResponse.json(
      { error: 'Failed to delete HQ' },
      { status: 500 }
    );
  }
}
