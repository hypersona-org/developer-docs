import { register } from 'node:module'

await register('./loader.mjs', import.meta.url)
