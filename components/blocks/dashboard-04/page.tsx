import {
  ChartGanttIcon,
  ListIcon,
  MessageSquareIcon,
  PaperclipIcon,
  PlusIcon,
  SquareCheckIcon,
  SquareKanbanIcon,
} from "lucide-react"

import { Logo } from "@/components/docs/logo"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"

type Task = {
  id: string
  title: string
  tag: string
  progress?: number
  comments: number
  files: number
  people: string[]
}

type Column = {
  name: string
  // Status square: hollow grey for not started, filling up with brand to done.
  tone: string
  tasks: Task[]
}

const columns: Column[] = [
  {
    name: "Backlog",
    tone: "border border-muted-foreground/60",
    tasks: [
      {
        id: "PLT-231",
        title: "Audit log export",
        tag: "Feature",
        comments: 3,
        files: 0,
        people: ["AM"],
      },
      {
        id: "PLT-228",
        title: "Rate limit headers",
        tag: "API",
        comments: 1,
        files: 1,
        people: ["JL", "KS"],
      },
    ],
  },
  {
    name: "In progress",
    tone: "border border-[var(--brand,var(--primary))]",
    tasks: [
      {
        id: "PLT-214",
        title: "SSO provider setup flow",
        tag: "Auth",
        progress: 60,
        comments: 8,
        files: 2,
        people: ["OM", "WK"],
      },
      {
        id: "PLT-209",
        title: "Dark mode for dashboards",
        tag: "Design",
        progress: 85,
        comments: 5,
        files: 4,
        people: ["IN"],
      },
      {
        id: "PLT-219",
        title: "Webhook retries",
        tag: "API",
        progress: 30,
        comments: 2,
        files: 0,
        people: ["JL"],
      },
    ],
  },
  {
    name: "In review",
    tone: "bg-[var(--brand,var(--primary))]/50",
    tasks: [
      {
        id: "PLT-201",
        title: "Passkey sign-in",
        tag: "Auth",
        progress: 100,
        comments: 12,
        files: 3,
        people: ["AM", "OM"],
      },
    ],
  },
  {
    name: "Done",
    tone: "bg-[var(--brand,var(--primary))]",
    tasks: [
      {
        id: "PLT-196",
        title: "Team invitations",
        tag: "Feature",
        comments: 6,
        files: 1,
        people: ["KS"],
      },
      {
        id: "PLT-188",
        title: "Billing portal",
        tag: "Billing",
        comments: 4,
        files: 2,
        people: ["WK", "IN"],
      },
    ],
  },
]

const team = ["AM", "JL", "OM", "KS"]

const sprint = {
  number: 14,
  dates: "Nov 23 – Dec 4",
  ends: "Friday",
  done: 9,
  total: 24,
}

const views = [
  { value: "board", label: "Board", icon: SquareKanbanIcon },
  { value: "list", label: "List", icon: ListIcon },
  { value: "timeline", label: "Timeline", icon: ChartGanttIcon },
]

