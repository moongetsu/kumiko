"use client"

import { Switch as SwitchPrimitive } from "@base-ui/react/switch"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { usePress, spring, withAnimated } from "@/lib/motion"

function SwitchBase({
  className,
  size = "default",
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: "sm" | "default"
}) {
  const press = usePress()
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      render={<motion.span {...press} />}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-md border border-transparent data-[size=sm]:rounded-[4px] transition-all outline-none group-has-[:focus-visible]/field-label:border-transparent group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[size=default]:h-[26px] data-[size=default]:w-[44px] data-[size=sm]:h-[14px] data-[size=sm]:w-[24px] dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:bg-[var(--brand,var(--primary))] data-unchecked:bg-foreground/15 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        render={<motion.span layout transition={spring} />}
        className="pointer-events-none block rounded-[5px] bg-white group-data-[size=sm]/switch:rounded-[2px] shadow-[0_2px_4px_rgb(0_0_0/0.2),0_0_0_0.5px_rgb(0_0_0/0.05)] ring-0 transition-transform group-data-[size=default]/switch:size-[22px] group-data-[size=sm]/switch:size-3 group-data-[size=default]/switch:data-checked:translate-x-[18px] group-data-[size=sm]/switch:data-checked:translate-x-[calc(100%-2px)] group-data-[size=default]/switch:data-unchecked:translate-x-0.5 group-data-[size=sm]/switch:data-unchecked:translate-x-0"
      />
    </SwitchPrimitive.Root>
  )
}

const Switch = withAnimated(SwitchBase)

export { Switch }
