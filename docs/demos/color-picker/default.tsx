"use client"

import { useState } from "react"
import { ColorPicker } from "@/components/ui/color-picker"

export default function Demo() {
  const [color, setColor] = useState("#3a7d68")
  return (
    <div className="flex items-center gap-3">
      <ColorPicker value={color} onValueChange={setColor} label="Accent color" />
      <p className="text-sm text-muted-foreground">
        Selected <span className="font-mono text-foreground">{color.toUpperCase()}</span>
      </p>
    </div>
  )
}
