import { Converter } from 'typedoc'

/**
 * A TypeDoc plugin. The SDK's comments can name a task of ours, as in "(THU-384)" or "(HYP-468)", which readers cannot open: the
 * generated reference leaves it out. test/public-pages.test.ts checks the result.
 */
export function load(app) {
  app.converter.on(Converter.EVENT_CREATE_DECLARATION, (_context, reflection) => strip(reflection.comment))
  app.converter.on(Converter.EVENT_CREATE_SIGNATURE, (_context, reflection) => strip(reflection.comment))
}

function strip(comment) {
  if (comment === undefined) return
  for (const part of [...comment.summary, ...comment.blockTags.flatMap(tag => tag.content)]) {
    if (part.kind === 'text') part.text = part.text.replace(/ ?\((?:THU|HYP)-\d+\)/g, '')
  }
}
