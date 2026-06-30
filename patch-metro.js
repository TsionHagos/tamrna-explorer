const fs = require('fs');
const path = require('path');

function patchPackageJson(packageName, exportsToAdd) {
  try {
    const pkgPath = path.resolve(__dirname, 'node_modules', packageName, 'package.json');
    if (fs.existsSync(pkgPath)) {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
      let modified = false;
      
      if (!pkg.exports) {
        pkg.exports = {};
      }
      
      for (const [key, value] of Object.entries(exportsToAdd)) {
        if (!pkg.exports[key]) {
          pkg.exports[key] = value;
          modified = true;
        }
      }
      
      if (modified) {
        fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
        console.log(`Patched ${packageName} to support Node 22 strict exports.`);
      }
    }
  } catch (e) {
    console.error(`Failed to patch ${packageName}`, e);
  }
}

patchPackageJson('metro', {
  "./src/lib/TerminalReporter": "./src/lib/TerminalReporter.js",
  "./src/DeltaBundler/Serializers/sourceMapString": "./src/DeltaBundler/Serializers/sourceMapString.js"
});

patchPackageJson('metro-cache', {
  "./src/stores/FileStore": "./src/stores/FileStore.js"
});

patchPackageJson('metro-config', {
  "./src/defaults/defaults": "./src/defaults/defaults.js"
});
