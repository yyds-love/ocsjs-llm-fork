const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '../dist');
const sourcePath = path.join(distDir, 'ocs.user.js');
const targetPath = path.join(distDir, 'ocs.local.user.js');

const content = fs
	.readFileSync(sourcePath, 'utf8')
	.replace(/^\/\/ @name\s+OCS 网课助手$/m, '// @name       \t\t\t\tOCS 网课助手（本地AI修复版）')
	.replace(/^\/\/ @version\s+4\.14\.3$/m, '// @version    \t\t\t\t4.14.3-local');

fs.writeFileSync(targetPath, content);
console.log(`Created ${targetPath}`);
