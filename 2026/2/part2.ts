import { getExampleInput, getInput } from '../../util/index.ts';

// const input = 'rybryb'.split('');
// const input = 'vrvbvg'.split('');
// const input = 'groovyyoyo'.split('');
// const input = 'roygbvroygbvroygbv'.split('');
const input = getInput().split('');

const oygbvr = ['o', 'y', 'g', 'b', 'v', 'r'];

const sorted = input.toSorted((a, b) => {
  let diff = oygbvr.indexOf(b) - oygbvr.indexOf(a);
  return diff;
});

const roygbv = ['r', 'o', 'y', 'g', 'b', 'v'];

const total = sorted.reduce((acc, curr, idx) => {
  const prev = sorted[idx - 1] || 'r';
  let diff = roygbv.indexOf(curr) - roygbv.indexOf(prev) || 6;
  if (diff < 0) diff += 6;
  return acc + diff;
}, 0);

console.log(total);
