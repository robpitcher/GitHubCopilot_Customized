// Installs workspace dependencies if they're missing, e.g. in a fresh clone or a new
// Copilot app session whose `session.create` setup script didn't run.
const { existsSync } = require('fs');
const { join } = require('path');
const { spawnSync } = require('child_process');

const root = join(__dirname, '..');

if (existsSync(join(root, 'node_modules', '.package-lock.json'))) {
  process.exit(0);
}

console.log('Dependencies not installed; running npm install...');
const result = spawnSync('npm', ['install'], { cwd: root, stdio: 'inherit', shell: true });
process.exit(result.status ?? 1);
