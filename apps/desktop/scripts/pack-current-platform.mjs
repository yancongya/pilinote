import { execSync } from 'node:child_process'
import os from 'node:os'

const platform = os.platform()

const run = (cmd) => {
  console.log(`[pack] ${cmd}`)
  execSync(cmd, { stdio: 'inherit' })
}

if (platform === 'darwin') {
  run('pnpm run pack:mac')
  process.exit(0)
}

if (platform === 'win32') {
  run('pnpm run pack:win')
  process.exit(0)
}

if (platform === 'linux') {
  run('pnpm run pack:linux')
  process.exit(0)
}

console.error(`[pack] unsupported platform: ${platform}`)
process.exit(1)
