import type { Core } from '@strapi/strapi';

interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();

function checkLimit(key: string, max: number, windowMs: number): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, remaining: max - 1 };
  }
  existing.count += 1;
  return { allowed: existing.count <= max, remaining: Math.max(0, max - existing.count) };
}

export default (_config: unknown, { strapi }: { strapi: Core.Strapi }) => {
  return async (ctx: any, next: () => Promise<void>) => {
    const ip = ctx.request.ip || ctx.ip || 'unknown';
    const path: string = ctx.request.path || '';

    // Strict security headers on all Strapi responses
    ctx.set('X-Content-Type-Options', 'nosniff');
    ctx.set('X-Frame-Options', 'DENY');
    ctx.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    ctx.set('X-DNS-Prefetch-Control', 'off');
    ctx.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

    // Rate-limit authentication & form endpoints
    if (path.startsWith('/admin/login') || path.startsWith('/api/auth')) {
      const { allowed } = checkLimit(`auth:${ip}`, 15, 15 * 60 * 1000);
      if (!allowed) {
        ctx.status = 429;
        ctx.body = { error: { status: 429, message: 'Too many authentication attempts. Please try again later.' } };
        return;
      }
    } else if (path.startsWith('/api/enquiries') || path.startsWith('/api/grievances')) {
      const { allowed } = checkLimit(`intake:${ip}`, 20, 10 * 60 * 1000);
      if (!allowed) {
        ctx.status = 429;
        ctx.body = { error: { status: 429, message: 'Rate limit exceeded for submissions.' } };
        return;
      }
    } else if (path.startsWith('/api/')) {
      const { allowed } = checkLimit(`api:${ip}`, 240, 60 * 1000);
      if (!allowed) {
        ctx.status = 429;
        ctx.body = { error: { status: 429, message: 'API rate limit exceeded.' } };
        return;
      }
    }

    await next();
  };
};
