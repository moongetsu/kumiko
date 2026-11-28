// title: Compact
// note: Only the color square, for toolbars and dense forms. The hex value is in the panel.

"use client"

import { useState } from "react"
import { ColorPicker } from "@/components/ui/color-picker"

export default function Demo() {
  const [color, setColor] = useState("#dc2626")
  return <ColorPicker compact value={color} onValueChange={setColor} label="Text color" />
}
