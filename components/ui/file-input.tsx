"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type DragEvent,
  type ReactNode,
} from "react"
import { AnimatePresence, motion } from "motion/react"
import { ImageIcon, UploadIcon, XIcon } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import { fast, withAnimated } from "@/lib/motion"
import { cn } from "@/lib/utils"

type FileRejection = {
  file: File
  reason: "type" | "size" | "count"
  message: string
}

type FileInputProps = Omit<
  ComponentProps<"input">,
  "type" | "value" | "defaultValue" | "onChange" | "size" | "children"
> & {
  /** Visual design. `image` is single-file and previews the picked image. */
  variant?: "field" | "dropzone" | "button" | "image"
  /** Controlled files. */
  value?: File[]
  onValueChange?: (files: File[]) => void
  /** Largest allowed file, in bytes. */
  maxSize?: number
  /** Most files allowed when `multiple` is set. */
  maxFiles?: number
  /** Text of the picker (button text, drop-zone title). */
  label?: ReactNode
  /** Hint line, for example the accepted types and size. */
  description?: ReactNode
  /** Called with the files that were refused and why. */
  onReject?: (rejections: FileRejection[]) => void
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  const units = ["KB", "MB", "GB"]
  let n = bytes / 1024
  let i = 0
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024
    i++
  }
  return `${n >= 10 ? Math.round(n) : n.toFixed(1)} ${units[i]}`
}

// Same rules as the native `accept` attribute, which the browser only applies
// to the picker and not to dropped files.
function matchesAccept(file: File, accept?: string) {
  if (!accept) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
    .some((t) =>
      t.startsWith(".")
        ? name.endsWith(t)
        : t.endsWith("/*")
          ? type.startsWith(t.slice(0, -1))
          : type === t
    )
}

const fileKey = (f: File) => `${f.name}:${f.size}:${f.lastModified}`

const focus =
  "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50"
const invalid =
  "has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-3 has-[input[aria-invalid=true]]:ring-destructive/20"
const dragOver = "data-dragging:border-ring data-dragging:bg-muted"

