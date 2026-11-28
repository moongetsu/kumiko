"use client"

import { createContext, useContext, useId, useState } from "react"
import { ChevronRightIcon } from "lucide-react"
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react"

import { cn } from "@/lib/utils"

// Sliding active/hover pill shared by the docs sidebar and TOC.
const pill = { type: "spring", stiffness: 420, damping: 32 } as const

const HoverContext = createContext<{
  hovered: string | null
  setHovered: (id: string | null) => void
}>({ hovered: null, setHovered: () => {} })

export function AnimatedNav({ children }: { children: React.ReactNode }) {
  const [hovered, setHovered] = useState<string | null>(null)
  return (
    <LayoutGroup id={useId()}>
      <HoverContext value={{ hovered, setHovered }}>{children}</HoverContext>
    </LayoutGroup>
  )
}

// A nav row: a rounded pill slides to the active row and follows the pointer.
export function NavItem({
  id,
  active,
  className,
  render,
  children,
}: {
  id: string
  active: boolean
  className?: string
  render: (props: {
    className: string
    onPointerEnter: (e: React.PointerEvent) => void
    onPointerLeave: () => void
    children: React.ReactNode
  }) => React.ReactNode
  children: React.ReactNode
}) {
  const { hovered, setHovered } = useContext(HoverContext)
  const isHovered = hovered === id
  return render({
    className: cn(
      "relative flex items-center rounded-md px-3 py-1.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
      className
    ),
    onPointerEnter: (e) => {
      if (e.pointerType === "mouse") setHovered(id)
    },
    onPointerLeave: () => setHovered(null),
    children: (
      <>
        <AnimatePresence initial={false}>
          {active && (
            <motion.span
              layoutId="docs-active-pill"
              className="pointer-events-none absolute inset-0 rounded-md bg-foreground/[0.07]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={pill}
            />
          )}
        </AnimatePresence>
        <AnimatePresence initial={false}>
          {isHovered && !active && (
            <motion.span
              layoutId="docs-hover-pill"
              className="pointer-events-none absolute inset-0 rounded-md bg-foreground/[0.04]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={pill}
            />
          )}
        </AnimatePresence>
        <span
          className={cn(
            "relative w-full text-sm text-muted-foreground transition-colors",
            (active || isHovered) && "text-foreground"
          )}
        >
          {children}
        </span>
      </>
    ),
  })
}

// Collapsible section: same icon box as NavTitle, as a button.
// Collapsed items stay mounted but hidden, so aria-controls always resolves.
// Opening fades the items in (opacity/transform only, no height animation).
export function NavGroup({
  id,
  icon: Icon,
  title,
  count,
  open,
  onOpenChange,
  children,
}: {
  id: string
  icon: React.ComponentType<{ className?: string }>
  title: React.ReactNode
  count?: number
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) {
  const reduce = useReducedMotion()
  const panelId = `${useId()}-${id}`
  return (
    <div className="mb-4 flex flex-col">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        className="group/nav-group flex items-center gap-2 rounded-lg px-2 py-1 text-left outline-none hover:bg-foreground/[0.04] focus-visible:ring-2 focus-visible:ring-ring/50"
      >
        <span className="relative flex size-5 shrink-0 items-center justify-center rounded-[5px] bg-border text-muted-foreground">
          <Icon className="size-3" />
        </span>
        <span className="flex-1 truncate text-[13px] text-muted-foreground transition-colors group-hover/nav-group:text-foreground">
          {title}
        </span>
        {count !== undefined && (
          <span className="text-xs text-muted-foreground tabular-nums">
            {count}
          </span>
        )}
        <ChevronRightIcon
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 ease-out motion-reduce:transition-none",
            open && "rotate-90"
          )}
        />
      </button>
      <motion.div
        id={panelId}
        hidden={!open}
        initial={false}
        animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: -4 }}
        transition={reduce ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
        className="mt-1 flex flex-col"
      >
        {children}
      </motion.div>
    </div>
  )
}

// Section heading: small icon box and a label.
export function NavTitle({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <p className="mb-2 flex items-center gap-2 px-2">
      <span className="relative flex size-5 items-center justify-center rounded-[5px] bg-border text-muted-foreground">
        <Icon className="size-3" />
      </span>
      <span className="text-[13px] text-muted-foreground">{children}</span>
    </p>
  )
}
