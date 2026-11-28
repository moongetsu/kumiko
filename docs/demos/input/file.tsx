// note: The default is the native file input. Switch the variant to compare it with the File Input designs, which add drag and drop, a file list, an image preview and size and type checks.

import { FileInput } from "@/components/ui/file-input"
import { Input } from "@/components/ui/input"

export const controls = {
  variant: {
    value: "native",
    options: ["native", "field", "dropzone", "button", "image"],
  },
  disabled: { value: false },
}

type Props = {
  variant?: "native" | "field" | "dropzone" | "button" | "image"
  disabled?: boolean
}

export default function Demo({ variant = "native", disabled }: Props) {
  if (variant === "native")
    return <Input type="file" className="max-w-xs" disabled={disabled} />
  return (
    <FileInput
      className="max-w-xs"
      variant={variant}
      multiple={variant === "dropzone"}
      disabled={disabled}
    />
  )
}
