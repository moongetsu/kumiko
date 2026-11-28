"use client"

import { useState } from "react"
import { useReducedMotion } from "motion/react"
import {
  ArrowDownRightIcon,
  ArrowUpRightIcon,
  BellIcon,
  DownloadIcon,
  SearchIcon,
} from "lucide-react"
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { Logo } from "@/components/docs/logo"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

// Active segment: a stronger neutral fill and medium weight text.
const segment =
  "aria-pressed:bg-foreground/10 aria-pressed:font-medium aria-pressed:text-foreground"

const stats = [
  { label: "Visitors", value: "48,210", delta: 12.4 },
  { label: "Page views", value: "182,940", delta: 8.1 },
  { label: "Bounce rate", value: "38.2%", delta: -2.6 },
  { label: "Avg. session", value: "4m 12s", delta: -1.3 },
]

const ranges = [
  { value: "7d", short: "7D", long: "Last 7 days" },
  { value: "30d", short: "30D", long: "Last 30 days" },
  { value: "90d", short: "90D", long: "Last 90 days" },
] as const

type Range = (typeof ranges)[number]["value"]
type Metric = "visitors" | "returning"

const traffic = [
  { day: "Mon", visitors: 4200, returning: 1800 },
  { day: "Tue", visitors: 5100, returning: 2200 },
  { day: "Wed", visitors: 4800, returning: 2400 },
  { day: "Thu", visitors: 6300, returning: 2900 },
  { day: "Fri", visitors: 7100, returning: 3300 },
  { day: "Sat", visitors: 5600, returning: 3100 },
  { day: "Sun", visitors: 5200, returning: 2800 },
]

const config = {
  visitors: { label: "Visitors", color: "var(--brand,var(--primary))" },
  returning: { label: "Returning", color: "var(--chart-2)" },
} satisfies ChartConfig

const pages = [
  { path: "/", views: 48200, share: 100 },
  { path: "/pricing", views: 31400, share: 65 },
  { path: "/docs/getting-started", views: 24900, share: 52 },
  { path: "/blog/launch", views: 17300, share: 36 },
  { path: "/login", views: 11800, share: 24 },
]

type Plan = "Enterprise" | "Team" | "Starter"

const planDot: Record<Plan, string> = {
  Enterprise: "bg-[var(--brand,var(--primary))]",
  Team: "bg-foreground",
  Starter: "bg-muted-foreground/50",
}

const signups: {
  name: string
  email: string
  plan: Plan
  source: string
}[] = [
  {
    name: "Olivia Martin",
    email: "olivia@acme.io",
    plan: "Team",
    source: "Search",
  },
  {
    name: "Jackson Lee",
    email: "jackson@northwind.com",
    plan: "Starter",
    source: "Referral",
  },
  {
    name: "Isabella Nguyen",
    email: "isabella@globex.dev",
    plan: "Enterprise",
    source: "Direct",
  },
  {
    name: "William Kim",
    email: "will@initech.co",
    plan: "Team",
    source: "Social",
  },
]

const nav = ["Overview", "Reports", "Audience", "Funnels", "Settings"]

