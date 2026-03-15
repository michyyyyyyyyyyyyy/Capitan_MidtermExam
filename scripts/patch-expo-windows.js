/**
 * On Windows, Expo CLI creates a folder "node:sea" which is invalid (colon in path).
 * This script patches @expo/cli externals.js to use a safe folder name (node_sea) on Windows.
 * Run automatically before `expo start` so npm install never fails.
 */
const fs = require('fs');
const path = require('path');

if (process.platform !== 'win32') return;

const externalsPath = path.join(
  __dirname,
  '..',
  'node_modules',
  '@expo',
  'cli',
  'build',
  'src',
  'start',
  'server',
  'metro',
  'externals.js'
);

if (!fs.existsSync(externalsPath)) return;

let code = fs.readFileSync(externalsPath, 'utf8');

// Already patched?
if (code.includes('getExternalDirName')) return;

const old = `// Ensure Node.js shims which require using \`$$require_external\` are available inside the project.
async function tapNodeShims(projectRoot) {
    const externals = {};
    for (const moduleId of NODE_STDLIB_MODULES){
        const shimDir = _path.default.join(projectRoot, METRO_EXTERNALS_FOLDER, moduleId);`;

const replacement = `// Ensure Node.js shims which require using \`$$require_external\` are available inside the project.
// On Windows, folder names cannot contain ":" (e.g. node:sea) - use underscore.
function getExternalDirName(moduleId) {
    return process.platform === "win32" ? moduleId.replace(/:/g, "_") : moduleId;
}
async function tapNodeShims(projectRoot) {
    const externals = {};
    for (const moduleId of NODE_STDLIB_MODULES){
        const dirName = getExternalDirName(moduleId);
        const shimDir = _path.default.join(projectRoot, METRO_EXTERNALS_FOLDER, dirName);`;

if (!code.includes(old)) return; // Different Expo version

fs.writeFileSync(externalsPath, code.replace(old, replacement));
console.log('Applied Windows node:sea path fix to @expo/cli');
process.exit(0);
