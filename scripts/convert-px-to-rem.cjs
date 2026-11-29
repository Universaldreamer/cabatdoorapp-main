const fs = require('fs');
const path = require('path');

// Target directories
const targetDirs = [
  path.join(__dirname, '../app'),
  path.join(__dirname, '../components'),
];

// Regex to find arbitrary pixel values in Tailwind classes: e.g., text-[10px] or h-[160px]
// Handles optional minus sign, and floating point values.
const pxRegex = /\[(-?[0-9.]+)px\]/g;

function walkDir(dir, callback) {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(dirPath);
    }
  });
}

function processFile(filePath) {
  if (!filePath.endsWith('.tsx') && !filePath.endsWith('.ts')) return;

  const content = fs.readFileSync(filePath, 'utf-8');
  let hasChanges = false;

  const newContent = content.replace(pxRegex, (match, p1) => {
    const pxValue = parseFloat(p1);
    if (isNaN(pxValue)) return match;
    
    // Convert px to rem
    const remValue = pxValue / 16;
    
    // Round to 4 decimal places max to keep classes clean
    const formattedRem = Number(Math.round(remValue + 'e4') + 'e-4');
    
    hasChanges = true;
    return `[${formattedRem}rem]`;
  });

  if (hasChanges) {
    fs.writeFileSync(filePath, newContent, 'utf-8');
    console.log(`Updated: ${filePath.replace(path.join(__dirname, '../'), '')}`);
  }
}

targetDirs.forEach(dir => {
  console.log(`Scanning ${dir}...`);
  walkDir(dir, processFile);
});

console.log('Finished converting px to rem.');
