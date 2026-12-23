<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.png" />
  <img src=".github/assets/hero-light.png" alt="The Lumina UI landing page: live switches, checkboxes, a slider and an Invite a teammate card on a dotted canvas, beside the Lumina UI wordmark." width="100%" />
</picture>

<br/><br/>

<h1>Lumina UI</h1>

<p><strong>Calm, accessible React components. Soft surfaces, one clear accent.</strong></p>

<p>
  <a href="https://github.com/vaxantis/Lumina-UI/blob/main/packages/react/package.json"><img src="https://img.shields.io/badge/version-0.1.0-16181c?style=flat-square&labelColor=16181c&color=3963e2" alt="Version 0.1.0" /></a>
  <a href="https://github.com/vaxantis/Lumina-UI/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-16181c?style=flat-square&labelColor=16181c&color=3963e2" alt="MIT License" /></a>
  <img src="https://img.shields.io/badge/TypeScript-5.6-16181c?style=flat-square&logo=typescript&logoColor=white&labelColor=16181c&color=eef0f3" alt="TypeScript 5.6" />
  <img src="https://img.shields.io/badge/React-18-16181c?style=flat-square&logo=react&logoColor=white&labelColor=16181c&color=eef0f3" alt="React 18" />
  <img src="https://img.shields.io/badge/Radix_UI-primitives-16181c?style=flat-square&labelColor=16181c&color=eef0f3" alt="Radix UI primitives" />
  <img src="https://img.shields.io/badge/contrast-WCAG_AA-16181c?style=flat-square&labelColor=16181c&color=3963e2" alt="Contrast: WCAG AA" />
</p>

<p>
  <a href="#quick-start">Quick start</a> ·
  <a href="#components">Components</a> ·
  <a href="#theming">Theming</a> ·
  <a href="#documentation">Run the docs</a> ·
  <a href="https://github.com/vaxantis/Lumina-UI/issues">Report a bug</a>
</p>

</div>

---

Lumina UI is an accessible React component library built on Radix UI primitives, with a small amount of Framer Motion where movement explains something. Every visual decision is a CSS custom property, and a CLI copies component source straight into your project.

The look is calm on purpose. White cards float on a quiet, cool-grey canvas, with generous radii and soft, diffuse shadows. One clear blue is reserved for what matters: the primary action, a checked box, a switch that's on, the selected tab, the field you're typing in. Everything else stays neutral, so when colour appears it means something.

## Table of contents

