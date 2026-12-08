const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Dependabot's commit bodies have a long first line that scales with the group, directory and
    // package names (and a link to the repository), so allow more than the default 100 characters.
    'body-max-line-length': [2, 'always', 120],
  },
  ignores: [
    // Dependabot writes its own commit messages and they can't be reworded, so don't lint them.
    (message) => /^Signed-off-by: dependabot\[bot\]/m.test(message),
  ],
};

export default config;
