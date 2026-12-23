import * as React from 'react'
import Link from 'next/link'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
  Progress,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@lumina-ui/react'
import { ArrowRightIcon, CheckIcon, CopyIcon, MinusIcon, PlusIcon, TrashIcon } from './icons'
import s from '../../styles/landing.module.css'

/* ── Frame ─────────────────────────────────────────── */

interface SpecimenProps {
  num: string
  name: string
  description: string
  imports: string
  docs?: string
  children: React.ReactNode
}

function Specimen({ num, name, description, imports, docs, children }: SpecimenProps) {
  const id = name.toLowerCase().replace(/[^a-z]+/g, '-')
  return (
    <article className={s.specimen} aria-labelledby={`spec-${id}`}>
      <div className={s.specMeta}>
        <span className={s.specNum}>{num}</span>
        <h3 id={`spec-${id}`} className={s.specName}>
          {name}
        </h3>
        <p className={s.specDesc}>{description}</p>
        <code className={s.specImport}>
          import {'{ '}
          <b>{imports}</b>
          {' }'}
        </code>
        {docs && (
          <Button asChild variant="link" className={s.specLink}>
            <Link href={docs}>Read the docs</Link>
          </Button>
        )}
      </div>
      <div className={s.canvas}>{children}</div>
    </article>
  )
}

function RowLabel({ children }: { children: React.ReactNode }) {
  return <span className={s.rowLabel}>{children}</span>
}

/* ── 01 Button ─────────────────────────────────────── */

function ButtonSpecimen() {
  const [loading, setLoading] = React.useState(false)
  return (
    <div className={s.canvasGrid}>
      <div>
        <RowLabel>variant</RowLabel>
        <div className={s.row}>
          <Button>Default</Button>
          <Button variant="soft">Soft</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
      </div>
      <div>
        <RowLabel>size · state</RowLabel>
        <div className={s.row}>
          <Button size="sm" variant="outline">Small</Button>
          <Button size="md" variant="outline">Medium</Button>
          <Button size="lg" variant="outline">Large</Button>
          <Button
            loading={loading}
            onClick={() => {
              setLoading(true)
              window.setTimeout(() => setLoading(false), 1600)
            }}
          >
            {loading ? 'Publishing' : 'Publish'}
            {!loading && <ArrowRightIcon />}
          </Button>
          <Button variant="outline" disabled>
            Disabled
          </Button>
        </div>
      </div>
    </div>
  )
}

/* ── 02 Input ──────────────────────────────────────── */

function InputSpecimen() {
  const [email, setEmail] = React.useState('ada@studio')
  const invalid = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  return (
    <div className={s.canvasSplit}>
      <div className={s.stack}>
        <div className={s.field}>
          <Label htmlFor="sp-name">Full name</Label>
          <Input id="sp-name" placeholder="Ada Mensah" />
        </div>
        <div className={s.field}>
          <Label htmlFor="sp-email">Email</Label>
          <Input
            id="sp-email"
            type="email"
            value={email}
            invalid={invalid}
            aria-describedby="sp-email-msg"
            onChange={e => setEmail(e.target.value)}
          />
          {invalid ? (
            <p id="sp-email-msg" className={s.errorText}>
              Add a domain, like studio.dev
            </p>
          ) : (
            <p id="sp-email-msg" className={s.hint}>
              Looks good.
            </p>
          )}
        </div>
      </div>
      <div className={s.stack}>
        <div className={s.field}>
          <Label htmlFor="sp-note">Note</Label>
          <Textarea id="sp-note" placeholder="Write something worth keeping…" rows={4} />
        </div>
        <div className={s.row}>
          <Input size="sm" placeholder="Small" aria-label="Small input" />
          <Input size="lg" placeholder="Large" aria-label="Large input" />
        </div>
      </div>
    </div>
  )
}

/* ── 03 Checkbox & Switch ──────────────────────────── */

