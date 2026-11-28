import { AppSearch } from "@/components/blocks/dashboard-01/app-search"
import { AppSidebar } from "@/components/blocks/dashboard-01/app-sidebar"
import { orgs, stats, user } from "@/components/blocks/dashboard-01/data"
import { NavUser } from "@/components/blocks/dashboard-01/nav-user"
import { ThemeToggle } from "@/components/blocks/dashboard-01/theme-toggle"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Skeleton } from "@/components/ui/skeleton"
import { Spinner } from "@/components/ui/spinner"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const panel = "rounded-lg border bg-card/70 backdrop-blur-md"

// Fixed skeleton widths per row, so the loading list looks like real content
// and server and client render the same markup.
const rows = [
  { title: "w-44", detail: "w-64", actor: "w-20" },
  { title: "w-36", detail: "w-52", actor: "w-16" },
  { title: "w-52", detail: "w-72", actor: "w-24" },
  { title: "w-40", detail: "w-56", actor: "w-20" },
  { title: "w-48", detail: "w-44", actor: "w-14" },
  { title: "w-32", detail: "w-60", actor: "w-20" },
]

const ranges = ["24h", "7d", "30d"]

export default function Page() {
  return (
    <SidebarProvider peekable>
      <AppSidebar />
      <SidebarInset>
        <header className="@container/header sticky top-0 z-10 flex h-14 shrink-0 items-center gap-1.5 border-b bg-background/70 px-3 backdrop-blur-md @xl/header:gap-2 @xl/header:px-4">
          <SidebarTrigger render={<button />} className="-ml-1" />
          <Separator orientation="vertical" className="mx-1 h-5 self-center!" />
          <div className="flex min-w-0 flex-1 justify-center @xl/header:px-2">
            <AppSearch />
          </div>
          <ThemeToggle />
          <NavUser user={user} />
        </header>

        <div className="relative isolate flex flex-1 flex-col gap-4 p-4 md:gap-5 md:p-6">

          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pt-2 md:pt-4">
            <div className="flex min-w-0 flex-col gap-1">
              <p className="truncate font-mono text-xs text-muted-foreground">
                {orgs[0]?.name}
              </p>
              <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
              <p
                role="status"
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Spinner role="presentation" aria-hidden className="size-3.5" />
                Syncing fleet data
              </p>
            </div>
            <ToggleGroup
              aria-label="Time range"
              defaultValue={["24h"]}
              variant="outline"
              size="sm"
              spacing={0}
              className="bg-card/70 backdrop-blur-md"
            >
              {ranges.map((r) => (
                <ToggleGroupItem
                  key={r}
                  value={r}
                  className="px-3 tabular-nums aria-pressed:text-foreground"
                >
                  {r}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>

          {/* One joined panel, split by hairlines, instead of floating cards. */}
          <section
            aria-label="Summary"
            aria-busy="true"
            className={`grid divide-y sm:grid-cols-3 sm:divide-x sm:divide-y-0 ${panel}`}
          >
            {stats.map((s) => (
              <div key={s.label} className="flex min-w-0 flex-col gap-3 p-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  {s.label}
                </div>
                <Skeleton className="h-7 w-24 rounded-sm" />
                <p className="truncate text-xs text-muted-foreground">
                  {s.hint}
                </p>
              </div>
            ))}
          </section>

          <section
            aria-labelledby="activity-title"
            aria-busy="true"
            className={`flex flex-1 flex-col overflow-hidden ${panel}`}
          >
            <div className="flex flex-col gap-0.5 border-b px-4 py-3">
              <h2 id="activity-title" className="text-sm font-semibold">
                Recent activity
              </h2>
              <p className="text-sm text-muted-foreground">
                Deploys, restarts and access changes
              </p>
            </div>
            <div
              aria-hidden
              className="hidden grid-cols-[minmax(0,1fr)_11rem_5rem] gap-4 border-b bg-muted/50 px-4 py-2 text-xs font-medium text-muted-foreground md:grid"
            >
              <span>Event</span>
              <span>Actor</span>
              <span className="text-right">When</span>
            </div>
            <ul className="divide-y">
              {rows.map((r, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 md:grid md:grid-cols-[minmax(0,1fr)_11rem_5rem] md:gap-4"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <Skeleton className="size-8 shrink-0 rounded-md" />
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <Skeleton className={`h-3.5 max-w-full rounded-sm ${r.title}`} />
                      <Skeleton className={`h-3 max-w-full rounded-sm ${r.detail}`} />
                    </div>
                  </div>
                  <div className="hidden items-center gap-2 md:flex">
                    <Skeleton className="size-6 shrink-0 rounded-full" />
                    <Skeleton className={`h-3 rounded-sm ${r.actor}`} />
                  </div>
                  <Skeleton className="ml-auto h-3 w-12 shrink-0 rounded-sm" />
                </li>
              ))}
            </ul>
          </section>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
