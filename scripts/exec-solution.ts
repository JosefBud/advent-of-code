#!/usr/bin/env node

import util from 'node:util';
import fs from 'node:fs/promises';
import fsSync from 'node:fs';
import spawn from 'node:child_process';
import { __dirname } from '../util/index.ts';
import path from 'node:path';

const {
  values: { year, day, part },
} = util.parseArgs({
  options: {
    year: {
      type: 'string',
      short: 'y',
      default: new Date().getFullYear().toString(),
    },
    day: {
      type: 'string',
      short: 'd',
      default: new Date().getDate().toString(),
    },
    part: { type: 'string', short: 'p', default: '1' },
  },
});

const dirPath = __dirname() + `/../${year}/${day}`;
const filePath = path.resolve(dirPath, `part${part}.ts`);

if (!fsSync.existsSync(filePath)) {
  console.error(`${filePath} doesn't exist`);
  process.exit();
}

console.log(util.styleText(['green', 'bold'], `Running ${filePath}:`));
console.log(
  util.styleText('dim', '-------------------------------------------\n'),
);

spawn.execSync(`node ${filePath}`, {
  stdio: 'inherit',
  encoding: 'utf-8',
});

console.log(
  util.styleText('dim', '\n-------------------------------------------'),
);
console.log(util.styleText(['green', 'bold'], `Finished`));
