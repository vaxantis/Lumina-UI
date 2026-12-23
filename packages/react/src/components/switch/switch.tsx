'use client'

import * as React from 'react'
import * as RadixSwitch from '@radix-ui/react-switch'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

// Geometry mirrors switch.css: track 2.75rem, thumb 1.125rem, inset 0.1875rem.
const SWITCH_THUMB_OFF = '0.1875rem'
const SWITCH_THUMB_ON = '1.4375rem'

export interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof RadixSwitch.Root> {}

export const Switch = React.forwardRef<
  React.ElementRef<typeof RadixSwitch.Root>,
  SwitchProps
>(({ className, checked, defaultChecked, onCheckedChange, ...props }, ref) => {
  const shouldReduceMotion = useReducedMotion()

  const [isChecked, setIsChecked] = React.useState(
    checked !== undefined ? checked : (defaultChecked ?? false),
  )

  React.useEffect(() => {
    if (checked !== undefined) setIsChecked(checked)
  }, [checked])

  const handleCheckedChange = (value: boolean) => {
    if (checked === undefined) setIsChecked(value)
    onCheckedChange?.(value)
  }

  const thumbX = isChecked ? SWITCH_THUMB_ON : SWITCH_THUMB_OFF

  return (
    <RadixSwitch.Root
      ref={ref}
      className={cn('lumina-switch', className)}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={handleCheckedChange}
      {...props}
    >
      <RadixSwitch.Thumb asChild>
        <motion.span
          className="lumina-switch__thumb"
          initial={false}
          animate={{ x: thumbX }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 600, damping: 36, mass: 0.7 }
          }
        />
      </RadixSwitch.Thumb>
    </RadixSwitch.Root>
  )
})

Switch.displayName = 'Switch'
