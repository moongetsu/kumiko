// title: Drop zone
// note: Drag files onto the area or click it. Picked files are listed with their size and can be removed one by one.

import { FileInput } from "@/components/ui/file-input"

export default function Demo() {
  return (
    <FileInput
      className="max-w-md"
      variant="dropzone"
      multiple
      accept="image/*,.pdf"
      maxSize={10 * 1024 * 1024}
      description="Images or PDF, up to 10 MB each."
    />
  )
}
