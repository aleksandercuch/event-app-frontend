import { cookies } from 'next/headers';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  sub: string;
  email: string;
  role: 'fencer' | 'organizer' | 'admin';
  exp: number;
}

export async function getCurrentUser(): Promise<JwtPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get('accessToken')?.value;
  if (!token) return null;

  try {
    const payload = jwtDecode<JwtPayload>(token);
    if (payload.exp * 1000 < Date.now()) return null; // expired
    return payload;
  } catch {
    return null;
  }
}

export async function requireRole(role: 'organizer' | 'admin') {
  const user = await getCurrentUser();
  if (!user || user.role !== role) {
    throw new Error('Unauthorized');
  }
  return user;
}