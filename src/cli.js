import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

export const VERSION = pkg.version;

export function main(argv) {
  if (argv.includes('--version')) {
    console.log(VERSION);
    return 0;
  }

  console.log('Використання: trecker --version');
  return 0;
}
