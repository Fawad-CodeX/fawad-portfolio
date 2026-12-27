// shadcn/ui-style primitives: cva variants + tailwind-merge + Radix Slot.
import { forwardRef } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...a) => twMerge(clsx(a))

const button = cva(
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
  {
    variants: {
      variant: {
        default: 'bg-accent text-onaccent hover:bg-fg hover:text-bg',
        outline: 'border border-line text-fg hover:border-fg',
        ghost: 'text-muted hover:text-fg',
      },
      size: { default: 'h-11 px-6', sm: 'h-9 px-4' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)
export const Button = forwardRef(function Button({ asChild, variant, size, className, ...props }, ref) {
  const C = asChild ? Slot : 'button'
  return <C ref={ref} className={cn(button({ variant, size }), className)} {...props} />
})
export const Badge = ({ className, ...p }) => (
  <span className={cn('inline-block rounded-md border border-line px-2.5 py-1 font-mono text-xs', className)} {...p} />
)
export const Card = ({ className, ...p }) => (
  <div className={cn('rounded-2xl border border-line bg-card', className)} {...p} />
)
