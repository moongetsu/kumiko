// title: Button
// note: A compact picker for toolbars and forms. The file name sits beside the button.

import { FileInput } from "@/components/ui/file-input"

export default function Demo() {
  return (
    <FileInput
      className="max-w-md"
      variant="button"
      label="Attach file"
      description="PDF only."
      accept=".pdf"
    />
  )
}
