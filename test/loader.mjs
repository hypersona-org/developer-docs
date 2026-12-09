import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export function resolve(specifier, context, nextResolve) {
  if (specifier === 'astro:content') {
    return {
      url: new URL('./astro-content-stub.mjs', import.meta.url).href,
      shortCircuit: true,
    }
  }
  if (specifier === 'starlight-typedoc') {
    return {
      url: new URL('./starlight-typedoc-stub.mjs', import.meta.url).href,
      shortCircuit: true,
    }
  }
  if (specifier.endsWith('.js') && context.parentURL && !context.parentURL.includes('/node_modules/')) {
    const typescript = new URL(`${specifier.slice(0, -3)}.ts`, context.parentURL)
    if (existsSync(fileURLToPath(typescript))) {
      return { url: typescript.href, shortCircuit: true }
    }
  }
  return nextResolve(specifier, context)
}
