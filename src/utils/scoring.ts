import { SCORES } from '@/constants/settings';

export const calculateScore = (linesCleared: number): number => {
  if (linesCleared === 0) return 0;
  return SCORES[linesCleared as keyof typeof SCORES] || 0;
};