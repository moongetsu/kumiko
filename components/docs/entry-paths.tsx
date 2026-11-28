import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

type Path = {
  id: string
  eyebrow: string
  title: string
  description: string
  links: { href: string; label: string; hint: string }[]
}

const paths: Path[] = [
  {
    id: "explore",
    eyebrow: "Design & explore",
    title: "See it, theme it, compose it",
    description:
      "Try every component live, build a theme, and lay out pages without writing code.",
    links: [
      {
        href: "/components",
        label: "Browse components",
        hint: "Live previews with controls",
      },
      {
        href: "/blocks",
        label: "Blocks",
        hint: "Ready-made dashboards and sign-in screens",
      },
      {
        href: "/create",
        label: "Create a theme",
        hint: "Colors, fonts and radius, exported as CSS",
      },
      {
        href: "/builder",
        label: "Builder",
        hint: "Drag components into a page and share a link",
      },
    ],
  },
  {
    id: "build",
    eyebrow: "Build with it",
    title: "Install, wire up, ship",
    description:
      "Add components with the shadcn CLI, read the API, and connect your AI tools.",
    links: [
      {
        href: "/components/button#installation",
        label: "Install a component",
        hint: "One shadcn command, or copy the source",
      },
      {
        href: "/skill",
        label: "Design skill",
        hint: "Rules to paste into an agent prompt",
      },
      {
        href: "/builder",
        label: "MCP server",
        hint: "Connect an AI client from the Builder",
      },
      {
        href: "/accessibility",
        label: "Accessibility",
        hint: "Focus, contrast, labels and motion",
      },
    ],
  },
]

// Two starting points on the home page: one for people browsing and
// designing, one for developers integrating the library.
export function EntryPaths() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2">
      {paths.map((p) => (
        <section
          key={p.id}
          aria-labelledby={`path-${p.id}`}
          className="flex min-w-0 flex-col gap-5 rounded-xl border bg-card/60 p-5 backdrop-blur-xl md:p-6"
        >
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">{p.eyebrow}</p>
            <h2
              id={`path-${p.id}`}
              className="text-xl font-semibold tracking-tight"
            >
              {p.title}
            </h2>
            <p className="text-sm text-muted-foreground">{p.description}</p>
          </div>
          <ul className="grid grid-cols-1 gap-1">
            {p.links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="group flex items-center gap-3 rounded-lg p-2 text-sm transition-colors outline-none hover:bg-foreground/[0.04] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="font-medium">{l.label}</span>
                    <span className="truncate text-muted-foreground">
                      {l.hint}
                    </span>
                  </span>
                  <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:text-foreground motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
