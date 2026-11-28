"use client"

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react"

import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type HSV = { h: number; s: number; v: number } // h 0-360, s and v 0-100

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

// "#abc", "abc" or "#aabbcc" -> "#aabbcc" (lowercase), or null when invalid.
export function normalizeHex(input: string): string | null {
  const m = HEX.exec(input.trim())
  if (!m) return null
  let digits = m[1].toLowerCase()
  if (digits.length === 3) digits = digits.split("").map((c) => c + c).join("")
  return `#${digits}`
}

export function hexToHsv(hex: string): HSV {
  const n = parseInt(hex.slice(1), 16)
  const r = ((n >> 16) & 255) / 255
  const g = ((n >> 8) & 255) / 255
  const b = (n & 255) / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  if (d) {
    if (max === r) h = ((g - b) / d) % 6
    else if (max === g) h = (b - r) / d + 2
    else h = (r - g) / d + 4
    h *= 60
    if (h < 0) h += 360
  }
  return { h, s: max ? (d / max) * 100 : 0, v: max * 100 }
}

export function hsvToHex({ h, s, v }: HSV): string {
  const c = (v / 100) * (s / 100)
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v / 100 - c
  const [r, g, b] =
    h < 60 ? [c, x, 0]
    : h < 120 ? [x, c, 0]
    : h < 180 ? [0, c, x]
    : h < 240 ? [0, x, c]
    : h < 300 ? [x, 0, c]
    : [c, 0, x]
  const to = (k: number) => Math.round((k + m) * 255).toString(16).padStart(2, "0")
  return `#${to(r)}${to(g)}${to(b)}`
}

