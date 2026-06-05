import { PieceDefinition } from '@/types/piece';

export const PIECES: PieceDefinition[] = [
  {
    type: 'I',
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: '#00e5f0',
  },
  {
    type: 'O',
    shape: [
      [0, 0, 0, 0],
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
    ],
    color: '#f7e476',
  },
  {
    type: 'T',
    shape: [
      [0, 0, 0, 0],
      [0, 1, 0, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
    ],
    color: '#c084fc',
  },
  {
    type: 'S',
    shape: [
      [0, 0, 0, 0],
      [0, 1, 1, 0],
      [1, 1, 0, 0],
      [0, 0, 0, 0],
    ],
    color: '#4ade80',
  },
  {
    type: 'Z',
    shape: [
      [0, 0, 0, 0],
      [1, 1, 0, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
    ],
    color: '#f87171',
  },
  {
    type: 'J',
    shape: [
      [0, 0, 0, 0],
      [1, 0, 0, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
    ],
    color: '#60a5fa',
  },
  {
    type: 'L',
    shape: [
      [0, 0, 0, 0],
      [0, 0, 1, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
    ],
    color: '#fb923c',
  },
];

export const getRandomPiece = (): PieceDefinition => {
  const index = Math.floor(Math.random() * PIECES.length);
  return { ...PIECES[index], shape: PIECES[index].shape.map(row => [...row]) };
};