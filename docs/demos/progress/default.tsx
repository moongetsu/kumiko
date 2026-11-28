import { useEffect, useState } from "react"
import { Progress } from "@/components/ui/progress"

export const controls = {
  value: { value: 60, min: 0, max: 100, step: 1 },
}

const STEPS = [25, 65, 90, 45]

export default function Demo({ value }: { value?: number }) {
  const [step, setStep] = useState(1)

  useEffect(() => {
    if (value !== undefined) return
    const id = setInterval(() => {
      setStep((s) => (s + 1) % STEPS.length)
    }, 1400)
    return () => clearInterval(id)
  }, [value])

  return <Progress value={value ?? STEPS[step]} className="w-72" />
}
