import path from 'node:path'
import { existsSync } from 'node:fs'
import * as clack from '@clack/prompts'
import pc from 'picocolors'
import { writeFile, resolveProjectRoot, resolveStylesDir } from '../utils/file.js'
import tokensCss from '../../../react/src/styles/tokens.css'

// The library's tokens, inlined at build time so `init` always matches @lumina-ui/react.
const TOKENS_CSS = tokensCss

export async function initCommand(): Promise<void> {
  clack.intro(pc.bold('Lumina UI init'))

  const root = resolveProjectRoot()
  const stylesDir = resolveStylesDir(root)
  const tokensPath = path.join(stylesDir, 'lumina-tokens.css')

  if (existsSync(tokensPath)) {
    clack.log.warn(`${pc.yellow('lumina-tokens.css already exists')} — skipping.`)
  } else {
    await writeFile(tokensPath, TOKENS_CSS)
    clack.log.success(`Created ${pc.green(path.relative(root, tokensPath))}`)
  }

  clack.note(
    [
      `Import the tokens once in your app's entry CSS:`,
      ``,
      `  @import "./${path.relative(stylesDir, tokensPath).replace(/\\/g, '/')}";`,
      ``,
      `Then override any token to theme Lumina UI.`,
    ].join('\n'),
    'Next steps',
  )

  clack.outro('Done! Run lumina-ui add <component> to add components.')
}