export default function Page() {
  const percent = Math.round((sprint.done / sprint.total) * 100)

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b bg-background/70 px-4 backdrop-blur-md md:px-6">
        <a href="#" className="flex items-center gap-2 text-sm font-semibold">
          <Logo className="size-6" />
          <span className="sr-only sm:not-sr-only">SwiftlyLabs</span>
        </a>
        <Separator orientation="vertical" className="h-5 self-center!" />
        <Breadcrumb className="min-w-0">
          <BreadcrumbList className="flex-nowrap">
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem className="min-w-0">
              <BreadcrumbPage className="truncate">Platform v2</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <AvatarGroup
            role="group"
            aria-label="Project members"
            className="hidden sm:flex"
          >
            {team.map((p) => (
              <Avatar key={p} className="size-7">
                <AvatarFallback className="text-[10px]">{p}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount className="size-7 text-[10px] tabular-nums">
              +3
            </AvatarGroupCount>
          </AvatarGroup>
          <Button size="sm">
            <PlusIcon />
            New task
          </Button>
        </div>
      </header>

      <section
        aria-labelledby="board-title"
        className="relative isolate border-b"
      >
        <div className="flex flex-col gap-4 px-4 py-5 md:px-6 md:py-6">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div className="flex min-w-0 flex-col gap-1">
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <span
                  aria-hidden
                  className="size-2 rounded-[2px] bg-[var(--brand,var(--primary))]"
                />
                Sprint {sprint.number} · Active
              </p>
              <h1
                id="board-title"
                className="text-xl font-semibold tracking-tight"
              >
                Platform v2
              </h1>
              <p className="text-sm text-muted-foreground">
                Auth, API reliability and billing polish for the v2 launch.
              </p>
            </div>
            <Tabs defaultValue="board">
              <TabsList
                aria-label="View"
                className="rounded-lg bg-card/70 backdrop-blur-md [&>[data-slot=tabs-indicator]]:rounded-md"
              >
                {views.map((v) => (
                  <TabsTrigger key={v.value} value={v.value}>
                    <v.icon />
                    {v.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Sprint facts: one joined strip, split by hairlines. */}
          <dl className="grid grid-cols-3 overflow-hidden rounded-lg border bg-card/70 text-sm backdrop-blur-md md:grid-cols-[repeat(3,minmax(0,auto))_minmax(0,1fr)]">
            <div className="flex min-w-0 flex-col gap-0.5 border-r px-3 py-2.5 md:px-4">
              <dt className="text-xs text-muted-foreground">Sprint</dt>
              <dd className="truncate font-medium tabular-nums">
                {sprint.dates}
              </dd>
            </div>
            <div className="flex min-w-0 flex-col gap-0.5 border-r px-3 py-2.5 md:px-4">
              <dt className="text-xs text-muted-foreground">Ends</dt>
              <dd className="truncate font-medium">{sprint.ends}</dd>
            </div>
            <div className="flex min-w-0 flex-col gap-0.5 px-3 py-2.5 md:border-r md:px-4">
              <dt className="text-xs text-muted-foreground">Done</dt>
              <dd className="truncate font-medium tabular-nums">
                {sprint.done} of {sprint.total} tasks
              </dd>
            </div>
            <div className="col-span-3 flex min-w-0 flex-col justify-center gap-2 border-t px-3 py-2.5 md:col-span-1 md:border-t-0 md:px-4">
              <dt className="flex items-center justify-between text-xs text-muted-foreground">
                Sprint progress
                <span className="text-foreground tabular-nums">{percent}%</span>
              </dt>
              {/* One square per task, filled as tasks are done. */}
              <dd
                role="img"
                aria-label={`${sprint.done} of ${sprint.total} tasks done`}
                className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-0.5"
              >
                {Array.from({ length: sprint.total }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-2.5 rounded-[2px]",
                      i < sprint.done ? "bg-[var(--brand,var(--primary))]" : "bg-muted"
                    )}
                  />
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <main className="flex-1 p-4 md:p-6">
        {/* Columns share hairlines: the 1px gap shows the border color. */}
        <div className="grid gap-px overflow-hidden rounded-lg border bg-border md:grid-cols-2 xl:grid-cols-4">
          {columns.map((c) => {
            const headingId = `column-${c.name.toLowerCase().replace(/\s+/g, "-")}`
            const done = c.name === "Done"
            return (
              <section
                key={c.name}
                aria-labelledby={headingId}
                className="flex min-w-0 flex-col bg-background"
              >
                <div className="flex h-10 items-center gap-2 border-b bg-muted/40 pr-1.5 pl-3">
                  <span
                    aria-hidden
                    className={cn("size-2 shrink-0 rounded-[2px]", c.tone)}
                  />
                  <h2 id={headingId} className="text-sm font-semibold">
                    {c.name}
                  </h2>
                  <span className="text-xs text-muted-foreground tabular-nums">
                    <span className="sr-only">, </span>
                    {c.tasks.length}
                    <span className="sr-only"> tasks</span>
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-xs"
                    className="ml-auto text-muted-foreground"
                    aria-label={`Add task to ${c.name}`}
                  >
                    <PlusIcon />
                  </Button>
                </div>
                <ol className="flex flex-1 flex-col gap-2 p-2">
                  {c.tasks.map((t) => (
                    <li key={t.id}>
                      <article className="flex flex-col gap-3 rounded-md border bg-card/80 p-3 backdrop-blur-md transition-colors hover:border-foreground/20">
                        <div className="flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                            {done && (
                              <>
                                <SquareCheckIcon
                                  aria-hidden
                                  className="size-3.5 text-[var(--brand,var(--primary))]"
                                />
                                <span className="sr-only">Done, </span>
                              </>
                            )}
                            {t.id}
                          </span>
                          <Badge
                            variant="outline"
                            className="rounded-sm font-normal text-muted-foreground"
                          >
                            {t.tag}
                          </Badge>
                        </div>
                        <h3
                          className={cn(
                            "text-sm leading-snug font-medium",
                            done && "text-muted-foreground"
                          )}
                        >
                          {t.title}
                        </h3>
                        {t.progress !== undefined && (
                          <Progress
                            value={t.progress}
                            className="gap-x-3 gap-y-1.5 [&_[data-slot=progress-indicator]]:bg-[var(--brand,var(--primary))] [&_[data-slot=progress-track]]:rounded-[1px]"
                          >
                            <ProgressLabel className="text-xs font-normal text-muted-foreground">
                              Progress
                            </ProgressLabel>
                            <ProgressValue className="text-xs" />
                          </Progress>
                        )}
                        <div className="-mx-3 -mb-3 flex items-center justify-between gap-2 border-t px-3 py-2 text-xs text-muted-foreground">
                          <div className="flex items-center gap-3 tabular-nums">
                            <span className="flex items-center gap-1">
                              <MessageSquareIcon
                                aria-hidden
                                className="size-3.5"
                              />
                              {t.comments}
                              <span className="sr-only"> comments</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <PaperclipIcon aria-hidden className="size-3.5" />
                              {t.files}
                              <span className="sr-only"> attachments</span>
                            </span>
                          </div>
                          <div className="flex -space-x-1">
                            <span className="sr-only">Assigned to </span>
                            {t.people.map((p) => (
                              <Avatar
                                key={p}
                                className="size-6 ring-2 ring-card"
                              >
                                <AvatarFallback className="text-[9px]">
                                  {p}
                                </AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                        </div>
                      </article>
                    </li>
                  ))}
                </ol>
              </section>
            )
          })}
        </div>
      </main>
    </div>
  )
}
