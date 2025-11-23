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
    const users = await db.getAllUsers();
    const payments = await db.getAllPayments();

    const totalUsers = users.length;
    const activeSubscriptions = users.filter((u) => u.subscription.active).length;
    const pendingPayments = payments.filter((p) => p.status === 'pending').length;
    const totalRevenue = payments
      .filter((p) => p.status === 'confirmed')
      .reduce((sum, p) => sum + p.amount, 0);

    return new Response(
      JSON.stringify({
        totalUsers,
        activeSubscriptions,
        pendingPayments,
        totalRevenue,
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('Error getting stats:', error);
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
