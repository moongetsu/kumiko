"use client"

import { type ComponentProps, createContext, useContext } from "react"
import { cn } from "@/lib/utils"
import { OTPInput, OTPInputContext } from "input-otp"
import { MinusIcon } from "lucide-react"
import { motion } from "motion/react"
import { spring, useAnimated, withAnimated } from "@/lib/motion"

type InputOTPVariant = "joined" | "separate" | "underline" | "filled"

// Set by <InputOTP variant>, read by its groups and slots.
const VariantContext = createContext<InputOTPVariant>("joined")

// Only the joined strip is one shape, so only it gets a group-level error ring.
const groupStyles: Record<InputOTPVariant, string> = {
  joined:
    "rounded-lg has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40",
  separate: "gap-2",
  underline: "gap-2",
  filled: "gap-2",
}

const slotStyles: Record<InputOTPVariant, string> = {
  // One bordered strip, cells share their edges.
  joined:
    "size-9 border-y border-r border-input first:rounded-l-lg first:border-l last:rounded-r-lg data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:data-[active=true]:aria-invalid:ring-destructive/40",
  // Each digit in its own bordered square.
  separate:
    "size-10 rounded-lg border border-input bg-background/60 aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[active=true]:border-ring data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40 dark:data-[active=true]:aria-invalid:ring-destructive/40",
  // No box: a neutral line under each digit, thicker for the active one.
  underline:
    "h-11 w-9 border-b-2 border-input text-base data-[active=true]:border-foreground data-[active=true]:bg-foreground/5",
  // Borderless grey squares that turn white while typing.
  filled:
    "size-10 rounded-lg border border-transparent bg-muted aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-[active=true]:border-ring data-[active=true]:bg-background data-[active=true]:ring-3 data-[active=true]:ring-ring/50 data-[active=true]:aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 dark:data-[active=true]:aria-invalid:ring-destructive/40",
}

function InputOTPBase({
  className,
  containerClassName,
  variant = "joined",
  ...props
}: ComponentProps<typeof OTPInput> & {
  containerClassName?: string
  /** Look of the slots: one joined strip, separate squares, underlines or filled squares. */
  variant?: InputOTPVariant
}) {
  return (
    <VariantContext value={variant}>
      <OTPInput
        data-slot="input-otp"
        data-variant={variant}
        containerClassName={cn(
          "cn-input-otp flex items-center has-disabled:opacity-50",
          containerClassName
        )}
        spellCheck={false}
        className={cn("disabled:cursor-not-allowed", className)}
        {...props}
      />
    </VariantContext>
  )
}

function InputOTPGroup({ className, ...props }: ComponentProps<"div">) {
  const variant = useContext(VariantContext)
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "flex items-center",
        groupStyles[variant],
        className
      )}
      {...props}
    />
  )
}

function InputOTPSlot({
  index,
  className,
  ...props
}: ComponentProps<typeof motion.div> & {
  index: number
}) {
  const animated = useAnimated()
  const variant = useContext(VariantContext)
  const inputOTPContext = useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {}

  return (
    <motion.div
      data-slot="input-otp-slot"
      data-active={isActive}
      initial={false}
      animate={{ scale: animated && isActive ? 1.02 : 1 }}
      transition={spring}
      className={cn(
        "relative flex items-center justify-center text-sm transition-all outline-none aria-invalid:border-destructive data-[active=true]:z-10 data-[active=true]:aria-invalid:border-destructive",
        slotStyles[variant],
        className
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "h-4 w-px bg-foreground duration-1000",
              animated && "animate-caret-blink"
            )}
          />
        </div>
      )}
    </motion.div>
  )
}

function InputOTPSeparator({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-separator"
      className={cn(
        "flex items-center [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      role="separator"
      {...props}
    >
      <MinusIcon />
    </div>
  )
}

const InputOTP = withAnimated(InputOTPBase)

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator }
export type { InputOTPVariant }
