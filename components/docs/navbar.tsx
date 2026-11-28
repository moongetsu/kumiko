"use client"

import { useEffect, useState, useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import { MenuIcon, MoonIcon, SearchIcon, SunIcon, XIcon } from "lucide-react"

import { Logo } from "@/components/docs/logo"
import { Search } from "@/components/docs/search"
import { useDocsNav } from "@/components/docs/sidebar"
import { ThemeCustomizer } from "@/components/docs/theme-customizer"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
  { href: "/blocks", label: "Blocks" },
  { href: "/create", label: "Create" },
  { href: "/builder", label: "Builder" },
  // Guides only fit next to the search box on wide screens.
  { href: "/contributing", label: "Contributing", wide: true },
  { href: "/accessibility", label: "Accessibility", wide: true },
  { href: "/skill", label: "Design skill", wide: true },
]

export function Navbar({ menu = false }: { menu?: boolean }) {
  const { setOpen } = useDocsNav()
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  // false on server and during hydration, true after: avoids platform mismatch.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  )
  const isMac = mounted && /Mac|iPhone|iPad/.test(navigator.platform)

  // Ctrl/Cmd+K toggles search, including while typing in other inputs.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setSearchOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-30 px-2 pt-2 md:px-4 md:pt-3">
      <div className="mx-auto flex h-12 max-w-[88rem] items-center gap-2 rounded-xl border border-border/70 bg-background/70 px-2 shadow-[0_8px_30px_rgb(0_0_0/0.07)] inset-shadow-[0_1px_0_0_rgb(255_255_255/0.55)] backdrop-blur-2xl backdrop-saturate-[1.8] md:px-3 dark:shadow-[0_8px_30px_rgb(0_0_0/0.45)] dark:inset-shadow-[0_1px_0_0_rgb(255_255_255/0.07)]">
        {menu ? (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open navigation"
            className="md:hidden"
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileNavOpen}
            className="sm:hidden"
            onClick={() => setMobileNavOpen((o) => !o)}
          >
            {mobileNavOpen ? <XIcon /> : <MenuIcon />}
          </Button>
        )}
        <Link
          href="/"
          className="mr-4 flex items-center gap-2 text-xl font-semibold tracking-tight"
        >
          <Logo className="size-6" />
          Kumiko
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-1 text-sm sm:flex"
        >
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-8 items-center rounded-md px-3 text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50",
                  active &&
                    "bg-foreground/[0.07] text-foreground ring-1 ring-foreground/10 ring-inset",
                  l.wide && "hidden lg:inline-flex"
                )}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            aria-label="Search components"
            onClick={() => setSearchOpen(true)}
            className="mr-1 hidden h-8 w-56 items-center gap-2 rounded-md bg-muted/60 pr-1.5 pl-3 text-sm text-muted-foreground ring-1 ring-foreground/10 transition-colors outline-none ring-inset hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 md:flex xl:w-64"
          >
            <SearchIcon className="size-3.5" />
            <span>Search components...</span>
            <kbd className="ml-auto rounded-[4px] border bg-background/80 px-2 py-0.5 font-sans text-[0.625rem] leading-none">
              {isMac ? "⌘ K" : "Ctrl K"}
            </kbd>
          </button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Search"
            className="md:hidden"
            onClick={() => setSearchOpen(true)}
          >
            <SearchIcon />
          </Button>
          <ThemeCustomizer />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <SunIcon className="dark:hidden" />
            <MoonIcon className="hidden dark:block" />
          </Button>
        </div>
      </div>
      {!menu && mobileNavOpen && (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 flex max-w-[88rem] flex-col gap-1 rounded-xl border border-border/70 bg-background/95 p-2 text-sm shadow-lg backdrop-blur-2xl sm:hidden"
        >
          {links.map((l) => {
            const active =
              l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMobileNavOpen(false)}
                className={cn(
                  "flex h-9 items-center rounded-md px-3 text-muted-foreground transition-colors hover:bg-foreground/5 hover:text-foreground",
                  active &&
                    "bg-foreground/[0.07] text-foreground ring-1 ring-foreground/10 ring-inset"
                )}
              >
                {l.label}
              </Link>
            )
          })}
        </nav>
      )}
      <Search open={searchOpen} onOpenChange={setSearchOpen} />
    </header>
  )
}
