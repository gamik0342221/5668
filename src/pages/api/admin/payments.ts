import type { APIRoute } from 'astro';
import { db } from '../../../lib/db';

function verifyAdmin(request: Request, locals: any): boolean {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader) return false;

  const token = authHeader.replace('Bearer ', '');
  const adminToken = locals?.runtime?.env?.ADMIN_TOKEN || import.meta.env.ADMIN_TOKEN;
  
  return token === adminToken;
}

export const GET: APIRoute = async ({ request, locals }) => {
  if (!verifyAdmin(request, locals)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const payments = await db.getAllPayments();
    
    return new Response(JSON.stringify(payments), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error getting payments:', error);
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
