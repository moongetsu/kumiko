"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { DemoRender } from "@/components/docs/demo-render"

// Popups render in a portal outside the card, so they are found by role anywhere
// on the page. A trigger that opened one is found by aria-expanded, but only
// inside this preview: the sidebar has expanded buttons of its own.
const OPEN_POPUP =
  '[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="tooltip"]'
const OPEN_TRIGGER = '[aria-expanded="true"]'

const PREVIEW_SCALE: Record<string, string> = {
  badge: "scale-125",
  spinner: "scale-150",
  questionnaire: "scale-[0.6]",
}

const PROGRESS_STEPS = [25, 65, 90, 45]

// A real, working copy of a component's default demo, shown inside a card.
//
// It is inert (not clickable, not focusable, hidden from assistive tech) until
// a mouse pointer enters, so keyboard and screen-reader users do not get dozens
// of demos in the tab order; they use the card's title link. While live, hover,
// press and focus states, animations and popups all work like on the docs page.
export function CardPreview({ slug, href }: { slug: string; href: string }) {
  const router = useRouter()
  const [live, setLive] = useState(false)
  const [progressStep, setProgressStep] = useState(1)

  useEffect(() => {
    if (slug !== "progress") return
    const id = setInterval(() => {
      setProgressStep((s) => (s + 1) % PROGRESS_STEPS.length)
    }, 1400)
    return () => clearInterval(id)
  }, [slug])

  const demoProps =
    slug === "progress" ? { value: PROGRESS_STEPS[progressStep] } : undefined

  return (
    // The empty space around the demo opens the page, so the whole card still
    // feels clickable. Keyboard users have the title link below the preview.
    <div
      data-live={live ? "" : undefined}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setLive(true)
      }}
      onPointerLeave={(e) => {
        // Keep it live while something opened from it is still showing.
        // Demos can have permanent listboxes of their own (Command), so only a
        // popup that is not part of the page content counts.
        const popup = [...document.querySelectorAll(OPEN_POPUP)].some(
          (el) => !el.closest("main")
        )
        if (!popup && !e.currentTarget.querySelector(OPEN_TRIGGER))
          setLive(false)
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement | null
        if (
          target?.closest('input[type="file"]') ||
          target?.closest("label")?.querySelector('input[type="file"]')
        ) {
          e.preventDefault()
          return
        }
        if (e.target === e.currentTarget) router.push(href)
      }}
      className="flex aspect-[4/3] cursor-pointer overflow-hidden rounded-lg bg-background/80"
    >
      {/* m-auto centres short demos; tall ones overflow at the bottom, not both ends */}
      <div
        inert={!live}
        aria-hidden={!live}
        className={`m-auto origin-center cursor-auto ${PREVIEW_SCALE[slug] ?? "scale-75"}`}
      >
        <DemoRender slug={slug} demo="default" props={demoProps} />
      </div>
    </div>
  )
}
