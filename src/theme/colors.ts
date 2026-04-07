const pColors = {
  black: '#000000',
  white: '#FAFAFA',
  primary: {
    DEFAULT: '#C0E700',
    dark: '#C0E700',
    content: '#000000',
  },
  secondary: {
    DEFAULT: '#173EFF',
    dark: '#4F6CFF',
    content: '#000000',
  },
  success: {
    DEFAULT: '#C0E700',
    content: '#000000',
  },
  error: {
    DEFAULT: '#FF3E1C',
    dark: '#FF5638',
    content: '#FAFAFA',
  },
  info: '#00b2ff',
  warning: '#ff9900',
};

export const colors = {
  ...pColors,
  secondary: {
    DEFAULT: '#00f0d3',
    content: '#000c16',
    darker: '#7dd3fc',
    darkest: '#38bdf8',
    lighter: '#bae6fd',
    lightest: '#0369d8',
  },
  accent: {
    DEFAULT: pColors.success,
  },
  neutral: {
    DEFAULT: '#121300',
    content: '#c9cac4',
  },
  base: {
    100: '#fdffff',
    200: '#dcdede',
    300: '#bcbebe',
    content: pColors.black,
  },
  sidebar: {
    DEFAULT: 'var(--sidebar-bg-color)',
    foreground: 'var(--sidebar-foreground)',
  },
  button: {
    primary: {
      DEFAULT: 'var(--button-primary-color)',
      text: 'var(--button-primary-text)',
    },
  },
  header: {
    DEFAULT: 'var(--navigation-bg-color)',
    content: 'var(--navigation-text-color)',
  },
  navigation: {
    DEFAULT: 'var(--navigation-bg-color)',
    selected: pColors.success.DEFAULT,
    content: pColors.success.content,
  },
  lobby: {
    card: {
      DEFAULT: 'var(--lobby-card-bg)',
      text: 'var(--lobby-card-text)',
    },
  },
  select: {
    DEFAULT: pColors.success,
  },
  background: {
    global: 'var(--global-background)',
  },
  bracket: {
    cell: {
      DEFAULT: 'var(--bracket-cell-bg)',
      content: 'var(--bracket-cell-content)',
    },
  },
  leaderboard: {
    row: 'var(--leaderboard-row-bg)',
    userRow: 'var(--leaderboard-user-row-bg)',
    userRowText: 'var(--leaderboard-user-row-text)',
    gold: 'var(--leaderboard-gold-bg)',
    silver: 'var(--leaderboard-silver-bg)',
    bronze: 'var(--leaderboard-bronze-bg)',
  },
  connector: 'var(--connector-color)',
  grey: {
    25: '#F7F7F7',
    50: '#BFBFBF',
  },
  border: 'var(--border-color)',
  input: {
    DEFAULT: 'var(--input-bg)',
  },
};
