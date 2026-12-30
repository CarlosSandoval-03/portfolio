const RULE_DISABLED = 0;
const RULE_ERROR = 2;

/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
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
