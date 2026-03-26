import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { createAdminSession } from '@/lib/auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { code, password } = body;

    const superAdminCode = process.env.SUPER_ADMIN_CODE;
    if (!superAdminCode) {
      return NextResponse.json(
        { error: 'Super admin access is not configured on the server' },
        { status: 500 }
      );
    }

    if (!code || !password) {
      return NextResponse.json(
        { error: 'Access code and password are required' },
        { status: 400 }
      );
    }

    if (code !== superAdminCode) {
      return NextResponse.json(
        { error: 'Invalid access code' },
        { status: 401 }
      );
    }

    const admin = await db.superAdmin.findFirst({
      where: { username: process.env.SUPER_ADMIN_USERNAME || 'superadmin' }
    });

    if (!admin) {
      return NextResponse.json(
        { error: 'Super admin account is not initialized. Seed the database first.' },
        { status: 500 }
      );
    }

    const isValidPassword = await bcrypt.compare(password, admin.password);
    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid password' },
        { status: 401 }
      );
    }

    if (!admin.isActive) {
      return NextResponse.json(
        { error: 'Account is deactivated' },
        { status: 403 }
      );
    }

    const response = NextResponse.json({
      success: true,
      admin: {
        id: admin.id,
        username: admin.username,
        name: admin.name,
        email: admin.email
      }
    });

    createAdminSession(response, { id: admin.id, username: admin.username });
    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { error: 'Login failed' },
      { status: 500 }
    );
  }
}
