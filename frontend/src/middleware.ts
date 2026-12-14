import { defineMiddleware } from 'astro:middleware';

const postBuckets = new Map<string, { count: number; resetAt: number }>();

function allowPost(ip: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const max = 20;
  const entry = postBuckets.get(ip);
  if (!entry || entry.resetAt <= now) {
    postBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  entry.count += 1;
  return entry.count <= max;
}

export const onRequest = defineMiddleware(async (context, next) => {
  if (context.request.method === 'POST') {
    const ip = context.clientAddress || 'unknown';
    if (!allowPost(ip)) {
      return new Response('Too many requests. Please wait a few minutes before submitting again.', {
        status: 429,
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
  }

  const response = await next();
  const headers = new Headers(response.headers);

  headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('X-Frame-Options', 'SAMEORIGIN');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com data:",
      "img-src 'self' data: blob: http://127.0.0.1:1337 http://localhost:1337 https:",
      "media-src 'self' blob: http://127.0.0.1:1337 http://localhost:1337 https:",
      "frame-src 'self' https://maps.google.com https://www.google.com",
      "connect-src 'self' http://127.0.0.1:1337 http://localhost:1337 https:",
      "object-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ')
  );

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
