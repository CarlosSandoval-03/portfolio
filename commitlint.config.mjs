const RULE_DISABLED = 0;
const RULE_ERROR = 2;

const isDependabotCommit = (message) =>
  message.includes('Signed-off-by: dependabot[bot]');

/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  ignores: [isDependabotCommit],
  rules: {
    'body-max-line-length': [RULE_DISABLED],
    'footer-max-line-length': [RULE_DISABLED],
    'type-enum': [
      RULE_ERROR,
      'always',
      [
        'build',
        'chore',
        'ci',
        'content',
        'docs',
        'feat',
        'fix',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
      ],
    ],
  },
};
