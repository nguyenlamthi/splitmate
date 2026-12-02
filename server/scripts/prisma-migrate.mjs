import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(serverRoot, '..');
const rootEnvPath = path.join(repoRoot, '.env');

if (fs.existsSync(rootEnvPath)) {
  dotenv.config({ path: rootEnvPath, override: false });
}

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = 'file:./dev.db';
}

const require = createRequire(import.meta.url);
const prismaPkgPath = require.resolve('prisma/package.json');
const prismaPkg = JSON.parse(fs.readFileSync(prismaPkgPath, 'utf8'));
const binRelativePath =
  typeof prismaPkg.bin === 'string' ? prismaPkg.bin : prismaPkg.bin.prisma;
const prismaBin = path.resolve(path.dirname(prismaPkgPath), binRelativePath);

const result = spawnSync(
  process.execPath,
  [prismaBin, 'migrate', 'dev', ...process.argv.slice(2)],
  {
    stdio: 'inherit',
    env: process.env,
    cwd: serverRoot,
  },
);

if (result.error) {
  console.error(result.error.message);
  process.exit(1);
}

process.exit(result.status ?? 1);
