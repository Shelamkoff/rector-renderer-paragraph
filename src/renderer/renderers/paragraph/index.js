// @ts-check
import { paragraphDataSchema } from '@shelamkoff/rector-model/shared/blockSchemas/paragraph.js'
import { registerBundledRendererStyle } from '@shelamkoff/rector-model/renderer/bundledStyles.js'

const styles = registerBundledRendererStyle(new URL('./styles.css?no-inline', import.meta.url).href)

/**
 * Paragraph block renderer for the Rector document format.
 * @param {string} classPrefix
 * @param {Record<string, import('@shelamkoff/rector-model/shared/localeTypes.js').LocaleValue>} _locale
 * @returns {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').BlockRendererDefinition<import('@shelamkoff/rector-model/shared/blockDataTypes.js').ParagraphBlock>}
 */
export function createParagraphRenderer(classPrefix, _locale) {
  return {
    type: 'paragraph',
    schema: paragraphDataSchema,
    styles: [styles],

    /**
     * @param {import('@shelamkoff/rector-model/shared/blockDataTypes.js').ParagraphBlock} block
     * @param {import('@shelamkoff/rector-model/renderer/runtimeTypes.js').InlineParser} parseInline
     * @returns {HTMLElement}
     */
    render(block, parseInline, context = { ownerDocument: globalThis.document }) {
      const p = context.ownerDocument.createElement('p')
      p.className = `${classPrefix}-paragraph`
      const { text } = block.data
      p.appendChild(parseInline(text))
      return p
    },
  }
}
