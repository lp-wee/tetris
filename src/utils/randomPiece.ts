import { PieceDefinition, Piece } from '@/types/piece';
import { PIECES } from '@/constants/pieces';
import { BOARD_WIDTH } from '@/constants/settings';

export const getRandomPieceDef = (): PieceDefinition => {
  const index = Math.floor(Math.random() * PIECES.length);
  return {
    ...PIECES[index],
    shape: PIECES[index].shape.map(row => [...row]),
  };
};

export const createPieceFromDef = (def: PieceDefinition): Piece => {
  return {
    x: Math.floor(BOARD_WIDTH / 2) - Math.floor(def.shape[0].length / 2),
    y: 0,
    shape: def.shape,
    type: def.type,
    color: def.color,
  };
};