function ToggleSpecimen() {
  const [tasks, setTasks] = React.useState({ tokens: true, docs: true, tests: false })
  const all = Object.values(tasks).every(Boolean)
  const some = Object.values(tasks).some(Boolean)
  const parent: boolean | 'indeterminate' = all ? true : some ? 'indeterminate' : false

  return (
    <div className={s.canvasSplit}>
      <div className={s.stack}>
        <RowLabel>checkbox</RowLabel>
        <div className={s.check}>
          <Checkbox
            id="sp-all"
            checked={parent}
            onCheckedChange={v => {
              const next = v === true
              setTasks({ tokens: next, docs: next, tests: next })
            }}
          />
          <Label htmlFor="sp-all">Release checklist</Label>
        </div>
        {(
          [
            ['tokens', 'Tokens reviewed'],
            ['docs', 'Docs updated'],
            ['tests', 'Tests passing'],
          ] as const
        ).map(([key, label]) => (
          <div key={key} className={s.check} style={{ paddingLeft: '1.75rem' }}>
            <Checkbox
              id={`sp-${key}`}
              checked={tasks[key]}
              onCheckedChange={v => setTasks(t => ({ ...t, [key]: v === true }))}
            />
            <Label htmlFor={`sp-${key}`}>{label}</Label>
          </div>
        ))}
        <div className={s.check}>
          <Checkbox id="sp-locked" disabled defaultChecked />
          <Label htmlFor="sp-locked">Locked by admin</Label>
        </div>
      </div>
      <div className={s.stack}>
        <RowLabel>switch</RowLabel>
        {[
          { id: 'sp-sync', label: 'Sync across devices', on: true },
          { id: 'sp-beta', label: 'Beta features', on: false },
          { id: 'sp-sound', label: 'Sounds', on: true },
        ].map(row => (
          <div key={row.id} className={s.toggleRow}>
            <Label htmlFor={row.id}>{row.label}</Label>
            <Switch id={row.id} defaultChecked={row.on} />
          </div>
        ))}
        <div className={s.toggleRow}>
          <Label htmlFor="sp-sso">Single sign-on</Label>
          <Switch id="sp-sso" disabled />
        </div>
      </div>
    </div>
  )
}

/* ── 04 Select ─────────────────────────────────────── */

