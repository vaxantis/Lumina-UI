import path from 'node:path'
import { existsSync } from 'node:fs'
import * as clack from '@clack/prompts'
import pc from 'picocolors'
import { writeFile, resolveProjectRoot, resolveStylesDir } from '../utils/file.js'
import { TOKENS_CSS, COMPONENTS_CSS } from '../styles.js'

export const TOKENS_FILE = 'lumina-tokens.css'
export const COMPONENTS_FILE = 'lumina-components.css'

export async function initCommand(): Promise<void> {
  clack.intro(pc.bold('Lumina UI init'))

  const root = resolveProjectRoot()
  const stylesDir = resolveStylesDir(root)

  // Tokens first, then the component styles that read them
  const files = [
    { name: TOKENS_FILE, content: TOKENS_CSS },
    { name: COMPONENTS_FILE, content: COMPONENTS_CSS },
  ]

  for (const file of files) {
    const filePath = path.join(stylesDir, file.name)
    if (existsSync(filePath)) {
      clack.log.warn(`${pc.yellow(`${file.name} already exists`)} — skipping.`)
    } else {
      await writeFile(filePath, file.content)
      clack.log.success(`Created ${pc.green(path.relative(root, filePath))}`)
    }
  }

  clack.note(
    [
      `Import both files once in your app's entry CSS, tokens first:`,
      ``,
      ...files.map(f => `  @import "./${f.name}";`),
      ``,
      `Then override any token to theme Lumina UI.`,
    ].join('\n'),
    'Next steps',
  )

  clack.outro('Done! Run lumina-ui add <component> to add components.')
}
