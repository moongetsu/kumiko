// title: Invalid
// note: Set aria-invalid on the slots to show the error state in any style.

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

const variants = ["joined", "separate", "underline", "filled"] as const

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-6">
      {variants.map((variant) => (
        <InputOTP
          key={variant}
          maxLength={6}
          variant={variant}
          defaultValue="123456"
        >
          <InputOTPGroup>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <InputOTPSlot key={i} index={i} aria-invalid />
            ))}
          </InputOTPGroup>
        </InputOTP>
      ))}
    </div>
  )
}
