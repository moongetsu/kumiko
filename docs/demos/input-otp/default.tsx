import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export const controls = {
  variant: {
    value: "joined",
    options: ["joined", "separate", "underline", "filled"],
  },
  disabled: { value: false },
}

type Props = {
  variant?: "joined" | "separate" | "underline" | "filled"
  disabled?: boolean
}

export default function Demo({ variant, disabled }: Props) {
  return (
    <InputOTP maxLength={6} variant={variant} disabled={disabled}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}
