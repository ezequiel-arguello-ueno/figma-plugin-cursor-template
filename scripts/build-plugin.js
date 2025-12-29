import * as esbuild from 'esbuild'
import { existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
const projectRoot = join(__dirname, '..')

// Pre-flight checks
console.log('🔍 Running pre-flight checks...')

// Check Node.js version
const nodeVersion = process.version
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0])
if (majorVersion < 22) {
  console.error(
    `❌ Node.js version ${nodeVersion} is too old. Please use Node.js 22 or higher.`,
  )
  console.error('   Install from: https://nodejs.org/')
  process.exit(1)
}

// Check required source files exist
const requiredFiles = [
  'src/plugin/main.ts',
  'manifest.json',
  'src/ui/App.tsx',
]

for (const file of requiredFiles) {
  const filePath = join(projectRoot, file)
  if (!existsSync(filePath)) {
    console.error(`❌ Required file not found: ${file}`)
    console.error('   Make sure you\'re running this from the project root.')
    process.exit(1)
  }
}

// Check if dist directory exists (will be created by vite build)
const distDir = join(projectRoot, 'dist')
if (!existsSync(distDir)) {
  console.warn('⚠️  dist/ directory not found. It will be created during build.')
}

console.log('✓ Pre-flight checks passed\n')

// Build plugin code
try {
  console.log('📦 Building plugin code...')
  await esbuild.build({
    entryPoints: [join(projectRoot, 'src/plugin/main.ts')],
    bundle: true,
    outfile: join(projectRoot, 'dist/plugin.js'),
    format: 'iife',
    target: 'es2017',
    minify: true,
  })

  // Verify output files were created
  const pluginOutput = join(projectRoot, 'dist/plugin.js')
  const uiOutput = join(projectRoot, 'dist/index.html')

  if (!existsSync(pluginOutput)) {
    console.error('❌ Build failed: dist/plugin.js was not created')
    process.exit(1)
  }

  if (!existsSync(uiOutput)) {
    console.error(
      '❌ Build failed: dist/index.html was not created',
    )
    console.error('   Make sure vite build completed successfully.')
    process.exit(1)
  }

  console.log('✓ Plugin code built successfully')
} catch (error) {
  console.error('❌ Build failed with error:')
  if (error instanceof Error) {
    console.error(`   ${error.message}`)
    if (error.stack) {
      console.error('\nStack trace:')
      console.error(error.stack)
    }
  } else {
    console.error(error)
  }

  console.error('\n💡 Common fixes:')
  console.error('   - Check for syntax errors in src/plugin/main.ts')
  console.error('   - Make sure all imports are correct')
  console.error('   - Run "pnpm install" to ensure dependencies are installed')
  console.error('   - Ask Cursor: "The build failed, can you fix it?"')

  process.exit(1)
}
