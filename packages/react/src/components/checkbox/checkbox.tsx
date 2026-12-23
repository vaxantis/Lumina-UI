'use client'

import * as React from 'react'
import * as RadixCheckbox from '@radix-ui/react-checkbox'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof RadixCheckbox.Root> {}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof RadixCheckbox.Root>,
  CheckboxProps
>(({ className, checked, defaultChecked, onCheckedChange, ...props }, ref) => {
  const shouldReduceMotion = useReducedMotion()

  // Track the state ourselves so the icon is right for uncontrolled use too,
  // e.g. defaultChecked="indeterminate".
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState(defaultChecked ?? false)
  const state = checked !== undefined ? checked : uncontrolledChecked

  const handleCheckedChange = (value: RadixCheckbox.CheckedState) => {
    if (checked === undefined) setUncontrolledChecked(value)
    onCheckedChange?.(value)
  }

  return (
    <RadixCheckbox.Root
      ref={ref}
      className={cn('lumina-checkbox', className)}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={handleCheckedChange}
      {...props}
    >
      {/* Indicator is the Radix-managed element; AnimatePresence lives inside it */}
      <RadixCheckbox.Indicator className="lumina-checkbox__indicator">
        <AnimatePresence mode="wait">
          {state === 'indeterminate' ? (
            <motion.svg
              key="indeterminate"
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.12 }}
            >
              <line x1="5" y1="12" x2="19" y2="12" />
            </motion.svg>
          ) : (
            <motion.svg
              key="check"
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.12 }}
            >
              <polyline points="20 6 9 17 4 12" />
            </motion.svg>
          )}
        </AnimatePresence>
      </RadixCheckbox.Indicator>
    </RadixCheckbox.Root>
  )
})

Checkbox.displayName = 'Checkbox'