export default function Page() {
  const [range, setRange] = useState<Range>("7d")
  const [metric, setMetric] = useState<Metric>("visitors")
  const reduceMotion = useReducedMotion()

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-md">
        <div className="flex h-14 items-center gap-4 px-4 md:px-6">
          <a href="#" className="flex items-center gap-2.5 font-semibold">
            <span className="grid size-7 place-items-center text-foreground">
              <Logo className="size-5" />
            </span>
            <span className="hidden sm:inline">SwiftlyLabs</span>
          </a>
          <nav aria-label="Main" className="hidden h-full md:flex">
            {nav.map((n, i) => (
              <a
                key={n}
                href="#"
                aria-current={i === 0 ? "page" : undefined}
                className="relative flex items-center px-3 text-sm text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-[current=page]:text-foreground aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-foreground"
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <InputGroup className="hidden w-56 lg:flex">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput placeholder="Search..." aria-label="Search" />
            </InputGroup>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              className="relative"
            >
              <BellIcon />
              <span
                aria-hidden
                className="absolute top-2 right-2 size-1.5 rounded-[1px] bg-[var(--brand,var(--primary))]"
              />
            </Button>
            <Avatar className="size-8">
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6">
        <section
          aria-labelledby="analytics-heading"
          className="relative overflow-hidden rounded-lg border bg-card/70 p-5 backdrop-blur-md md:p-6"
        >
          <div className="relative flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1
                id="analytics-heading"
                className="text-2xl font-semibold tracking-tight"
              >
                Analytics
              </h1>
              <p className="text-sm text-muted-foreground">
                How people find and use your product.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ToggleGroup
                variant="outline"
                spacing={0}
                aria-label="Date range"
                value={[range]}
                onValueChange={(v) => {
                  const next = v[0] as Range | undefined
                  if (next) setRange(next)
                }}
              >
                {ranges.map((r) => (
                  <ToggleGroupItem
                    key={r.value}
                    value={r.value}
                    aria-label={r.long}
                    className={`px-3 tabular-nums ${segment}`}
                  >
                    {r.short}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <Button>
                <DownloadIcon />
                Export
              </Button>
            </div>
          </div>
        </section>

        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border xl:grid-cols-4">
          {stats.map((s) => {
            const up = s.delta > 0
            return (
              <div
                key={s.label}
                className="flex flex-col gap-3 bg-card p-4 md:p-5"
              >
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
                <dd className="text-2xl font-semibold tracking-tight tabular-nums">
                  {s.value}
                </dd>
                <dd className="flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
                  {up ? (
                    <ArrowUpRightIcon className="size-3.5" aria-hidden />
                  ) : (
                    <ArrowDownRightIcon className="size-3.5" aria-hidden />
                  )}
                  <span>
                    {up ? "+" : "−"}
                    {Math.abs(s.delta)}% vs previous period
                  </span>
                </dd>
              </div>
            )
          })}
        </dl>

        <div className="grid gap-4 lg:grid-cols-3">
          <section
            aria-labelledby="traffic-heading"
            className="flex flex-col overflow-hidden rounded-lg border bg-card/70 backdrop-blur-md lg:col-span-2"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b p-4">
              <div>
                <h2 id="traffic-heading" className="font-semibold">
                  Traffic
                </h2>
                <p className="text-sm text-muted-foreground">
                  Visitors per day this week
                </p>
              </div>
              <ToggleGroup
                variant="outline"
                spacing={0}
                aria-label="Chart series"
                value={[metric]}
                onValueChange={(v) => {
                  const next = v[0] as Metric | undefined
                  if (next) setMetric(next)
                }}
              >
                <ToggleGroupItem value="visitors" className={`px-3 ${segment}`}>
                  Visitors
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="returning"
                  className={`px-3 ${segment}`}
                >
                  Returning
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div className="p-4">
              <ChartContainer config={config} className="h-64 w-full">
                <AreaChart data={traffic}>
                  <defs>
                    <linearGradient
                      id="fill-visitors"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="var(--color-visitors)"
                        stopOpacity={0.3}
                      />
                      <stop
                        offset="95%"
                        stopColor="var(--color-visitors)"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="day"
                    interval={0}
                    padding={{ left: 16, right: 16 }}
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <ChartTooltip
                    content={<ChartTooltipContent indicator="line" />}
                  />
                  <Area
                    dataKey="returning"
                    type="monotone"
                    stroke="var(--color-returning)"
                    strokeOpacity={metric === "returning" ? 1 : 0.4}
                    fill="var(--color-returning)"
                    fillOpacity={metric === "returning" ? 0.12 : 0.03}
                    isAnimationActive={!reduceMotion}
                  />
                  <Area
                    dataKey="visitors"
                    type="monotone"
                    stroke="var(--color-visitors)"
                    strokeWidth={2}
                    strokeOpacity={metric === "visitors" ? 1 : 0.4}
                    fill="url(#fill-visitors)"
                    fillOpacity={metric === "visitors" ? 1 : 0.3}
                    isAnimationActive={!reduceMotion}
                  />
                </AreaChart>
              </ChartContainer>
            </div>
          </section>

          <section
            aria-labelledby="pages-heading"
            className="flex flex-col overflow-hidden rounded-lg border bg-card/70 backdrop-blur-md"
          >
            <div className="border-b p-4">
              <h2 id="pages-heading" className="font-semibold">
                Top pages
              </h2>
              <p className="text-sm text-muted-foreground">
                Most visited this week
              </p>
            </div>
            <ul className="divide-y">
              {pages.map((p) => (
                <li key={p.path} className="flex flex-col gap-2 px-4 py-3">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="truncate font-mono text-xs">{p.path}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {p.views.toLocaleString()}
                    </span>
                  </div>
                  <Progress
                    value={p.share}
                    aria-label={`${p.path} share of top page views`}
                    className="gap-0"
                  />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section
          aria-labelledby="signups-heading"
          className="overflow-hidden rounded-lg border bg-card/70 backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
            <div>
              <h2 id="signups-heading" className="font-semibold">
                Recent sign-ups
              </h2>
              <p className="text-sm text-muted-foreground">
                New accounts from the last 7 days
              </p>
            </div>
            <Button variant="outline" size="sm">
              View all
            </Button>
          </div>
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="text-muted-foreground">Name</TableHead>
                <TableHead className="hidden text-muted-foreground sm:table-cell">
                  Email
                </TableHead>
                <TableHead className="text-muted-foreground">Plan</TableHead>
                <TableHead className="text-right text-muted-foreground">
                  Source
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {signups.map((s) => (
                <TableRow key={s.email}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell className="hidden text-muted-foreground sm:table-cell">
                    {s.email}
                  </TableCell>
                  <TableCell>
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden
                        className={`size-2 rounded-[2px] ${planDot[s.plan]}`}
                      />
                      {s.plan}
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground">
                    {s.source}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
      </main>
    </div>
  )
}
