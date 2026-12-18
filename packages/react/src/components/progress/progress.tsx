'use client'

import * as React from 'react'
import * as RadixProgress from '@radix-ui/react-progress'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export type ProgressVariant = 'default' | 'lumen' | 'success' | 'warning' | 'destructive'

export interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof RadixProgress.Root> {
  variant?: ProgressVariant
}

export const Progress = React.forwardRef<
  React.ElementRef<typeof RadixProgress.Root>,
  ProgressProps
>(({ value, max = 100, variant = 'default', className, ...props }, ref) => {
  const shouldReduceMotion = useReducedMotion()
  const isIndeterminate = value == null
  const pct = isIndeterminate ? 0 : (Math.min(Math.max(value, 0), max) / max) * 100

  return (
    <RadixProgress.Root
      ref={ref}
      value={value}
      max={max}
      className={cn('lumina-progress', `lumina-progress--${variant}`, className)}
      {...props}
    >
      {isIndeterminate ? (
        <RadixProgress.Indicator className="lumina-progress__indicator" />
      ) : (
        <RadixProgress.Indicator asChild>
          {/* Translate rather than scale so the rounded end keeps its shape */}
          <motion.div
            className="lumina-progress__indicator"
            initial={shouldReduceMotion ? false : { x: '-100%' }}
            animate={{ x: `${pct - 100}%` }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
            }
          />
        </RadixProgress.Indicator>
      )}
    </RadixProgress.Root>
  )
})

Progress.displayName = 'Progress'
