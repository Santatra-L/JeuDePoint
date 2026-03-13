export const GRID_SIZE = 15;
export const CELL_SIZE = 22;
export const BOARD_SIZE = GRID_SIZE * CELL_SIZE;

export const PLAYER_1 = 0;
export const PLAYER_2 = 1;

export const DIRS_8: [number, number][] = [
  [-1, -1], [-1, 0], [-1, 1],
  [0,  -1],          [0,  1],
  [1,  -1], [1,  0], [1,  1],
];

export const COLORS = {
  bg: '#F5F5F5',
  surface: '#FFFFFF',
  border: '#E0E0E0',
  gridLine: '#CCCCCC',
  text: '#111111',
  textMuted: '#999999',

  p1: '#1A1A1A',       // Noir — joueur 1
  p2: '#E53935',       // Rouge — joueur 2
  p1Capture: 'rgba(26,26,26,0.08)',
  p2Capture: 'rgba(229,57,53,0.08)',
  p1Line: 'rgba(26,26,26,0.6)',
  p2Line: 'rgba(229,57,53,0.6)',
} as const;
