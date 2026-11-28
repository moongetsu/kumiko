import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import { CardPreview } from "@/components/docs/card-preview"
import type { ComponentEntry } from "@/lib/docs/types"

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring/50"

// Visual components show a live copy of their demo (see CardPreview), which
// contains its own <a>, <button> and <input>, so the card cannot be one big
// link: the title row is the link and the preview handles its own clicks.
// Components without a visual stay one overlay link over a text description.
export function HomeCard({ entry }: { entry: ComponentEntry }) {
  const href = `/components/${entry.slug}`
  return (
    <div className="group relative flex flex-col rounded-xl border bg-card/50 p-1.5 backdrop-blur-xl transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-foreground/20 hover:shadow-xl hover:shadow-black/5 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {entry.visual ? (
        <>
          <CardPreview slug={entry.slug} href={href} />
          <Link
            href={href}
            className={`flex items-center gap-2 rounded-md px-2.5 pt-2.5 pb-1.5 text-sm font-medium ${focusRing}`}
          >
            <span className="flex-1 truncate">{entry.title}</span>
            <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </Link>
        </>
      ) : (
        <>
          <Link
            href={href}
            aria-label={entry.title}
            className={`absolute inset-0 z-10 rounded-xl ${focusRing}`}
          />
          <p className="flex aspect-[4/3] items-center justify-center rounded-lg bg-background/80 px-6 text-center text-sm text-muted-foreground">
            {entry.description}
          </p>
          <div className="flex items-center gap-2 px-2.5 pt-2.5 pb-1.5 text-sm font-medium">
            <span className="flex-1 truncate">{entry.title}</span>
            <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
          </div>
        </>
      )}
    </div>
  )
}
