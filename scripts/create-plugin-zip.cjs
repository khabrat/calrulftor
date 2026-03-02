/**
 * Creates a WordPress-ready plugin zip file.
 * Structure: calorie-calculator-plugin/calorie-calculator.php, assets/*.js, assets/*.css
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PLUGIN_SLUG = 'calorie-calculator-plugin';
const SRC = path.join(__dirname, '..', 'wordpress-plugin');
const BUILD = path.join(__dirname, '..', 'build-upload', PLUGIN_SLUG);

// Clean and create build folder
if (fs.existsSync(path.join(__dirname, '..', 'build-upload'))) {
  fs.rmSync(path.join(__dirname, '..', 'build-upload'), { recursive: true });
}
fs.mkdirSync(BUILD, { recursive: true });

// Copy plugin files
function copyRecursive(src, dest) {
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      fs.mkdirSync(destPath, { recursive: true });
      copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}
copyRecursive(SRC, BUILD);

// Remove .gitkeep if present
const gitkeep = path.join(BUILD, '.gitkeep');
if (fs.existsSync(gitkeep)) fs.unlinkSync(gitkeep);

// Create zip: contents at root (php, assets/). WordPress extracts zip into folder = zip name.
// Result: calorie-calculator-plugin/calorie-calculator.php, calorie-calculator-plugin/assets/...
const buildDir = path.join(__dirname, '..', 'build-upload', PLUGIN_SLUG);
const zipFile = path.join(__dirname, '..', `${PLUGIN_SLUG}.zip`);
if (fs.existsSync(zipFile)) fs.unlinkSync(zipFile);

const isWin = process.platform === 'win32';
if (isWin) {
  execSync(
    `powershell -Command "Compress-Archive -Path '${path.join(buildDir, '*')}' -DestinationPath '${zipFile}' -Force"`,
    { stdio: 'inherit' }
  );
} else {
  execSync(`cd "${buildDir}" && zip -r "${zipFile}" .`, { stdio: 'inherit' });
}

console.log(`\nCreated: ${zipFile}`);
console.log('Upload this file to WordPress: Plugins -> Add New -> Upload Plugin');
