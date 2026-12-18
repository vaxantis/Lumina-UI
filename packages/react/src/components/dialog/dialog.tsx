'use client'

import * as React from 'react'
import * as RadixDialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { overlayVariants, dialogContentVariants, fadeVariants } from '../../animations/variants'

/* ── Context ─────────────────────────────────────── */

interface DialogCtx {
  open: boolean
}

const DialogContext = React.createContext<DialogCtx>({ open: false })

/* ── Root ────────────────────────────────────────── */

export interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  modal?: boolean
  children: React.ReactNode
}

function Dialog({
  open: openProp,
  onOpenChange,
  defaultOpen = false,
  modal = true,
  children,
}: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? (openProp as boolean) : uncontrolledOpen

  const handleOpenChange = React.useCallback(
    (value: boolean) => {
      if (!isControlled) setUncontrolledOpen(value)
      onOpenChange?.(value)
    },
    [isControlled, onOpenChange],
  )

  return (
    <DialogContext.Provider value={{ open }}>
      <RadixDialog.Root open={open} onOpenChange={handleOpenChange} modal={modal}>
        {children}
      </RadixDialog.Root>
    </DialogContext.Provider>
  )
}

/* ── Trigger / Close ─────────────────────────────── */

const DialogTrigger = RadixDialog.Trigger
DialogTrigger.displayName = 'DialogTrigger'

const DialogClose = RadixDialog.Close
DialogClose.displayName = 'DialogClose'

/* ── Content (animated) ──────────────────────────── */

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  overlayClassName?: string
}

function DialogContent({
  children,
  className,
  overlayClassName,
  ...props
}: DialogContentProps) {
  const { open } = React.useContext(DialogContext)
  const shouldReduceMotion = useReducedMotion()

  const contentVars = shouldReduceMotion ? fadeVariants : dialogContentVariants

  // AnimatePresence wraps the Portal (not the other way round): Radix's Portal
  // passes a ref to each child, which AnimatePresence cannot accept. The exit
  // animations of the motion children below still run before the Portal unmounts.
  return (
    <AnimatePresence>
      {open && (
        <RadixDialog.Portal forceMount>
          <RadixDialog.Overlay
            forceMount
            asChild
            className={cn('lumina-dialog-overlay', overlayClassName)}
          >
            <motion.div
              variants={overlayVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            />
          </RadixDialog.Overlay>
          <RadixDialog.Content
            forceMount
            asChild
            className={cn('lumina-dialog-content', className)}
          >
            <motion.div
              variants={contentVars}
              initial="initial"
              animate="animate"
              exit="exit"
              {...(props as React.ComponentPropsWithoutRef<typeof motion.div>)}
            >
              {children}
            </motion.div>
          </RadixDialog.Content>
        </RadixDialog.Portal>
      )}
    </AnimatePresence>
  )
}

/* ── Sub-components ──────────────────────────────── */

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div className={cn('lumina-dialog-header', className)} {...props} />
}

export interface DialogTitleProps
  extends React.ComponentPropsWithoutRef<typeof RadixDialog.Title> {}

function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <RadixDialog.Title className={cn('lumina-dialog-title', className)} {...props} />
  )
}

export interface DialogDescriptionProps
  extends React.ComponentPropsWithoutRef<typeof RadixDialog.Description> {}

function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return (
    <RadixDialog.Description
      className={cn('lumina-dialog-description', className)}
      {...props}
    />
  )
}

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div className={cn('lumina-dialog-footer', className)} {...props} />
}

export {
  Dialog,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
}
