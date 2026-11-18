// tarteaucitron loads its CSS and language files relative to its own URL,
// so it is served as static files rather than bundled.
import { cpSync, rmSync } from 'node:fs'

const dest = 'public/tarteaucitron'
rmSync(dest, { recursive: true, force: true })
cpSync('node_modules/tarteaucitronjs', dest, { recursive: true })
