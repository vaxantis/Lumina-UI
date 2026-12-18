import * as React from 'react'
import {
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@lumina-ui/react'
import s from '../../styles/landing.module.css'

const members = [
  { initials: 'AM', name: 'Ada Mensah', email: 'ada@studio.dev', role: 'Owner' },
  { initials: 'KT', name: 'Kai Tanaka', email: 'kai@studio.dev', role: 'Editor' },
  { initials: 'RV', name: 'Rosa Vidal', email: 'rosa@studio.dev', role: 'Invited' },
]

/** A small, fully working settings screen assembled from Lumina parts. */
export function HeroPanel() {
  const [saved, setSaved] = React.useState(false)
  const [saving, setSaving] = React.useState(false)
  const [digest, setDigest] = React.useState(true)
  const [mentions, setMentions] = React.useState(true)
  const [marketing, setMarketing] = React.useState(false)

  function save() {
    setSaving(true)
    setSaved(false)
    window.setTimeout(() => {
      setSaving(false)
      setSaved(true)
    }, 1100)
  }

  return (
    <div className={s.stage}>
      <div className={s.stageLabel}>
        <span className={s.eyebrow}>
          <span className={s.lampDot} /> Live — click around
        </span>
        <span className={`${s.eyebrow} ${s.legend}`}>
          <span>
            <i className={s.swatchInk} /> ink
          </span>
          <span>
            <i className={s.swatchLumen} /> lumen
          </span>
        </span>
      </div>

      <Card className={s.panel}>
        <CardHeader>
          <div className={s.panelHead}>
            <CardTitle>Workspace settings</CardTitle>
            {saved ? (
              <Badge variant="success">
                <span className="lumina-badge__dot" /> Saved
              </Badge>
            ) : (
              <Badge variant="secondary">Draft</Badge>
            )}
          </div>
          <CardDescription>Changes apply to everyone in Studio North.</CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="general">
            <TabsList aria-label="Settings sections">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
              <TabsTrigger value="members">Members</TabsTrigger>
            </TabsList>

            <TabsContent value="general">
              <div className={s.panelBody}>
                <div className={s.field}>
                  <Label htmlFor="hp-name">Workspace name</Label>
                  <Input id="hp-name" defaultValue="Studio North" onChange={() => setSaved(false)} />
                </div>
                <div className={s.fieldRow}>
                  <div className={s.field}>
                    <Label htmlFor="hp-region">Region</Label>
                    <Select defaultValue="eu" onValueChange={() => setSaved(false)}>
                      <SelectTrigger id="hp-region">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="eu">Frankfurt</SelectItem>
                        <SelectItem value="us">Virginia</SelectItem>
                        <SelectItem value="ap">Singapore</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className={s.field}>
                    <Label htmlFor="hp-slug">URL</Label>
                    <Input id="hp-slug" defaultValue="north" onChange={() => setSaved(false)} />
                  </div>
                </div>
                <p className={s.hint}>Your workspace lives at lumina.app/north.</p>
              </div>
            </TabsContent>

            <TabsContent value="alerts">
              <div className={s.panelBody}>
                {[
                  { id: 'hp-digest', label: 'Weekly digest', hint: 'A Monday summary of activity.', on: digest, set: setDigest },
                  { id: 'hp-mentions', label: 'Mentions', hint: 'When someone @mentions you.', on: mentions, set: setMentions },
                  { id: 'hp-marketing', label: 'Product news', hint: 'A few times a year, no more.', on: marketing, set: setMarketing },
                ].map(row => (
                  <div key={row.id} className={s.toggleRow}>
                    <div className={s.toggleText}>
                      <Label htmlFor={row.id}>{row.label}</Label>
                      <p className={s.hint}>{row.hint}</p>
                    </div>
                    <Switch
                      id={row.id}
                      checked={row.on}
                      onCheckedChange={v => {
                        row.set(v)
                        setSaved(false)
                      }}
                    />
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="members">
              <div className={s.panelBody}>
                <div>
                  {members.map(m => (
                    <div key={m.email} className={s.memberRow}>
                      <Avatar size="sm">
                        <AvatarFallback>{m.initials}</AvatarFallback>
                      </Avatar>
                      <div className={s.memberName}>
                        {m.name}
                        <span>{m.email}</span>
                      </div>
                      <Badge variant={m.role === 'Owner' ? 'default' : m.role === 'Invited' ? 'outline' : 'secondary'}>
                        {m.role}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>

        <CardFooter className={s.panelFoot}>
          <Button variant="ghost" size="sm" onClick={() => setSaved(false)}>
            Discard
          </Button>
          <Button variant="accent" size="sm" loading={saving} onClick={save}>
            {saving ? 'Saving' : 'Save changes'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
