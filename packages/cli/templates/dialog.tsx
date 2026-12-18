'use client'

import * as React from 'react'
import * as RadixDialog from '@radix-ui/react-dialog'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { clsx } from 'clsx'

const DialogContext = React.createContext<{ open: boolean }>({ open: false })

export interface DialogProps {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  defaultOpen?: boolean
  modal?: boolean
  children: React.ReactNode
}

export function Dialog({ open: openProp, onOpenChange, defaultOpen = false, modal = true, children }: DialogProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = openProp !== undefined
  const open = isControlled ? (openProp as boolean) : uncontrolledOpen
  const handleOpenChange = React.useCallback((value: boolean) => {
    if (!isControlled) setUncontrolledOpen(value)
    onOpenChange?.(value)
  }, [isControlled, onOpenChange])
  return (
    <DialogContext.Provider value={{ open }}>
      <RadixDialog.Root open={open} onOpenChange={handleOpenChange} modal={modal}>{children}</RadixDialog.Root>
    </DialogContext.Provider>
  )
}

export const DialogTrigger = RadixDialog.Trigger
export const DialogClose = RadixDialog.Close

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {
  overlayClassName?: string
}

export function DialogContent({ children, className, overlayClassName, ...props }: DialogContentProps) {
  const { open } = React.useContext(DialogContext)
  const shouldReduceMotion = useReducedMotion()
  const contentVars = shouldReduceMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1, transition: { duration: 0.16 } },
        exit: { opacity: 0, transition: { duration: 0.12 } },
      }
    : {
        initial: { opacity: 0, y: 12, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] } },
        exit: { opacity: 0, y: 6, scale: 0.99, transition: { duration: 0.14, ease: [0.7, 0, 0.84, 0] } },
      }
  // AnimatePresence wraps the Portal: Radix's Portal passes a ref to each child,
  // which AnimatePresence cannot accept. Exit animations below still run.
  return (
    <AnimatePresence>
      {open && (
        <RadixDialog.Portal forceMount>
          <RadixDialog.Overlay asChild forceMount>
            <motion.div className={clsx('lumina-dialog-overlay', overlayClassName)}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }} />
          </RadixDialog.Overlay>
          <RadixDialog.Content asChild forceMount>
            <motion.div className={clsx('lumina-dialog-content', className)}
              variants={contentVars} initial="initial" animate="animate" exit="exit"
              {...(props as React.ComponentPropsWithoutRef<typeof motion.div>)}>
              {children}
            </motion.div>
          </RadixDialog.Content>
        </RadixDialog.Portal>
      )}
    </AnimatePresence>
  )
}

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx('lumina-dialog-header', className)} {...props} />
}
export function DialogTitle({ className, ...props }: React.ComponentPropsWithoutRef<typeof RadixDialog.Title>) {
  return <RadixDialog.Title className={clsx('lumina-dialog-title', className)} {...props} />
}
export function DialogDescription({ className, ...props }: React.ComponentPropsWithoutRef<typeof RadixDialog.Description>) {
  return <RadixDialog.Description className={clsx('lumina-dialog-description', className)} {...props} />
}
export function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={clsx('lumina-dialog-footer', className)} {...props} />
}
