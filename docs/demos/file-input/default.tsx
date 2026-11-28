import { FileInput } from "@/components/ui/file-input"

export const controls = {
  variant: {
    value: "field",
    options: ["field", "dropzone", "button", "image"],
  },
  multiple: { value: false },
  disabled: { value: false },
}

type Props = {
  variant?: "field" | "dropzone" | "button" | "image"
  multiple?: boolean
  disabled?: boolean
}

export default function Demo({ variant, multiple, disabled }: Props) {
  return (
    <FileInput
      className="max-w-sm"
      variant={variant}
      multiple={multiple}
      disabled={disabled}
      description="Up to 5 MB each."
      maxSize={5 * 1024 * 1024}
    />
  )
}
