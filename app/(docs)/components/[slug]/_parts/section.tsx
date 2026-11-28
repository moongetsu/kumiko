import { Rise } from "@/components/docs/rise"

export function Section({
  id,
  title,
  note,
  children,
}: {
  id: string
  title: string
  note?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <Rise scroll className="flex flex-col gap-4">
        <h2 className="text-2xl font-semibold tracking-tight">
          <a
            href={`#${id}`}
            className="group/anchor inline-flex items-center gap-2 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {title}
            <span
              aria-hidden
              className="text-muted-foreground opacity-0 transition-opacity group-hover/anchor:opacity-100 group-focus-visible/anchor:opacity-100"
            >
              #
            </span>
          </a>
        </h2>
        {note && <p className="text-sm text-muted-foreground">{note}</p>}
        {children}
      </Rise>
    </section>
  )
}
