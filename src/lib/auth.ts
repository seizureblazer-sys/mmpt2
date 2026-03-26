import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';

const ADMIN_COOKIE = 'mmpt_admin_session';
const HQ_COOKIE = 'mmpt_hq_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

function getSecret() {
  return process.env.AUTH_SESSION_SECRET || process.env.NEXTAUTH_SECRET || 'change-this-secret-in-env';
}

type SessionPayload = {
  sub: string;
  role: 'admin' | 'hq';
  hqId?: string;
  username?: string;
  exp: number;
};

function encode(payload: SessionPayload): string {
  const json = JSON.stringify(payload);
  const body = Buffer.from(json, 'utf8').toString('base64url');
  const signature = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
  return `${body}.${signature}`;
}

function decode(token?: string | null): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [body, signature] = token.split('.');
  const expected = crypto.createHmac('sha256', getSecret()).update(body).digest('base64url');
  if (signature.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
    return null;
  }
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as SessionPayload;
    if (!payload.exp || payload.exp < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_TTL_MS / 1000,
  };
}

export function createAdminSession(response: NextResponse, admin: { id: string; username: string }) {
  const token = encode({
    sub: admin.id,
    role: 'admin',
    username: admin.username,
    exp: Date.now() + SESSION_TTL_MS,
  });
  response.cookies.set(ADMIN_COOKIE, token, cookieOptions());
}

export function createHQSession(response: NextResponse, hq: { id: string; code: string }) {
  const token = encode({
    sub: hq.code,
    role: 'hq',
    hqId: hq.id,
    exp: Date.now() + SESSION_TTL_MS,
  });
  response.cookies.set(HQ_COOKIE, token, cookieOptions());
}

export function clearAdminSession(response: NextResponse) {
  response.cookies.set(ADMIN_COOKIE, '', { ...cookieOptions(), maxAge: 0 });
}

export function clearHQSession(response: NextResponse) {
  response.cookies.set(HQ_COOKIE, '', { ...cookieOptions(), maxAge: 0 });
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  return decode(cookieStore.get(ADMIN_COOKIE)?.value);
}

export async function getHQSession() {
  const cookieStore = await cookies();
  return decode(cookieStore.get(HQ_COOKIE)?.value);
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session || session.role !== 'admin') {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }
  return { session };
}

export async function requireHQ() {
  const session = await getHQSession();
  if (!session || session.role !== 'hq' || !session.hqId) {
    return { error: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }) };
  }
  return { session };
}

export function getSessionFromRequest(request: NextRequest, role: 'admin' | 'hq') {
  const cookieName = role === 'admin' ? ADMIN_COOKIE : HQ_COOKIE;
  return decode(request.cookies.get(cookieName)?.value);
}
