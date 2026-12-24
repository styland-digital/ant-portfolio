/** Conventional Commits — https://www.conventionalcommits.org */
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'perf',
        'refactor',
        'style',
        'test',
        'docs',
        'build',
        'ci',
        'chore',
        'revert',
        'design',
        'content',
      ],
    ],
    'header-max-length': [2, 'always', 100],
    'body-max-line-length': [1, 'always', 120],
  },
}

export default config