function FileInputBase({
  className,
  variant = "field",
  value,
  onValueChange,
  maxSize,
  maxFiles,
  label,
  description,
  onReject,
  multiple: multipleProp,
  accept,
  disabled,
  id,
  "aria-invalid": ariaInvalid,
  "aria-describedby": describedBy,
  ...props
}: FileInputProps) {
  const multiple = variant === "image" ? false : Boolean(multipleProp)
  const inputRef = useRef<HTMLInputElement>(null)
  const [inner, setInner] = useState<File[]>([])
  const [dragging, setDragging] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const files = value ?? inner
  const baseId = useId()
  const descId = `${baseId}-description`
  const errorId = `${baseId}-errors`

  // Keep the native input in step with the list, so a surrounding <form>
  // submits exactly the files shown (including after one is removed).
  const sync = (next: File[]) => {
    const input = inputRef.current
    if (!input) return
    try {
      const dt = new DataTransfer()
      next.forEach((f) => dt.items.add(f))
      input.files = dt.files
    } catch {
      // DataTransfer is unavailable: the native input keeps its own state.
    }
  }

  const commit = (next: File[]) => {
    const changed =
      next.length !== files.length || next.some((f, i) => f !== files[i])
    if (changed) {
      setInner(next)
      onValueChange?.(next)
    }
    sync(next)
  }

  const add = (incoming: File[]) => {
    if (!incoming.length) return
    const rejected: FileRejection[] = []
    const ok: File[] = []
    for (const file of incoming) {
      if (!matchesAccept(file, accept))
        rejected.push({
          file,
          reason: "type",
          message: `${file.name} is not an accepted file type.`,
        })
      else if (maxSize !== undefined && file.size > maxSize)
        rejected.push({
          file,
          reason: "size",
          message: `${file.name} is larger than ${formatBytes(maxSize)}.`,
        })
      else ok.push(file)
    }

    let next = files
    if (!multiple) {
      if (ok.length) next = [ok[0]]
    } else {
      const seen = new Set(files.map(fileKey))
      const fresh = ok.filter((f) => !seen.has(fileKey(f)))
      next = [...files, ...fresh]
      if (maxFiles !== undefined && next.length > maxFiles) {
        for (const f of next.slice(maxFiles))
          rejected.push({
            file: f,
            reason: "count",
            message: `Only ${maxFiles} file${maxFiles === 1 ? "" : "s"} allowed, so ${f.name} was not added.`,
          })
        next = next.slice(0, maxFiles)
      }
    }
    setErrors(rejected.map((r) => r.message))
    if (rejected.length) onReject?.(rejected)
    commit(next)
  }

  const clear = () => {
    setErrors([])
    commit([])
  }
  const remove = (index: number) => {
    setErrors([])
    commit(files.filter((_, i) => i !== index))
  }

  // Image preview: the object URL is made and released in the effect and set
  // straight on the <img>, so it also survives StrictMode's extra mount.
  const first = variant === "image" ? files[0] : undefined
  const isImage = Boolean(first?.type.startsWith("image/"))
  const previewRef = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const img = previewRef.current
    if (!first || !img || !isImage) return
    const url = URL.createObjectURL(first)
    img.src = url
    return () => URL.revokeObjectURL(url)
  }, [first, isImage])

  const drop = disabled
    ? {}
    : {
        onDragEnter: (e: DragEvent<HTMLLabelElement>) => {
          e.preventDefault()
          setDragging(true)
        },
        onDragOver: (e: DragEvent<HTMLLabelElement>) => {
          e.preventDefault()
          e.dataTransfer.dropEffect = "copy"
          setDragging(true)
        },
        onDragLeave: (e: DragEvent<HTMLLabelElement>) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null))
            setDragging(false)
        },
        onDrop: (e: DragEvent<HTMLLabelElement>) => {
          e.preventDefault()
          setDragging(false)
          add(Array.from(e.dataTransfer.files))
        },
      }

  const describedIds =
    [
      describedBy,
      description ? descId : null,
      errors.length ? errorId : null,
    ]
      .filter(Boolean)
      .join(" ") || undefined

  // The real input stays in the tab order and is announced by screen readers;
  // the styled label around it is what people see and click.
  const input = (
    <input
      {...props}
      ref={inputRef}
      id={id}
      type="file"
      className="sr-only"
      multiple={multiple}
      accept={accept}
      disabled={disabled}
      aria-invalid={ariaInvalid}
      aria-describedby={describedIds}
      onChange={(e) => add(Array.from(e.target.files ?? []))}
    />
  )

  const dragAttr = dragging ? { "data-dragging": "" } : {}
  const summary =
    files.length === 0
      ? "No file chosen"
      : files.length === 1
        ? files[0].name
        : `${files.length} files selected`
  const pickText = multiple ? "Choose files" : "Choose file"
  const descriptionNode = description ? (
    <p id={descId} className="text-sm text-muted-foreground">
      {description}
    </p>
  ) : null

  const showList =
    files.length > 0 && (variant === "dropzone" || (variant === "button" && multiple))

  return (
    <div
      data-slot="file-input"
      data-variant={variant}
      className={cn(
        "flex w-full flex-col gap-2",
        variant === "image" && "w-fit",
        disabled && "pointer-events-none opacity-50",
        className
      )}
    >
      {variant === "field" && (
        <div
          {...dragAttr}
          className={cn(
            "flex h-9 w-full overflow-hidden rounded-lg border border-input bg-background/60 text-sm transition-colors",
            focus,
            invalid,
            dragOver
          )}
        >
          <label
            {...drop}
            className="flex min-w-0 flex-1 cursor-pointer items-center hover:bg-muted/30"
          >
            {input}
            <span className="flex h-full shrink-0 items-center border-r bg-muted/60 px-3 font-medium">
              {label ?? pickText}
            </span>
            <span
              className={cn(
                "min-w-0 flex-1 truncate px-3",
                files.length ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {summary}
            </span>
          </label>
          {files.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              className="my-auto me-1"
              aria-label="Clear selection"
              onClick={clear}
            >
              <XIcon />
            </Button>
          )}
        </div>
      )}

      {variant === "dropzone" && (
        <label
          {...drop}
          {...dragAttr}
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-input bg-background/60 px-6 py-8 text-center text-sm transition-colors hover:bg-muted/40",
            focus,
            invalid,
            dragOver
          )}
        >
          {input}
          <UploadIcon className="size-5 text-muted-foreground" />
          <span className="font-medium">
            {label ??
              (multiple
                ? "Drag and drop files, or click to browse"
                : "Drag and drop a file, or click to browse")}
          </span>
          {descriptionNode}
        </label>
      )}

      {variant === "button" && (
        <div className="flex min-w-0 items-center gap-3">
          <label
            {...drop}
            {...dragAttr}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "cursor-pointer",
              focus,
              invalid,
              dragOver
            )}
          >
            {input}
            <UploadIcon />
            {label ?? pickText}
          </label>
          <span
            className={cn(
              "min-w-0 flex-1 truncate text-sm",
              files.length ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {summary}
          </span>
          {files.length > 0 && !multiple && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Clear selection"
              onClick={clear}
            >
              <XIcon />
            </Button>
          )}
        </div>
      )}

      {variant === "image" && (
        <div className="relative size-24">
          <label
            {...drop}
            {...dragAttr}
            className={cn(
              "flex size-full cursor-pointer flex-col items-center justify-center gap-1 overflow-hidden rounded-lg border border-dashed border-input bg-background/60 text-xs text-muted-foreground transition-colors hover:bg-muted/40",
              focus,
              invalid,
              dragOver
            )}
          >
            {input}
            {isImage ? (
              // Blob URL of the picked file: next/image cannot optimize it.
              // eslint-disable-next-line @next/next/no-img-element
              <img ref={previewRef} alt="" className="size-full object-cover" />
            ) : (
              <>
                <ImageIcon className="size-5" />
                {label ?? "Upload"}
              </>
            )}
          </label>
          {files.length > 0 && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              className="absolute top-1 right-1 bg-background/80 backdrop-blur-md hover:bg-background"
              aria-label="Remove image"
              onClick={clear}
            >
              <XIcon />
            </Button>
          )}
        </div>
      )}

      {variant !== "dropzone" && descriptionNode}

      <AnimatePresence initial={false}>
        {showList && (
          <motion.ul
            key="files"
            aria-label="Selected files"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={fast}
            className="flex flex-col divide-y overflow-hidden rounded-lg border bg-card/60 text-sm"
          >
            {files.map((f, i) => (
              <li
                key={fileKey(f)}
                className="flex items-center gap-3 py-1.5 pr-1.5 pl-3"
              >
                <span className="min-w-0 flex-1 truncate">{f.name}</span>
                <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {formatBytes(f.size)}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => remove(i)}
                >
                  <XIcon />
                </Button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>

      {errors.length > 0 && (
        <div id={errorId} role="alert" className="flex flex-col gap-0.5">
          {errors.map((message) => (
            <p key={message} className="text-sm text-destructive">
              {message}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

const FileInput = withAnimated(FileInputBase)

export { FileInput }
export type { FileInputProps, FileRejection }
