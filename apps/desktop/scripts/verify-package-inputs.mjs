import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const desktopRoot = path.resolve(__dirname, '..')

const target = process.argv[2]
if (!target || !['mac', 'win', 'linux'].includes(target)) {
  throw new Error('Usage: node scripts/verify-package-inputs.mjs <mac|win|linux>')
}

const mustExist = (relativePath) => {
  const fullPath = path.join(desktopRoot, relativePath)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required file: ${fullPath}`)
  }
  return fullPath
}

mustExist('main.cjs')
mustExist('preload.cjs')
mustExist('web-dist/index.html')
mustExist('../web/public/brand/logo.png')

if (target === 'mac') {
  mustExist('resources/backend/mac/pilinote-api-macos')
}
if (target === 'win') {
  mustExist('resources/backend/win/pilinote-api.exe')
}
if (target === 'linux') {
  mustExist('resources/backend/linux/pilinote-api')
}

console.log(`[verify] inputs are ready for target=${target}`)
