'use client'

import { Fragment, ReactNode } from 'react'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface DropdownMenuProps {
  children: ReactNode
  className?: string
}

export function DropdownMenu({ children, className }: DropdownMenuProps) {
  return (
    <div className={cn('relative inline-block', className)}>
      {children}
    </div>
  )
}

interface DropdownTriggerProps {
  children: ReactNode
  className?: string
  'aria-label'?: string
}

export function DropdownTrigger({ children, className, 'aria-label': ariaLabel }: DropdownTriggerProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-foreground',
        'bg-background border border-border rounded-lg',
        'hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
        'transition-colors',
        className
      )}
      aria-label={ariaLabel}
      aria-haspopup="true"
      aria-expanded="false"
    >
      {children}
      <ChevronDown className="h-4 w-4 opacity-60" />
    </button>
  )
}

interface DropdownContentProps {
  children: ReactNode
  className?: string
  align?: 'start' | 'end'
  sideOffset?: number
}

export function DropdownContent({ children, className, align = 'end', sideOffset = 4 }: DropdownContentProps) {
  return (
    <div
      className={cn(
        'absolute z-50 min-w-[180px] mt-1.5 origin-top',
        'bg-popover border border-border rounded-lg shadow-lg',
        'py-1.5 animate-slide-down',
        align === 'end' ? 'right-0' : 'left-0',
        className
      )}
      style={{ marginTop: sideOffset }}
      role="menu"
    >
      {children}
    </div>
  )
}

interface DropdownItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  inset?: boolean
  shortcut?: string
  icon?: ReactNode
  disabled?: boolean
}

export function DropdownItem({
  className,
  inset,
  shortcut,
  icon,
  disabled,
  children,
  onClick,
  ...props
}: DropdownItemProps) {
  return (
    <button
      className={cn(
        'relative flex w-full cursor-pointer items-center gap-2',
        'px-3 py-1.5 text-sm text-foreground',
        'outline-none focus:bg-accent focus:text-accent-foreground',
        'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        inset && 'pl-8',
        className
      )}
      disabled={disabled}
      onClick={onClick}
      role="menuitem"
      tabIndex={-1}
      {...props}
    >
      {icon && <span className="h-4 w-4 shrink-0">{icon}</span>}
      <span className="flex-1">{children}</span>
      {shortcut && (
        <span className="text-xs text-muted-foreground ml-auto">{shortcut}</span>
      )}
    </button>
  )
}

DropdownItem.displayName = 'DropdownItem'

interface DropdownSeparatorProps {
  className?: string
}

export function DropdownSeparator({ className }: DropdownSeparatorProps) {
  return (
    <div className={cn('h-px bg-border my-1', className)} role="separator" />
  )
}

interface DropdownLabelProps {
  children: ReactNode
  className?: string
  inset?: boolean
}

export function DropdownLabel({ children, className, inset }: DropdownLabelProps) {
  return (
    <div className={cn('px-3 py-1.5 text-xs font-semibold text-muted-foreground', inset && 'pl-8', className)}>
      {children}
    </div>
  )
}

interface DropdownCheckboxItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  checked?: boolean
  inset?: boolean
}

export function DropdownCheckboxItem({
  className,
  checked,
  inset,
  children,
  onClick,
  ...props
}: DropdownCheckboxItemProps) {
  return (
    <button
      className={cn(
        'relative flex w-full cursor-pointer items-center gap-2',
        'px-3 py-1.5 text-sm text-foreground',
        'outline-none focus:bg-accent focus:text-accent-foreground',
        inset && 'pl-8',
        className
      )}
      onClick={onClick}
      role="menuitemcheckbox"
      aria-checked={checked}
      tabIndex={-1}
      {...props}
    >
      <span className="flex h-4 w-4 items-center justify-center shrink-0">
        {checked && <Check className="h-4 w-4 text-primary" />}
      </span>
      {children}
    </button>
  )
}

DropdownCheckboxItem.displayName = 'DropdownCheckboxItem'