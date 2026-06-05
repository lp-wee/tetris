export const rotateShape = (shape: number[][]): number[][] => {
  const rotated = shape[0].map((_, index) =>
    shape.map(row => row[index]).reverse()
  );
  return rotated;
};