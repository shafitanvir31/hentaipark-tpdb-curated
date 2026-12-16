import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pluginFile = 'tpdb_curated.js';
const pluginPath = path.join(root, pluginFile);
const scriptText = fs.readFileSync(pluginPath, 'utf8');
const sha256 = crypto.createHash('sha256').update(scriptText, 'utf8').digest('hex');

const regStart = scriptText.indexOf('Park.register(');
const regSlice = regStart >= 0 ? scriptText.slice(regStart) : scriptText;
const keyMatch = /^\s+key:\s*'([^']+)',\s*$/m.exec(regSlice);
const nameMatch = /^\s+name:\s*'([^']+)',\s*$/m.exec(regSlice);
const versionMatch = /^\s+version:\s*'([^']+)',\s*$/m.exec(regSlice);
const minAppMatch = /^\s+minAppVersion:\s*'([^']+)',\s*$/m.exec(regSlice);
const descMatch = /^\s+description:\s*'([^']+)',\s*$/m.exec(regSlice);

if (!keyMatch || !nameMatch || !versionMatch || !minAppMatch || !descMatch) {
  throw new Error('Failed to extract plugin metadata fields from ' + pluginFile);
}

const index = {
  name: 'TPDB Curated Studios',
  apiVersion: 2,
  sources: [
    {
      key: keyMatch[1],
      name: nameMatch[1],
      version: versionMatch[1],
      minAppVersion: minAppMatch[1],
      description: descMatch[1],
      file: pluginFile,
      sha256,
      apiVersion: 2,
    },
  ],
};

fs.writeFileSync(path.join(root, 'index.json'), JSON.stringify(index, null, 2) + '\n', 'utf8');
console.log('Generated index.json');
console.log('  key:', keyMatch[1]);
console.log('  version:', versionMatch[1]);
console.log('  sha256:', sha256);
