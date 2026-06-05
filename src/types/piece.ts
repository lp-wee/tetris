export interface Piece {
  x: number;
  y: number;
  shape: number[][];
  type: string;
  color: string;
}

export interface PieceDefinition {
  type: string;
  shape: number[][];
  color: string;
}