import type { APIRoute } from 'astro';
import { build } from '@/config/build';

export const GET: APIRoute = () =>
  Response.json({
    version: build.version,
    commit: build.commit,
    builtAt: new Date().toISOString(),
  });
