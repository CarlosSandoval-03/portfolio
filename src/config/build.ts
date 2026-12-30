import { COMMIT_SHA } from 'astro:env/server';
import { version } from '../../package.json';
import { site } from '@/config/site';

const SHORT_SHA_LENGTH = 7;

export const build = {
  version,
  commit: COMMIT_SHA ?? null,
  shortCommit: COMMIT_SHA?.slice(0, SHORT_SHA_LENGTH) ?? null,
  commitUrl: COMMIT_SHA ? `${site.repositoryUrl}/commit/${COMMIT_SHA}` : null,
} as const;
