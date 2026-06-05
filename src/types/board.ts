export interface Cell {
  filled: boolean;
  color: string;
  type: string;
}

export type Board = Cell[][];