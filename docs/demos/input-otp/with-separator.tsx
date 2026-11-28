import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export const controls = {
  variant: {
    value: "joined",
    options: ["joined", "separate", "underline", "filled"],
  },
}

type Props = { variant?: "joined" | "separate" | "underline" | "filled" }

export default function Demo({ variant }: Props) {
  return (
    <InputOTP maxLength={6} variant={variant}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}
