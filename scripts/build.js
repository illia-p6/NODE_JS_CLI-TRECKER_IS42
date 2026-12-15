import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));

function jsFiles(dir) {
  return readdirSync(join(root, dir), { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return jsFiles(path);
    return entry.name.endsWith('.js') ? [path] : [];
  });
}

// 1. Перевірка синтаксису всіх вихідних файлів.
for (const file of [...jsFiles('bin'), ...jsFiles('src')]) {
  execFileSync(process.execPath, ['--check', join(root, file)], { stdio: 'inherit' });
}

// 2. Артефакт збірки з версією і комітом (для рядка «/version: <sha>» у DEFENSE.md).
let commit = 'unknown';
try {
  commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
    cwd: root,
    encoding: 'utf8',
  }).trim();
} catch {
  // Немає git-репозиторію: лишаємо 'unknown'.
}

mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(
  join(root, 'dist', 'build-info.json'),
  JSON.stringify({ name: pkg.name, version: pkg.version, commit }, null, 2) + '\n',
);

console.log(`build ok: ${pkg.name}@${pkg.version} (${commit})`);
