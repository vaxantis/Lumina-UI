import * as React from 'react'
import { Button, Checkbox, Input, Label, Switch } from '@lumina-ui/react'
import { CheckIcon, DeleteLeftIcon } from './icons'
import s from '../../styles/landing.module.css'

type InviteState = 'idle' | 'sending' | 'sent'

/** A working invite card — the dialog pattern, laid flat on the stage. */
function InviteCard() {
  const [email, setEmail] = React.useState('')
  const [state, setState] = React.useState<InviteState>('idle')
  const [error, setError] = React.useState(false)
  const timers = React.useRef<number[]>([])
  const id = React.useId()

  const clearTimers = React.useCallback(() => {
    timers.current.forEach(t => window.clearTimeout(t))
    timers.current = []
  }, [])

  React.useEffect(() => clearTimers, [clearTimers])

  function send(event: React.FormEvent) {
    event.preventDefault()
    if (state !== 'idle') return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(true)
      return
    }
    setError(false)
    setState('sending')
    timers.current.push(
      window.setTimeout(() => {
        setState('sent')
        timers.current.push(
          window.setTimeout(() => {
            setState('idle')
            setEmail('')
          }, 2200),
        )
      }, 900),
    )
  }

  function cancel() {
    clearTimers()
    setEmail('')
    setError(false)
    setState('idle')
  }

  return (
    <form className={s.inviteCard} onSubmit={send} aria-labelledby={`${id}-title`} noValidate>
      <h2 id={`${id}-title`} className={s.inviteTitle}>
        Invite a teammate
      </h2>
      <p className={s.inviteDesc} aria-live="polite">
        {state === 'sent' ? `Invite sent to ${email}.` : 'They get an email with a sign-in link.'}
      </p>
      <Label htmlFor={`${id}-email`} className={s.srOnly}>
        Work email
      </Label>
      <Input
        id={`${id}-email`}
        type="email"
        size="lg"
        placeholder="name@company.com"
        autoComplete="off"
        value={email}
        invalid={error}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={e => {
          setEmail(e.target.value)
          if (error) setError(false)
        }}
      />
      {error && (
        <p id={`${id}-error`} className={s.errorText}>
          Enter an email like name@company.com
        </p>
      )}
      <div className={s.inviteActions}>
        <Button type="button" variant="ghost" onClick={cancel}>
          Cancel
        </Button>
        <Button type="submit" loading={state === 'sending'}>
          {state === 'sent' ? (
            <>
              <CheckIcon /> Sent
            </>
          ) : (
            'Send invite'
          )}
        </Button>
      </div>
    </form>
  )
}

/** Real controls, scattered on the canvas. */
function Controls() {
  const [volume, setVolume] = React.useState(58)
  return (
    <div className={s.stageControls}>
      <Switch defaultChecked aria-label="Notifications" />
      <Switch aria-label="Auto-archive" />
      <div className={s.inline}>
        <Checkbox defaultChecked aria-label="Weekly digest" />
        <Checkbox aria-label="Product news" />
      </div>
      <input
        type="range"
        className={s.range}
        min={0}
        max={100}
        value={volume}
        aria-label="Volume"
        onChange={e => setVolume(Number(e.target.value))}
        style={{ '--pct': `${volume}%` } as React.CSSProperties}
      />
    </div>
  )
}

/** Decorative: how a menu reads in Lumina. The real one is the Select. */
function MenuSketch() {
  return (
    <div className={s.menuSketch} aria-hidden="true">
      <div className={s.menuItem}>
        Rename <kbd>R</kbd>
      </div>
      <div className={`${s.menuItem} ${s.menuItemActive}`}>
        Duplicate <kbd>⌘D</kbd>
      </div>
      <div className={s.menuItem}>
        Archive <DeleteLeftIcon />
      </div>
      <div className={s.menuSep} />
      <div className={s.menuStatus}>
        <span className={s.dot} /> Saved
      </div>
    </div>
  )
}

export function HeroStage() {
  return (
    <div className={s.stage}>
      {/* First in the DOM so the page heading precedes the card's h2; the grid places it at the bottom */}
      <h1 className={s.wordmark}>Lumina UI</h1>
      <span className={s.stageYear}>v0.1</span>
      <Controls />
      <InviteCard />
      <MenuSketch />
    </div>
  )
}
