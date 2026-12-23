// The stylesheets behind the CLI's components, inlined from @lumina-ui/react at
// build time so `lumina-ui init` always writes the same CSS the package ships.
import base from '../../react/src/styles/base.css'
import button from '../../react/src/styles/button.css'
import input from '../../react/src/styles/input.css'
import label from '../../react/src/styles/label.css'
import checkbox from '../../react/src/styles/checkbox.css'
import switchCss from '../../react/src/styles/switch.css'
import dialog from '../../react/src/styles/dialog.css'
import tooltip from '../../react/src/styles/tooltip.css'
import accordion from '../../react/src/styles/accordion.css'
import tokens from '../../react/src/styles/tokens.css'

export const TOKENS_CSS = tokens

export const COMPONENTS_CSS = [
  '/* Lumina UI component styles. Requires lumina-tokens.css. */\n',
  base,
  button,
  input,
  label,
  checkbox,
  switchCss,
  dialog,
  tooltip,
  accordion,
].join('\n')
