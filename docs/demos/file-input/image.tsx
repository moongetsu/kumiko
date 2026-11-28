// title: Image
// note: A square tile for avatars and covers. The picked image is previewed in place.

import { FileInput } from "@/components/ui/file-input"

export default function Demo() {
  return (
    <FileInput
      variant="image"
      accept="image/*"
      maxSize={2 * 1024 * 1024}
      label="Upload"
      description="PNG or JPG, up to 2 MB."
    />
  )
}
