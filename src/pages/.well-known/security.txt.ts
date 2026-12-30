import type { APIRoute } from 'astro';
import { site } from '@/config/site';

const ONE_YEAR_IN_MS = 365 * 24 * 60 * 60 * 1000;

export const GET: APIRoute = ({ site: origin }) => {
  const fields = [
    `Contact: ${site.repositoryUrl}/security/advisories/new`,
    `Expires: ${new Date(Date.now() + ONE_YEAR_IN_MS).toISOString()}`,
    'Preferred-Languages: es, en',
    `Canonical: ${new URL('/.well-known/security.txt', origin)}`,
  ];

  return new Response(`${fields.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
