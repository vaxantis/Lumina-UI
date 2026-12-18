'use client'

import * as React from 'react'
import * as RadixTabs from '@radix-ui/react-tabs'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export type TabsVariant = 'segmented' | 'underline'

interface TabsCtx {
  value: string | undefined
  variant: TabsVariant
  indicatorId: string
}

const TabsContext = React.createContext<TabsCtx>({
  value: undefined,
  variant: 'segmented',
  indicatorId: 'lumina-tabs-indicator',
})

/* ── Root ────────────────────────────────────────── */

export interface TabsProps
  extends React.ComponentPropsWithoutRef<typeof RadixTabs.Root> {
  /** `segmented` draws a sliding thumb; `underline` draws a sliding rule. */
  variant?: TabsVariant
}

export const Tabs = React.forwardRef<
  React.ElementRef<typeof RadixTabs.Root>,
  TabsProps
>(
  (
    {
      className,
      variant = 'segmented',
      value: valueProp,
      defaultValue,
      onValueChange,
      ...props
    },
    ref,
  ) => {
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
    const isControlled = valueProp !== undefined
    const value = isControlled ? valueProp : uncontrolledValue
    const indicatorId = `lumina-tabs-${React.useId()}`

    const handleValueChange = React.useCallback(
      (next: string) => {
        if (!isControlled) setUncontrolledValue(next)
        onValueChange?.(next)
      },
      [isControlled, onValueChange],
    )

    return (
      <TabsContext.Provider value={{ value, variant, indicatorId }}>
        <RadixTabs.Root
          ref={ref}
          value={value}
          onValueChange={handleValueChange}
          data-variant={variant}
          className={cn('lumina-tabs', className)}
          {...props}
        />
      </TabsContext.Provider>
    )
  },
)
Tabs.displayName = 'Tabs'

/* ── List ────────────────────────────────────────── */

export interface TabsListProps
  extends React.ComponentPropsWithoutRef<typeof RadixTabs.List> {}

export const TabsList = React.forwardRef<
  React.ElementRef<typeof RadixTabs.List>,
  TabsListProps
>(({ className, ...props }, ref) => {
  const { variant } = React.useContext(TabsContext)
  return (
    <RadixTabs.List
      ref={ref}
      className={cn('lumina-tabs__list', `lumina-tabs__list--${variant}`, className)}
      {...props}
    />
  )
})
TabsList.displayName = 'TabsList'

/* ── Trigger (owns the sliding indicator) ────────── */

export interface TabsTriggerProps
  extends React.ComponentPropsWithoutRef<typeof RadixTabs.Trigger> {}

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof RadixTabs.Trigger>,
  TabsTriggerProps
>(({ className, children, value, asChild, ...props }, ref) => {
  const ctx = React.useContext(TabsContext)
  const shouldReduceMotion = useReducedMotion()
  const isActive = ctx.value === value

  return (
    <RadixTabs.Trigger
      ref={ref}
      value={value}
      asChild={asChild}
      className={cn('lumina-tabs__trigger', className)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          {isActive && (
            <motion.span
              layoutId={ctx.indicatorId}
              className="lumina-tabs__indicator"
              aria-hidden="true"
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 520, damping: 42, mass: 0.9 }
              }
            />
          )}
          <span className="lumina-tabs__label">{children}</span>
        </>
      )}
    </RadixTabs.Trigger>
  )
})
TabsTrigger.displayName = 'TabsTrigger'

/* ── Content ─────────────────────────────────────── */

export interface TabsContentProps
  extends React.ComponentPropsWithoutRef<typeof RadixTabs.Content> {}

export const TabsContent = React.forwardRef<
  React.ElementRef<typeof RadixTabs.Content>,
  TabsContentProps
>(({ className, children, ...props }, ref) => {
  const shouldReduceMotion = useReducedMotion()

  return (
    <RadixTabs.Content
      ref={ref}
      className={cn('lumina-tabs__content', className)}
      {...props}
    >
      <motion.div
        key={props.value}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </RadixTabs.Content>
  )
})
TabsContent.displayName = 'TabsContent'
