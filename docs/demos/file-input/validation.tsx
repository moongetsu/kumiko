// title: Validation
// note: Files outside accept, maxSize or maxFiles are refused, for the picker and for drops. onReject reports them and a message shows under the control.

"use client"

import { useState } from "react"
import { FileInput } from "@/components/ui/file-input"
import { Label } from "@/components/ui/label"

export default function Demo() {
  const [files, setFiles] = useState<File[]>([])
  const [refused, setRefused] = useState(0)

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Label htmlFor="attachments">Attachments</Label>
      <FileInput
        id="attachments"
        variant="dropzone"
        multiple
        accept=".png,.jpg,.pdf"
        maxSize={1024 * 1024}
        maxFiles={3}
        value={files}
        onValueChange={setFiles}
        onReject={(r) => setRefused((n) => n + r.length)}
        description="PNG, JPG or PDF. Up to 3 files, 1 MB each."
      />
      <p className="text-sm text-muted-foreground">
        {files.length} added, {refused} refused
      </p>
    </div>
  )
}