function SelectSpecimen() {
  return (
    <div className={s.canvasSplit}>
      <div className={s.field}>
        <Label htmlFor="sp-framework">Framework</Label>
        <Select>
          <SelectTrigger id="sp-framework">
            <SelectValue placeholder="Choose a framework…" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>React</SelectLabel>
              <SelectItem value="next">Next.js</SelectItem>
              <SelectItem value="react-router">React Router</SelectItem>
              <SelectItem value="vite">Vite</SelectItem>
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>Elsewhere</SelectLabel>
              <SelectItem value="astro">Astro</SelectItem>
              <SelectItem value="svelte" disabled>
                SvelteKit
              </SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      <div className={s.field}>
        <Label htmlFor="sp-tz">Timezone</Label>
        <Select defaultValue="lis">
          <SelectTrigger id="sp-tz">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sfo">San Francisco · UTC−8</SelectItem>
            <SelectItem value="nyc">New York · UTC−5</SelectItem>
            <SelectItem value="lis">Lisbon · UTC+0</SelectItem>
            <SelectItem value="ber">Berlin · UTC+1</SelectItem>
            <SelectItem value="tyo">Tokyo · UTC+9</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}

/* ── 05 Tabs ───────────────────────────────────────── */

function TabsSpecimen() {
  return (
    <div className={s.canvasGrid}>
      <div>
        <RowLabel>variant=&quot;segmented&quot;</RowLabel>
        <Tabs defaultValue="week">
          <TabsList aria-label="Range">
            <TabsTrigger value="day">Day</TabsTrigger>
            <TabsTrigger value="week">Week</TabsTrigger>
            <TabsTrigger value="month">Month</TabsTrigger>
            <TabsTrigger value="year" disabled>
              Year
            </TabsTrigger>
          </TabsList>
          <TabsContent value="day">
            <p className={s.hint}>4 sessions today, 38 minutes on average.</p>
          </TabsContent>
          <TabsContent value="week">
            <p className={s.hint}>31 sessions this week, up 12% on last week.</p>
          </TabsContent>
          <TabsContent value="month">
            <p className={s.hint}>118 sessions this month across 9 projects.</p>
          </TabsContent>
        </Tabs>
      </div>
      <div>
        <RowLabel>variant=&quot;underline&quot;</RowLabel>
        <Tabs defaultValue="overview" variant="underline">
          <TabsList aria-label="Project">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <p className={s.hint}>Three deploys today. Everything is green.</p>
          </TabsContent>
          <TabsContent value="activity">
            <p className={s.hint}>Kai merged #214 and opened #215.</p>
          </TabsContent>
          <TabsContent value="settings">
            <p className={s.hint}>Production branch: main.</p>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

/* ── 06 Dialog ─────────────────────────────────────── */

function DialogSpecimen() {
  return (
    <div className={s.row}>
      <Dialog>
        <DialogTrigger asChild>
          <Button variant="outline">Rename project</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename project</DialogTitle>
            <DialogDescription>This changes the name everywhere, including shared links.</DialogDescription>
          </DialogHeader>
          <div className={s.field}>
            <Label htmlFor="dlg-name">Project name</Label>
            <Input id="dlg-name" defaultValue="Northwind" />
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="ghost">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Save</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button variant="destructive">
            <TrashIcon /> Delete workspace
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Studio North?</DialogTitle>
            <DialogDescription>
              All projects, files and history are removed for every member. This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Keep workspace</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button variant="destructive">Delete</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <span className={s.hint}>
        Focus is trapped; <kbd className={s.kbd}>Esc</kbd> closes.
      </span>
    </div>
  )
}

/* ── 07 Tooltip ────────────────────────────────────── */

function TooltipSpecimen() {
  const [copied, setCopied] = React.useState(false)
  return (
    <div className={s.row}>
      {/* Radix closes a tooltip on click; hold it open while it confirms the copy */}
      <Tooltip open={copied ? true : undefined}>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            aria-label="Copy link"
            onClick={() => {
              setCopied(true)
              window.setTimeout(() => setCopied(false), 1400)
            }}
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{copied ? 'Copied' : 'Copy link'}</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="sm">
            Share
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Copy a public link <kbd>⌘ L</kbd>
        </TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="sm">
            Bottom
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Placed on any side</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="sm">
            Long label
          </Button>
        </TooltipTrigger>
        <TooltipContent>Tooltips wrap at 18rem so longer explanations stay readable.</TooltipContent>
      </Tooltip>
    </div>
  )
}

/* ── 08 Accordion ──────────────────────────────────── */

const faq = [
  {
    q: 'Why only one accent colour?',
    a: 'Because colour should mean something. Neutrals draw the interface; blue marks the primary action and whatever is on, checked, selected or focused. When the accent appears, it is telling you something.',
  },
  {
    q: 'Is it accessible?',
    a: 'Behaviour comes from Radix primitives: focus management, keyboard support and ARIA. Text meets 4.5:1, control edges meet 3:1, and every component has forced-colors and reduced-motion styles.',
  },
  {
    q: 'Can I restyle it?',
    a: 'Every decision is a CSS custom property. Override the tokens globally, or scope a theme to any subtree with .lumina-dark or .lumina-light.',
  },
  {
    q: 'Package or CLI?',
    a: 'Both. Install @lumina-ui/react, or run npx lumina-ui add to copy the source into your project and own it outright.',
  },
]

function AccordionSpecimen() {
  return (
    <Card style={{ boxShadow: 'none' }}>
      <Accordion type="single" collapsible defaultValue="q0">
        {faq.map((item, i) => (
          <AccordionItem key={item.q} value={`q${i}`}>
            <AccordionTrigger>{item.q}</AccordionTrigger>
            <AccordionContent>{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Card>
  )
}

/* ── 09 Badge ──────────────────────────────────────── */

function BadgeSpecimen() {
  return (
    <div className={s.canvasGrid}>
      <div>
        <RowLabel>variant</RowLabel>
        <div className={s.row}>
          <Badge>Default</Badge>
          <Badge variant="soft">Soft</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </div>
      <div>
        <RowLabel>in use</RowLabel>
        <div className={s.row}>
          <Badge variant="success">
            <span className="lumina-badge__dot" /> Operational
          </Badge>
          <Badge variant="warning">
            <span className="lumina-badge__dot" /> Degraded
          </Badge>
          <Badge variant="destructive">
            <span className="lumina-badge__dot" /> Outage
          </Badge>
          <Badge variant="outline">v0.1.0</Badge>
          <Badge variant="soft">New</Badge>
          <Badge variant="secondary">12 open</Badge>
        </div>
      </div>
    </div>
  )
}

/* ── 10 Card ───────────────────────────────────────── */

function CardSpecimen() {
  const plans = [
    {
      name: 'Studio',
      blurb: 'For one person shipping side projects.',
      price: '$0',
      features: ['3 projects', 'Community support', 'All components'],
      cta: <Button variant="outline" className={s.fullWidth}>Start free</Button>,
    },
    {
      name: 'Team',
      blurb: 'For teams with a design system to keep.',
      price: '$24',
      features: ['Unlimited projects', 'Theme builder', 'Priority support'],
      cta: <Button className={s.fullWidth}>Upgrade to Team</Button>,
      featured: true,
    },
  ]

  return (
    <div className={s.priceGrid}>
      {plans.map(plan => (
        <Card key={plan.name} className={plan.featured ? s.featured : undefined}>
          <CardHeader>
            <div className={s.panelHead}>
              <CardTitle>{plan.name}</CardTitle>
              {plan.featured && <Badge variant="soft">Popular</Badge>}
            </div>
            <CardDescription>{plan.blurb}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className={s.price}>
              {plan.price}
              <small>/ month</small>
            </p>
            <Separator />
            <ul className={s.features} style={{ marginTop: '1rem' }}>
              {plan.features.map(f => (
                <li key={f}>
                  <CheckIcon /> {f}
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>{plan.cta}</CardFooter>
        </Card>
      ))}
    </div>
  )
}

/* ── 11 Avatar ─────────────────────────────────────── */

function AvatarSpecimen() {
  return (
    <div className={s.canvasGrid}>
      <div>
        <RowLabel>size</RowLabel>
        <div className={s.row} style={{ alignItems: 'flex-end', gap: '1rem' }}>
          {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map(size => (
            <Avatar key={size} size={size}>
              <AvatarFallback>AM</AvatarFallback>
            </Avatar>
          ))}
        </div>
      </div>
      <div>
        <RowLabel>stack · image · initials</RowLabel>
        <div className={s.row} style={{ gap: '1.5rem' }}>
          <div className={s.avatarStack}>
            {['AM', 'KT', 'RV', 'JO'].map(i => (
              <Avatar key={i}>
                <AvatarFallback>{i}</AvatarFallback>
              </Avatar>
            ))}
            <Avatar>
              <AvatarFallback>+8</AvatarFallback>
            </Avatar>
          </div>
          <Avatar size="lg">
            <AvatarImage src="/avatar-portrait.svg" alt="Portrait of Ada Mensah" />
            <AvatarFallback delayMs={300}>AM</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>LU</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </div>
  )
}

/* ── 12 Progress ───────────────────────────────────── */

function ProgressSpecimen() {
  const [value, setValue] = React.useState(64)
  return (
    <div className={s.canvasSplit}>
      <div className={s.stack}>
        {(
          [
            ['Uploading assets', value, 'default'],
            ['Tests passing', 96, 'success'],
            ['Error budget', 38, 'warning'],
            ['Quota exceeded', 100, 'destructive'],
          ] as const
        ).map(([label, v, variant]) => (
          <div key={label} className={s.progressRow}>
            <div className={s.progressMeta}>
              <span>{label}</span>
              <b>{v}%</b>
            </div>
            <Progress value={v} variant={variant} aria-label={label} />
          </div>
        ))}
      </div>
      <div className={s.stack}>
        <div className={s.progressRow}>
          <div className={s.progressMeta}>
            <span>Indeterminate</span>
            <b>—</b>
          </div>
          <Progress aria-label="Preparing export" />
        </div>
        <div className={s.stepper}>
          <Button
            size="sm"
            variant="outline"
            aria-label="Decrease"
            onClick={() => setValue(v => Math.max(0, v - 8))}
          >
            <MinusIcon />
          </Button>
          <output aria-live="polite">{value}%</output>
          <Button
            size="sm"
            variant="outline"
            aria-label="Increase"
            onClick={() => setValue(v => Math.min(100, v + 8))}
          >
            <PlusIcon />
          </Button>
        </div>
        <p className={s.hint}>The first bar follows the stepper. It slides rather than scales, so the rounded end keeps its shape.</p>
      </div>
    </div>
  )
}

/* ── Catalog ───────────────────────────────────────── */

export function Specimens() {
  return (
    <div>
      <Specimen num="01" name="Button" imports="Button" docs="/docs/button"
        description="Seven variants, three sizes, a loading state and asChild for links. The blue default is the primary action — keep it to one per view.">
        <ButtonSpecimen />
      </Specimen>
      <Specimen num="02" name="Input" imports="Input, Textarea, Label" docs="/docs/input"
        description="Fields focus with a blue edge and a soft halo. Edges meet 3:1 contrast; invalid fields say so in colour and text.">
        <InputSpecimen />
      </Specimen>
      <Specimen num="03" name="Checkbox & Switch" imports="Checkbox, Switch" docs="/docs/checkbox"
        description="On means blue. Checked boxes and active switches fill with the accent; off states keep a 3:1 edge so they never disappear.">
        <ToggleSpecimen />
      </Specimen>
      <Specimen num="04" name="Select" imports="Select, SelectTrigger, SelectContent, SelectItem"
        description="A listbox with groups, labels, separators and disabled options. Full keyboard support and typeahead from Radix.">
        <SelectSpecimen />
      </Specimen>
      <Specimen num="05" name="Tabs" imports="Tabs, TabsList, TabsTrigger, TabsContent"
        description="A sliding indicator follows the selection with spring physics. Choose a segmented control or an underline.">
        <TabsSpecimen />
      </Specimen>
      <Specimen num="06" name="Dialog" imports="Dialog, DialogContent, DialogTitle" docs="/docs/dialog"
        description="Rises into place and leaves faster than it arrived. Focus trap, scroll lock and Esc-to-close are built in.">
        <DialogSpecimen />
      </Specimen>
      <Specimen num="07" name="Tooltip" imports="Tooltip, TooltipTrigger, TooltipContent" docs="/docs/tooltip"
        description="Small inverted labels that open on hover and on keyboard focus, with room for a keyboard hint.">
        <TooltipSpecimen />
      </Specimen>
      <Specimen num="08" name="Accordion" imports="Accordion, AccordionItem" docs="/docs/accordion"
        description="Hairline-separated sections with an animated height. The plus folds into a minus as a section opens.">
        <AccordionSpecimen />
      </Specimen>
      <Specimen num="09" name="Badge" imports="Badge"
        description="Rounded labels for status and counts. Soft and status variants use tinted fills with text that still meets 4.5:1.">
        <BadgeSpecimen />
      </Specimen>
      <Specimen num="10" name="Card" imports="Card, CardHeader, CardContent, CardFooter"
        description="White surfaces with a hairline, a soft shadow and generous radius. Compose with Separator for rules.">
        <CardSpecimen />
      </Specimen>
      <Specimen num="11" name="Avatar" imports="Avatar, AvatarImage, AvatarFallback"
        description="Five sizes. Images get a hairline so photos never bleed into the page; when an image fails, initials take its place.">
        <AvatarSpecimen />
      </Specimen>
      <Specimen num="12" name="Progress" imports="Progress"
        description="Determinate and indeterminate bars in the accent and three status colours. Values are exposed to assistive tech.">
        <ProgressSpecimen />
      </Specimen>
    </div>
  )
}
