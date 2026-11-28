"use client"

import { createContext, useContext, useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpenIcon,
  BotMessageSquareIcon,
  ChevronsUpDownIcon,
  LayersIcon,
  LayoutGridIcon,
  MenuIcon,
  PanelsTopLeftIcon,
  SlidersHorizontalIcon,
  type LucideIcon,
} from "lucide-react"

import { AnimatedNav, NavGroup, NavItem } from "@/components/docs/animated-nav"
import { components, groups } from "@/lib/docs/components"
import type { Group } from "@/lib/docs/types"
import { cn } from "@/lib/utils"

const groupIcons: Record<Group, LucideIcon> = {
  overlays: LayersIcon,
  menus: MenuIcon,
  controls: SlidersHorizontalIcon,
  disclosure: ChevronsUpDownIcon,
  display: PanelsTopLeftIcon,
  chat: BotMessageSquareIcon,
}

const guides = [
  { href: "/blocks", label: "Blocks" },
  { href: "/contributing", label: "Contributing" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/skill", label: "Design skill" },
]

// Mobile open state, shared with the navbar menu button.
const NavContext = createContext<{
  open: boolean
  setOpen: (v: boolean) => void
}>({ open: false, setOpen: () => {} })

export const useDocsNav = () => useContext(NavContext)

export function DocsNavProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return <NavContext value={{ open, setOpen }}>{children}</NavContext>
}

export function Sidebar() {
  const { open, setOpen } = useDocsNav()
  const pathname = usePathname()
  const active = pathname.split("/")[2]
  const activeGroup = components.find((c) => c.slug === active)?.group

  // On a component page only its group starts open; elsewhere all do.
  // `toggled` holds the user's own open/close choices on top of that.
  const [toggled, setToggled] = useState<Record<string, boolean>>({})
  const isOpen = (id: string) =>
    toggled[id] ??
    (!activeGroup || id === activeGroup || id === "overview" || id === "guides")
  const setGroup = (id: string, v: boolean) =>
    setToggled((t) => ({ ...t, [id]: v }))

  // Navigating into a group the user had closed (search, pager) reopens it.
  const [lastGroup, setLastGroup] = useState(activeGroup)
  if (activeGroup !== lastGroup) {
    setLastGroup(activeGroup)
    if (activeGroup && toggled[activeGroup] === false)
      setToggled((t) => ({ ...t, [activeGroup]: true }))
  }

  // Close on Escape and on any route change (browser back/forward included).
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, setOpen])

  useEffect(() => {
    setOpen(false)
  }, [pathname, setOpen])

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden dark:bg-black/40"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 scrollbar-thin [scrollbar-color:var(--border)_transparent] overflow-y-auto border-r bg-background/85 p-5 backdrop-blur-2xl backdrop-saturate-150 md:sticky md:top-17 md:z-auto md:block md:h-[calc(100svh-4.25rem)] md:w-auto md:border-r-0 md:bg-transparent md:px-0 md:py-6 md:pr-6 md:backdrop-blur-none md:backdrop-saturate-100",
          open ? "block" : "hidden"
        )}
      >
        <nav aria-label="Components" className="pb-10">
          <AnimatedNav>
            <NavGroup
              id="overview"
              icon={LayoutGridIcon}
              title="Overview"
              open={isOpen("overview")}
              onOpenChange={(v) => setGroup("overview", v)}
            >
              <NavItem
                id="all"
                active={pathname === "/components"}
                className="ml-2"
                render={(p) => (
                  <Link
                    href="/components"
                    aria-current={
                      pathname === "/components" ? "page" : undefined
                    }
                    {...p}
                  />
                )}
              >
                All components
              </NavItem>
            </NavGroup>
            <NavGroup
              id="guides"
              icon={BookOpenIcon}
              title="Guides"
              open={isOpen("guides")}
              onOpenChange={(v) => setGroup("guides", v)}
            >
              {guides.map((g) => {
                const current = pathname.startsWith(g.href)
                return (
                  <NavItem
                    key={g.href}
                    id={g.href}
                    active={current}
                    className="ml-2"
                    render={(p) => (
                      <Link
                        href={g.href}
                        aria-current={current ? "page" : undefined}
                        {...p}
                      />
                    )}
                  >
                    {g.label}
                  </NavItem>
                )
              })}
            </NavGroup>
            {groups.map((g) => {
              const items = components.filter((c) => c.group === g.id)
              return (
                <NavGroup
                  key={g.id}
                  id={g.id}
                  icon={groupIcons[g.id]}
                  title={g.title}
                  count={items.length}
                  open={isOpen(g.id)}
                  onOpenChange={(v) => setGroup(g.id, v)}
                >
                  {items.map((c) => (
                    <NavItem
                      key={c.slug}
                      id={c.slug}
                      active={c.slug === active}
                      className="ml-2"
                      render={(p) => (
                        <Link
                          href={`/components/${c.slug}`}
                          aria-current={c.slug === active ? "page" : undefined}
                          {...p}
                        />
                      )}
                    >
                      {c.title}
                    </NavItem>
                  ))}
                </NavGroup>
              )
            })}
          </AnimatedNav>
        </nav>
      </aside>
    </>
  )
}
