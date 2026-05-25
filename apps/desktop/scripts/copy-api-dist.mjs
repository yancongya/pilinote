import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const desktopRoot = path.resolve(__dirname, '..')
const apiDistDir = path.resolve(desktopRoot, '../api/dist')
const target = process.argv[2]

const copyOne = (srcName, destRelPath) => {
  const directSrc = path.join(apiDistDir, srcName)
  const bundledSrc = path.join(apiDistDir, srcName, srcName)
  const directIsFile = fs.existsSync(directSrc) && fs.statSync(directSrc).isFile()
  const src = directIsFile ? directSrc : bundledSrc
  if (!fs.existsSync(src)) {
    throw new Error(`API binary not found: ${src}. Run the matching build:api:* script first.`)
  }
  const dest = path.join(desktopRoot, 'resources', 'backend', destRelPath)
  fs.mkdirSync(path.dirname(dest), { recursive: true })
  fs.copyFileSync(src, dest)
  fs.chmodSync(dest, 0o755)
  console.log(`Copied API binary: ${src} -> ${dest}`)
}

switch (target) {
  case 'mac':
    copyOne('pilinote-api-macos', path.join('mac', 'pilinote-api-macos'))
    break
  case 'win':
    copyOne('pilinote-api.exe', path.join('win', 'pilinote-api.exe'))
    break
  case 'linux':
    copyOne('pilinote-api', path.join('linux', 'pilinote-api'))
    break
  default:
    throw new Error('Usage: node scripts/copy-api-dist.mjs <mac|win|linux>')
}
