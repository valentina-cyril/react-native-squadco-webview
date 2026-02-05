#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Validating React Native SquadCo package structure...\n');

// Check if required files exist
const requiredFiles = [
  'src/index.ts',
  'src/Squad.ts',
  'src/SquadWebView.tsx',
  'src/types.ts',
  'package.json',
  'tsconfig.json',
  'README.md'
];

let allFilesExist = true;

requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} exists`);
  } else {
    console.log(`❌ ${file} missing`);
    allFilesExist = false;
  }
});

// Check package.json structure
try {
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  console.log('\n📦 Checking package.json structure...');

  const requiredFields = ['name', 'version', 'main', 'types', 'peerDependencies'];
  requiredFields.forEach(field => {
    if (packageJson[field]) {
      console.log(`✅ ${field}: ${typeof packageJson[field] === 'object' ? JSON.stringify(packageJson[field]) : packageJson[field]}`);
    } else {
      console.log(`❌ ${field} missing`);
      allFilesExist = false;
    }
  });

  // Check if main and types point to correct locations
  if (packageJson.main !== 'lib/index.js') {
    console.log('❌ main should be "lib/index.js"');
    allFilesExist = false;
  } else {
    console.log('✅ main points to lib/index.js');
  }

  if (packageJson.types !== 'lib/index.d.ts') {
    console.log('❌ types should be "lib/index.d.ts"');
    allFilesExist = false;
  } else {
    console.log('✅ types points to lib/index.d.ts');
  }

} catch (error) {
  console.log('❌ Error parsing package.json');
  allFilesExist = false;
}

// Check TypeScript config
try {
  const tsconfig = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8'));
  console.log('\n⚙️  Checking TypeScript configuration...');

  if (tsconfig.compilerOptions?.outDir === './lib') {
    console.log('✅ outDir is set to ./lib');
  } else {
    console.log('❌ outDir should be "./lib"');
    allFilesExist = false;
  }

  if (tsconfig.compilerOptions?.rootDir === './src') {
    console.log('✅ rootDir is set to ./src');
  } else {
    console.log('❌ rootDir should be "./src"');
    allFilesExist = false;
  }

} catch (error) {
  console.log('❌ Error parsing tsconfig.json');
  allFilesExist = false;
}

// Check exports
try {
  const indexContent = fs.readFileSync('src/index.ts', 'utf8');
  console.log('\n📤 Checking exports...');

  if (indexContent.includes('export { default as SquadCo')) {
    console.log('✅ SquadCo class exported');
  } else {
    console.log('❌ SquadCo class not exported');
    allFilesExist = false;
  }

  if (indexContent.includes('export { default as SquadWebView')) {
    console.log('✅ SquadWebView component exported');
  } else {
    console.log('❌ SquadWebView component not exported');
    allFilesExist = false;
  }

  if (indexContent.includes('export * from \'./types\'')) {
    console.log('✅ Types exported');
  } else {
    console.log('❌ Types not exported');
    allFilesExist = false;
  }

} catch (error) {
  console.log('❌ Error reading src/index.ts');
  allFilesExist = false;
}

console.log('\n' + '='.repeat(50));

if (allFilesExist) {
  console.log('🎉 Package structure validation PASSED!');
  console.log('\nNext steps:');
  console.log('1. Run: npm install');
  console.log('2. Run: npm run build');
  console.log('3. Test the package in your React Native app');
} else {
  console.log('❌ Package structure validation FAILED!');
  console.log('Please fix the issues above before proceeding.');
}

console.log('='.repeat(50));