export type ColorPickerProps = {
  /** Controlled color, as #rrggbb (or #rgb). */
  value?: string
  /** Initial color when uncontrolled. */
  defaultValue?: string
  /** Called with #rrggbb while the color changes. */
  onValueChange?: (hex: string) => void
  /** Preset colors shown as a row of squares in the panel. */
  swatches?: string[]
  /** Show only the color square in the trigger, without the hex value. */
  compact?: boolean
  /** Name for a hidden input, so a surrounding form submits the color. */
  name?: string
  /** Accessible name of the trigger. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}

function ColorPicker({
  value,
  defaultValue = "#0c8661",
  onValueChange,
  swatches,
  compact = false,
  name,
  label = "Color",
  disabled = false,
  id,
  className,
}: ColorPickerProps) {
  const [inner, setInner] = useState(() => normalizeHex(defaultValue) ?? "#000000")
  const current = normalizeHex(value ?? inner) ?? "#000000"

  // Hue and saturation are kept apart from the hex, so dragging to grey does
  // not lose the hue. The HSV state follows the hex only when the hex changes
  // from outside (a controlled parent or a swatch), per React's
  // "adjust state while rendering" pattern.
  const [hsv, setHsv] = useState(() => hexToHsv(current))
  const [seen, setSeen] = useState(current)
  if (current !== seen) {
    setSeen(current)
    if (current !== hsvToHex(hsv)) setHsv(hexToHsv(current))
  }

  // The hex text field keeps what is being typed until it is a valid color.
  const [draft, setDraft] = useState<string | null>(null)
  const area = useRef<HTMLDivElement>(null)

  const commit = (next: HSV) => {
    const hex = hsvToHex(next)
    setHsv(next)
    if (value === undefined) setInner(hex)
    if (hex !== current) onValueChange?.(hex)
  }

  const pickArea = (e: PointerEvent<HTMLDivElement>) => {
    const r = area.current!.getBoundingClientRect()
    commit({
      ...hsv,
      s: clamp((e.clientX - r.left) / r.width, 0, 1) * 100,
      v: clamp(1 - (e.clientY - r.top) / r.height, 0, 1) * 100,
    })
  }

  const onAreaKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 1
    const keys: Record<string, Partial<HSV>> = {
      ArrowLeft: { s: clamp(hsv.s - step, 0, 100) },
      ArrowRight: { s: clamp(hsv.s + step, 0, 100) },
      ArrowUp: { v: clamp(hsv.v + step, 0, 100) },
      ArrowDown: { v: clamp(hsv.v - step, 0, 100) },
    }
    const change = keys[e.key]
    if (!change) return
    e.preventDefault()
    commit({ ...hsv, ...change })
  }

  const hueColor = `hsl(${hsv.h} 100% 50%)`

  return (
    <Popover>
      <PopoverTrigger
        id={id}
        disabled={disabled}
        aria-label={compact ? label : `${label}, ${current}`}
        className={cn(
          "inline-flex h-9 shrink-0 items-center gap-2 rounded-md border border-input bg-background px-2.5 text-sm transition-colors outline-none hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 dark:bg-input/30",
          compact && "size-9 justify-center px-0",
          className
        )}
      >
        <span
          aria-hidden
          className="size-4 shrink-0 rounded-[3px] ring-1 ring-foreground/15"
          style={{ backgroundColor: current }}
        />
        {!compact && (
          <span className="font-mono text-xs tracking-wide uppercase tabular-nums">
            {current.slice(1)}
          </span>
        )}
      </PopoverTrigger>

      <PopoverContent align="start" className="w-64 gap-3 p-3">
        <div
          ref={area}
          role="application"
          aria-roledescription="color area"
          aria-label="Saturation and brightness"
          tabIndex={0}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            pickArea(e)
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId)) pickArea(e)
          }}
          onKeyDown={onAreaKey}
          className="relative h-36 w-full cursor-crosshair touch-none rounded-md outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50"
          style={{
            backgroundColor: hueColor,
            backgroundImage:
              "linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)",
          }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-[4px] border-2 border-white shadow-[0_0_0_1px_rgb(0_0_0/0.25),0_1px_3px_rgb(0_0_0/0.3)]"
            style={{
              left: `${hsv.s}%`,
              top: `${100 - hsv.v}%`,
              backgroundColor: current,
            }}
          />
        </div>

        <input
          type="range"
          aria-label="Hue"
          min={0}
          max={360}
          step={1}
          value={Math.round(hsv.h) % 360}
          onChange={(e) => commit({ ...hsv, h: Number(e.target.value) % 360 })}
          style={{ "--hue": hueColor } as React.CSSProperties}
          className="h-3 w-full cursor-pointer appearance-none rounded-[3px] bg-[linear-gradient(to_right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-[4px] [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-white [&::-moz-range-thumb]:bg-[var(--hue)] [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:-mt-0.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-[4px] [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:bg-[var(--hue)] [&::-webkit-slider-thumb]:shadow-[0_0_0_1px_rgb(0_0_0/0.25)]"
        />

        <div className="flex items-center gap-2">
          <Input
            aria-label="Hex value"
            spellCheck={false}
            autoComplete="off"
            maxLength={7}
            value={draft ?? current.toUpperCase()}
            onChange={(e) => {
              const text = e.target.value
              setDraft(text)
              const hex = normalizeHex(text)
              if (hex) commit(hexToHsv(hex))
            }}
            onBlur={() => setDraft(null)}
            className="h-8 font-mono text-xs uppercase"
          />
          <span
            aria-hidden
            className="size-8 shrink-0 rounded-md ring-1 ring-foreground/15"
            style={{ backgroundColor: current }}
          />
        </div>

        {swatches && swatches.length > 0 && (
          <div role="group" aria-label="Swatches" className="grid grid-cols-8 gap-1.5">
            {swatches.map((color) => {
              const hex = normalizeHex(color)
              if (!hex) return null
              return (
                <button
                  key={hex}
                  type="button"
                  aria-label={hex}
                  title={hex}
                  onClick={() => commit(hexToHsv(hex))}
                  className={cn(
                    "aspect-square rounded-[3px] ring-1 ring-foreground/15 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    hex === current && "ring-2 ring-foreground"
                  )}
                  style={{ backgroundColor: hex }}
                />
              )
            })}
          </div>
        )}
      </PopoverContent>

      {name && <input type="hidden" name={name} value={current} />}
    </Popover>
  )
}

export { ColorPicker }
