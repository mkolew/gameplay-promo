export default {
  '*': 'pnpm exec prettier --write --ignore-unknown',
  '{skills/**,.claude-plugin/**,scripts/**,README.md}': () => 'pnpm verify',
  'skills/gameplay-promo/scripts/**': () => 'pnpm test',
};
