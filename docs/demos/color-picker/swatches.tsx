// title: Swatches
// note: Preset colors in the panel. Clicking one sets the value, and the area and hue slider follow it.

"use client"

import { useState } from "react"
import { ColorPicker } from "@/components/ui/color-picker"

const swatches = [
  "#0c8661", "#3a7d68", "#2563eb", "#7c3aed",
  "#db2777", "#dc2626", "#ea580c", "#ca8a04",
]

export default function Demo() {
  const [color, setColor] = useState("#2563eb")
  return <ColorPicker value={color} onValueChange={setColor} swatches={swatches} label="Highlight color" />
}