- [Why Lumina UI?](#why-lumina-ui)
- [Components](#components)
- [Installation](#installation)
- [Quick start](#quick-start)
- [CLI](#cli)
- [Theming](#theming)
- [Project structure](#project-structure)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License](#license)

---

## Why Lumina UI?

| | |
|---|---|
| **One accent, used with intent** | Blue marks the primary action and state, never decoration. Interfaces stay calm, and what is on reads at a glance. |
| **Soft surfaces** | White cards on a grey canvas, generous radii and diffuse shadows give depth without hairlines everywhere. |
| **Contrast you don't have to check** | Body text meets 4.5:1 and control edges meet 3:1 against their surface, in light and dark. The token values were validated, not eyeballed. |
| **Accessible by construction** | WAI-ARIA behaviour from Radix UI. Every control has a visible `:focus-visible` state, plus `forced-colors` and `prefers-reduced-motion` handling. |
| **Motion with a job** | A spring on the switch thumb, a sliding tab indicator, a short rise on dialogs. Under reduced motion, movement turns off or becomes a quick fade. |
| **Theme-able to the bone** | Colours in `oklch()`, plus radius, type, spacing, control heights, durations and easings, all as `--lumina-*` tokens. |
| **Light, dark, or automatic** | Follows the OS by default. Force a theme on any subtree with a class or `data-theme`, with no flash on load. |
| **Own the code** | `npx lumina-ui add button` writes the component source into your repo. |
| **Modern packaging** | ESM + CJS + `.d.ts`, tree-shakeable, one stylesheet. |

---

## Components

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/components-dark.png" />
  <img src=".github/assets/components-light.png" alt="The component catalogue: Button variants and sizes, and Input fields including an invalid state." width="100%" />
</picture>

### Form & input

| Component | Notes |
|---|---|
| `Button` | Seven variants: `default` (solid blue), `soft` (blue tint), `secondary`, `outline`, `ghost`, `destructive` and `link`. Three sizes, a `loading` state, `asChild`, and a short press animation. |
| `Input` | Focus draws a blue edge wrapped in a soft halo. `aria-invalid` turns the edge and halo red. Three sizes. |
| `Textarea` | Same field styling, resizable vertically. |
| `Label` | Pairs with any control and dims when its checkbox or switch is disabled. |
| `Checkbox` | Blue fill and a white check when checked, an indeterminate state, an animated check, and an enlarged hit area. |
| `Switch` | The track fills blue when on; a white thumb travels on a spring. The off state keeps a 3:1 edge. |
| `Select` | Matches the input trigger. The popover sits on a raised surface with groups, labels and a check on the selected item. |

### Layout & display

| Component | Notes |
|---|---|
| `Card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`. White, with a hairline, a soft shadow and a 1.25rem radius. |
| `Badge` | Rounded labels in seven variants: `default`, `soft`, `secondary`, `outline`, `success`, `warning` and `destructive`, with an optional status dot. |
| `Avatar` | Image with an initials fallback, five sizes (`xs`–`xl`). |
| `Separator` | Horizontal or vertical hairline. |
| `Progress` | Four variants: `default` (blue), `success`, `warning` and `destructive`. Omit `value` for an indeterminate sweep. |

### Overlay & navigation

| Component | Notes |
|---|---|
| `Dialog` | Modal with a softened backdrop and a short rise on open. Animates out on close. |
| `Tooltip` | A small inverted label with an optional `kbd` hint and a configurable delay. |
| `Accordion` | Single or multiple. The plus icon becomes a minus when open. |
| `Tabs` | `segmented` (default) or `underline`. The indicator slides between triggers. |

---

## Installation

Requires Node ≥ 18.

```bash
pnpm add @lumina-ui/react
```

```bash
npm install @lumina-ui/react
```

```bash
yarn add @lumina-ui/react
```

> Framer Motion and the Radix primitives install with the package. `react` and `react-dom` (18) are peer dependencies.

---

## Quick start

### 1. Import the styles

Import the stylesheet once in your app's entry point (`_app.tsx`, `layout.tsx` or `main.tsx`):

```ts
import '@lumina-ui/react/styles'
```

### 2. Pick a theme, or don't

With nothing set, Lumina UI follows the operating system's light or dark preference. To force a theme, set `data-theme` or a class on `<html>` or on any subtree:

```tsx
// app/layout.tsx (Next.js)
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body>{children}</body>
    </html>
  )
}
```

| To get | Use |
|---|---|
| Automatic (OS preference) | nothing |
| Always dark | `data-theme="dark"` or `class="lumina-dark"` |
| Always light | `data-theme="light"` or `class="lumina-light"` |

Themes scope to the element they're set on, so a dark panel can sit inside a light page.

### 3. Use a component

```tsx
import { Button } from '@lumina-ui/react'

export default function Page() {
  return (
    <>
      <Button variant="ghost">Cancel</Button>
      <Button>Send invite</Button>
    </>
  )
}
```

The default blue button is the primary action: keep it to one per view. Use `soft`, `outline` or `ghost` for everything around it.

### More examples

<details>
<summary><strong>Dialog</strong></summary>

```tsx
import {
  Button, Dialog, DialogTrigger, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from '@lumina-ui/react'

export function DeleteDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete project</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete this project?</DialogTitle>
          <DialogDescription>
            This removes every file and member. It can't be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button variant="destructive">Delete</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

</details>

<details>
<summary><strong>Tabs</strong></summary>

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@lumina-ui/react'

export function SettingsTabs() {
  return (
    <Tabs defaultValue="account" variant="segmented"> {/* or "underline" */}
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="billing">Billing</TabsTrigger>
      </TabsList>
      <TabsContent value="account">Account settings…</TabsContent>
      <TabsContent value="security">Security settings…</TabsContent>
      <TabsContent value="billing">Billing settings…</TabsContent>
    </Tabs>
  )
}
```

</details>

<details>
<summary><strong>Select</strong></summary>

```tsx
import {
  Select, SelectTrigger, SelectValue,
  SelectContent, SelectGroup, SelectLabel,
  SelectItem, SelectSeparator,
} from '@lumina-ui/react'

export function FrameworkPicker() {
  return (
    <Select>
      <SelectTrigger>
        <SelectValue placeholder="Choose a framework…" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>React</SelectLabel>
          <SelectItem value="nextjs">Next.js</SelectItem>
          <SelectItem value="remix">Remix</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>Other</SelectLabel>
          <SelectItem value="svelte">SvelteKit</SelectItem>
          <SelectItem value="astro">Astro</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
```

</details>

<details>
<summary><strong>Form with Label, Checkbox and Switch</strong></summary>

```tsx
import { Label, Checkbox, Switch } from '@lumina-ui/react'

export function NotificationForm() {
  return (
    <form style={{ display: 'grid', gap: '1rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Checkbox id="terms" />
        <Label htmlFor="terms">I agree to the terms of service</Label>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Label htmlFor="emails">Product updates</Label>
        <Switch id="emails" defaultChecked />
      </div>
    </form>
  )
}
```

</details>

<details>
<summary><strong>Progress</strong></summary>

```tsx
import { Progress } from '@lumina-ui/react'

<Progress value={64} />                   {/* blue fill */}
<Progress value={96} variant="success" /> {/* status colours */}
<Progress />                              {/* no value: indeterminate sweep */}
```

</details>

---

## CLI

The `lumina-ui` CLI copies component source into your project, so there's no black box and you own the code.

### Initialize

```bash
npx lumina-ui init
```

This writes two files into your styles folder: `lumina-tokens.css` (the same tokens the package ships) and `lumina-components.css` (the styles the CLI's components use). Import both once, tokens first, and override any token you like.

### Add a component

```bash
npx lumina-ui add button
```

Pass several names to add them at once, or list what's available:

```bash
npx lumina-ui list
```

Available: `accordion`, `button`, `checkbox`, `dialog`, `input`, `label`, `switch`, `tooltip`.

---

## Theming

Every colour, size and timing is a `--lumina-*` custom property. Override them on `:root` for the whole app, or on any element to theme a subtree.

```css
:root {
  /* Surfaces & text */
  --lumina-color-background:       oklch(0.979 0.003 260);  /* grey canvas */
  --lumina-color-surface:          oklch(1 0 0);            /* white cards */
  --lumina-color-foreground:       oklch(0.205 0.008 265);
  --lumina-color-foreground-muted: oklch(0.49 0.012 265);
  --lumina-color-border:           oklch(0.918 0.005 260);  /* hairlines */
  --lumina-color-border-strong:    oklch(0.645 0.012 262);  /* control edges, 3:1 */

  /* The one accent */
  --lumina-color-primary:            oklch(0.545 0.2 266);  /* #3963e2 */
  --lumina-color-primary-foreground: oklch(1 0 0);
  --lumina-color-primary-soft:       oklch(0.95 0.022 268); /* tints */

  /* Focus */
  --lumina-color-ring:             var(--lumina-color-primary);
  --lumina-color-ring-halo:        oklch(0.545 0.2 266 / 20%);

  /* Shape, type, motion */
  --lumina-radius-md:              0.625rem;   /* controls */
  --lumina-radius-2xl:             1.25rem;    /* cards, dialogs */
  --lumina-control-height-md:      2.5rem;
  --lumina-font-sans:              "Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif;
  --lumina-duration-normal:        200ms;
  --lumina-easing-default:         cubic-bezier(0.2, 0, 0, 1);
}
```

To use another accent, change the primary family together. Keep it dark enough for white text at 4.5:1, or set `--lumina-color-primary-foreground` to a dark colour for a light accent.

```css
:root {
  --lumina-color-primary:                 oklch(0.53 0.21 293);  /* violet */
  --lumina-color-primary-hover:           oklch(0.48 0.2 293);
  --lumina-color-primary-soft:            oklch(0.95 0.025 293);
  --lumina-color-primary-soft-foreground: oklch(0.47 0.2 293);
  --lumina-color-ring:                    oklch(0.53 0.21 293);
  --lumina-color-ring-halo:               oklch(0.53 0.21 293 / 20%);
}
```

The [theming guide](apps/docs/pages/docs/theming.mdx) has the full token reference, including the dark palette, status colours, shadows and z-index layers.

---

## Project structure

```
Lumina-UI/
├── apps/
│   └── docs/                    # Next.js + Nextra site
│       ├── pages/
│       │   ├── index.tsx        # Landing page and live component catalogue (/)
│       │   └── docs/            # MDX documentation (/docs)
│       ├── components/landing/  # Hero stage, specimens, token swatches
│       └── styles/              # Landing CSS module and Nextra theme overrides
├── packages/
│   ├── react/                   # @lumina-ui/react, the component library
│   │   ├── src/
│   │   │   ├── components/      # One folder per component, with tests
│   │   │   ├── styles/          # tokens.css, base.css and one stylesheet per component
│   │   │   └── index.ts         # Public API
│   │   └── tsup.config.ts       # ESM + CJS + styles.css + .d.ts
│   └── cli/                     # lumina-ui CLI (init, add, list)
│       ├── src/
│       └── templates/           # Component source templates
├── turbo.json
└── pnpm-workspace.yaml
```

---

## Documentation

The docs site lives in `apps/docs`. To run it locally:

```bash
git clone https://github.com/vaxantis/Lumina-UI.git
```

```bash
cd Lumina-UI && pnpm install && pnpm dev
```

Then open:

- `http://localhost:3000`: the landing page, with a live catalogue of every component and the token palette
- `http://localhost:3000/docs`: the documentation

---

## Contributing

Contributions are welcome.

### 1. Fork & clone

```bash
git clone https://github.com/your-username/Lumina-UI.git
```

```bash
cd Lumina-UI && pnpm install
```

### 2. Develop

```bash
pnpm dev     # docs site plus package builds in watch mode
```

```bash
pnpm test    # 57 tests across the component library
```

```bash
pnpm build   # full monorepo build via Turborepo
```

### 3. Add a component

Each component lives in `packages/react/src/components/<name>/`:

```
components/
└── button/
    ├── button.tsx       # Implementation
    ├── button.test.tsx  # Vitest + Testing Library
    └── index.ts         # Re-exports
```

Its stylesheet goes in `packages/react/src/styles/<name>.css`. Use tokens rather than raw values, keep the accent for actions and state, and include `:focus-visible`, `forced-colors` and `prefers-reduced-motion` rules.

### 4. Open a pull request

- One component or fix per PR
- Tests pass (`pnpm test`)
- TypeScript is clean (`pnpm lint`)
- New colours meet 4.5:1 for text and 3:1 for control edges, in both themes

### Reporting bugs

Open an issue with a minimal reproduction, the expected and actual behaviour, and your browser, OS and React version.

---

## Tech stack

| Tool | Purpose |
|---|---|
| [Radix UI](https://www.radix-ui.com/) | WAI-ARIA accessible primitives |
| [Framer Motion](https://www.framer.com/motion/) | Springs and layout animation |
| [tsup](https://tsup.egoist.dev/) | ESM + CJS + CSS bundling |
| [Turborepo](https://turbo.build/) | Monorepo build orchestration |
| [pnpm](https://pnpm.io/) | Package management |
| [Vitest](https://vitest.dev/) | Unit and component tests |
| [Nextra](https://nextra.site/) | Documentation site |
| [TypeScript](https://www.typescriptlang.org/) | Strict type safety |

---

## License

MIT © [vaxantis](https://github.com/vaxantis). See [LICENSE](LICENSE) for the full text.

<div align="center">
<br/>
<sub>Built with care · Powered by Devnest LLC</sub>
</div>
