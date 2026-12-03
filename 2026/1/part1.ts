import { getExampleInput, getInput, int } from '../../util/index.ts';

// const input = getExampleInput().trim();
const input = getInput().trim();

const splitInput = input.split('\n');
const uniqueIds = new Set(splitInput);

const counts = new Map<string, number>();
for (const id of uniqueIds) {
  counts.set(id, splitInput.filter((inp) => inp === id).length);
}

const [[id1], [id2], [id3]] = [...counts.entries()].sort(
  ([, a], [, b]) => b - a,
);
console.log(+id1 * +id2 * +id3);
