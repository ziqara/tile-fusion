function merge(row: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  while (i < row.length) {
    if (row[i] === row[i + 1]) {
      result.push(row[i] + row[i + 1]);
      i += 2;
    } else {
      result.push(row[i]);
      i++;
    }
  }
  return result;
}

export function changeLeftOrTop(row: number[]): number[] {
  const deletedNulls = row.filter((number) => number !== 0);
  const result = merge(deletedNulls);
  while (result.length < row.length) {
    result.push(0);
  }
  return result;
}

export function changeRightOrBottom(row: number[]): number[] {
  const deletedNulls = [...row].reverse().filter((number) => number !== 0);
  const result = merge(deletedNulls);
  while (result.length < row.length) {
    result.push(0);
  }
  return result.reverse();
}
