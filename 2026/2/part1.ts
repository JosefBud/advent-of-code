import { getExampleInput, getInput } from '../../util/index.ts';

// const input = getExampleInput().split('');
const input = getInput().split('');

const arr = ['r', 'o', 'y', 'g', 'b', 'v'];

const total = input.reduce((acc, curr, idx) => {
  const prev = input[idx - 1] || 'r';
  let diff = arr.indexOf(curr) - arr.indexOf(prev) || 6;
  if (diff < 0) diff += 6;
  return acc + diff;
}, 0);

console.log(total);
