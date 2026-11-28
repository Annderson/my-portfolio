export const theme = {
  colors: {
    background: '#0a0a1a',
    primary: '#ffd700',
    text: '#ffffff',
  },
} as const;

export type AppTheme = typeof theme;