"use client"

import { useState } from "react"
import { useReducedMotion } from "motion/react"
import {
  ChartColumnIcon,
  CreditCardIcon,
  LayoutDashboardIcon,
  PackageIcon,
  SearchIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UsersIcon,
} from "lucide-react"
import { Bar, BarChart, Cell, CartesianGrid, XAxis } from "recharts"

import { Logo } from "@/components/docs/logo"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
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
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/components/ui/sidebar"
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
  "px-3 aria-pressed:bg-foreground/10 aria-pressed:font-medium aria-pressed:text-foreground"

const nav = [
  { title: "Dashboard", icon: LayoutDashboardIcon, active: true },
  { title: "Orders", icon: ShoppingBagIcon },
  { title: "Products", icon: PackageIcon },
  { title: "Customers", icon: UsersIcon },
  { title: "Analytics", icon: ChartColumnIcon },
  { title: "Payments", icon: CreditCardIcon },
  { title: "Settings", icon: SettingsIcon },
]

const kpis = [
  {
    label: "Revenue",
    value: "$84,320",
    note: "+18% from last month",
  },
  {
    label: "Orders",
    value: "1,284",
    note: "+6% from last month",
  },
  { label: "Customers", value: "892", note: "+41 this week" },
  {
    label: "Refunds",
    value: "$1,240",
    note: "-9% from last month",
  },
]

const revenue = [
  { month: "Jun", revenue: 42 },
  { month: "Jul", revenue: 51 },
  { month: "Aug", revenue: 48 },
  { month: "Sep", revenue: 63 },
  { month: "Oct", revenue: 71 },
  { month: "Nov", revenue: 84 },
]

const config = {
  revenue: { label: "Revenue ($k)", color: "var(--brand,var(--primary))" },
} satisfies ChartConfig

type Status = "Paid" | "Pending" | "Refunded"
type Filter = "all" | "paid" | "pending"

const orders: {
  id: string
  customer: string
  total: string
  status: Status
}[] = [
  { id: "#4821", customer: "Liam Johnson", total: "$250.00", status: "Paid" },
  {
    id: "#4820",
    customer: "Noah Williams",
    total: "$150.00",
    status: "Pending",
  },
  { id: "#4819", customer: "Emma Brown", total: "$350.00", status: "Paid" },
  { id: "#4818", customer: "Ava Davis", total: "$450.00", status: "Refunded" },
  { id: "#4817", customer: "Mia Garcia", total: "$550.00", status: "Paid" },
]

// Status marks are small squares: filled for paid, grey for pending, hollow
// for refunded.
const statusMark: Record<Status, string> = {
  Paid: "bg-[var(--brand,var(--primary))]",
  Pending: "bg-muted-foreground/60",
  Refunded: "border border-muted-foreground",
}

export default function Page() {
  const [filter, setFilter] = useState<Filter>("all")
  const reduceMotion = useReducedMotion()
  const visible = orders.filter(
    (o) => filter === "all" || o.status.toLowerCase() === filter
  )
  const latest = revenue.length - 1

  return (
    <SidebarProvider peekable>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                className="group-data-[collapsible=icon]:p-[5px]!"
                render={<a href="#" />}
              >
                <span className="grid size-6 shrink-0 place-items-center text-foreground">
                  <Logo className="size-5" />
                </span>
                <span className="truncate text-base font-semibold">
                  Storefront
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu className="gap-1.5">
              {nav.map((n) => (
                <SidebarMenuItem key={n.title}>
                  <SidebarMenuButton
                    tooltip={n.title}
                    isActive={n.active}
                    render={<a href="#" />}
                  >
                    <n.icon />
                    <span>{n.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur-md">
          <SidebarTrigger render={<button />} className="-ml-1" />
          <InputGroup className="max-w-sm">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              placeholder="Search orders, customers..."
              aria-label="Search"
            />
          </InputGroup>
          <Avatar className="ml-auto size-8">
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
          <section
            aria-labelledby="sales-heading"
            className="relative overflow-hidden rounded-lg border bg-card/70 p-5 backdrop-blur-md md:p-6"
          >
            <div className="relative">
              <h1
                id="sales-heading"
                className="text-2xl font-semibold tracking-tight"
              >
                Sales
              </h1>
              <p className="text-sm text-muted-foreground">
                Revenue, orders and customers for the last six months.
              </p>
            </div>
          </section>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border xl:grid-cols-4">
            {kpis.map((k) => (
              <div
                key={k.label}
                className="flex flex-col gap-3 bg-card p-4 md:p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-sm text-muted-foreground">{k.label}</dt>
                </div>
                <dd className="text-2xl font-semibold tracking-tight tabular-nums">
                  {k.value}
                </dd>
                <dd className="text-xs text-muted-foreground tabular-nums">
                  {k.note}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-4 xl:grid-cols-5">
            <section
              aria-labelledby="revenue-heading"
              className="flex flex-col overflow-hidden rounded-lg border bg-card/70 backdrop-blur-md xl:col-span-3"
            >
              <div className="border-b p-4">
                <h2 id="revenue-heading" className="font-semibold">
                  Revenue
                </h2>
                <p className="text-sm text-muted-foreground">Last 6 months</p>
              </div>
              <div className="p-4">
                <ChartContainer config={config} className="h-60 w-full">
                  <BarChart data={revenue}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="month"
                      interval={0}
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar
                      dataKey="revenue"
                      radius={2}
                      isAnimationActive={!reduceMotion}
                    >
                      {revenue.map((r, i) => (
                        <Cell
                          key={r.month}
                          fill={
                            i === latest
                              ? "var(--color-revenue)"
                              : "var(--chart-2)"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ChartContainer>
              </div>
            </section>

            <section
              aria-labelledby="orders-heading"
              className="flex flex-col overflow-hidden rounded-lg border bg-card/70 backdrop-blur-md xl:col-span-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b p-4">
                <h2 id="orders-heading" className="font-semibold">
                  Recent orders
                </h2>
                <ToggleGroup
                  variant="outline"
                  spacing={0}
                  aria-label="Filter orders"
                  value={[filter]}
                  onValueChange={(v) => {
                    const next = v[0] as Filter | undefined
                    if (next) setFilter(next)
                  }}
                >
                  <ToggleGroupItem value="all" className={segment}>
                    All
                  </ToggleGroupItem>
                  <ToggleGroupItem value="paid" className={segment}>
                    Paid
                  </ToggleGroupItem>
                  <ToggleGroupItem value="pending" className={segment}>
                    Pending
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="text-muted-foreground">
                      Customer
                    </TableHead>
                    <TableHead className="text-muted-foreground">
                      Status
                    </TableHead>
                    <TableHead className="text-right text-muted-foreground">
                      Total
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visible.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={3}
                        className="h-24 text-center text-muted-foreground"
                      >
                        No orders match this filter.
                      </TableCell>
                    </TableRow>
                  ) : (
                    visible.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell>
                          <div className="font-medium">{o.customer}</div>
                          <div className="text-xs text-muted-foreground tabular-nums">
                            {o.id}
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center gap-2">
                            <span
                              aria-hidden
                              className={`size-2 rounded-[2px] ${statusMark[o.status]}`}
                            />
                            {o.status}
                          </span>
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {o.total}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </section>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
