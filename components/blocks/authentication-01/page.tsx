"use client"

import { useState } from "react"
import {
  EyeIcon,
  EyeOffIcon,
  FingerprintIcon,
  KeyRoundIcon,
} from "lucide-react"

import {
  GithubIcon,
  GoogleIcon,
  MicrosoftIcon,
} from "@/components/blocks/auth-icons"
import { Logo } from "@/components/docs/logo"
import { Button } from "@/components/ui/button"
import { Card, CardFooter } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldLabel, FieldSeparator } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

// Joined provider grid: hairlines come from the 1px gap over a border-colored
// background, so every cell stays a crisp square.
const providerGrid =
  "grid grid-cols-3 gap-px overflow-hidden rounded-lg border bg-border bg-clip-padding"
const providerCell =
  "h-16 flex-col gap-1.5 rounded-none border-0 bg-card text-xs text-muted-foreground shadow-none hover:bg-muted hover:text-foreground focus-visible:z-10 focus-visible:ring-0 focus-visible:inset-ring-2 focus-visible:inset-ring-ring/60 dark:bg-card dark:hover:bg-muted [&_svg:not([class*='size-'])]:size-5"

// Grouped fields: one bordered panel, hairline dividers, borderless inputs.
const fieldPanel =
  "flex flex-col divide-y overflow-hidden rounded-lg border bg-background/60 transition-[border-color,box-shadow] has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 dark:bg-input/30"
const fieldRow =
  "gap-1 px-3 pt-2.5 pb-1.5 transition-colors has-[input:focus-visible]:bg-muted/50"
const rowLabel = "text-xs font-medium text-muted-foreground"
const rowInput =
  "h-7 rounded-none border-0 bg-transparent px-0 py-0 focus-visible:ring-0 dark:bg-transparent"

function Corners() {
  return (
    <>
      {[
        "-top-2 -left-2 border-t border-l",
        "-top-2 -right-2 border-t border-r",
        "-bottom-2 -left-2 border-b border-l",
        "-right-2 -bottom-2 border-r border-b",
      ].map((c) => (
        <span
          key={c}
          aria-hidden
          className={cn("absolute size-3 border-foreground/20", c)}
        />
      ))}
    </>
  )
}

export default function Page() {
  const [show, setShow] = useState(false)
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">
      <main className="relative flex w-full max-w-sm flex-col gap-6">
        <header className="flex flex-col items-center gap-4 text-center">
          <a
            href="#"
            className="flex items-center justify-center rounded-md text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Logo className="size-8" />
            <span className="sr-only">SwiftlyLabs</span>
          </a>
          <div className="flex flex-col gap-1">
            <h1 className="text-xl font-semibold tracking-tight">
              Welcome back
            </h1>
            <p className="text-sm text-muted-foreground">
              Sign in to your SwiftlyLabs account to continue.
            </p>
          </div>
        </header>

        <div className="relative">
          <Corners />
          <Card className="gap-0 rounded-lg py-0">
            <form
              className="flex flex-col gap-5 p-5 sm:p-6"
              onSubmit={(e) => e.preventDefault()}
            >
              <div
                role="group"
                aria-label="Sign in with a provider"
                className={providerGrid}
              >
                <Button
                  variant="outline"
                  type="button"
                  aria-label="Sign in with Google"
                  className={providerCell}
                >
                  <GoogleIcon />
                  Google
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  aria-label="Sign in with Microsoft"
                  className={providerCell}
                >
                  <MicrosoftIcon />
                  Microsoft
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  aria-label="Sign in with GitHub"
                  className={providerCell}
                >
                  <GithubIcon />
                  GitHub
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  className={cn(
                    providerCell,
                    "col-span-3 h-10 flex-row gap-2 text-sm text-foreground [&_svg:not([class*='size-'])]:size-4"
                  )}
                >
                  <KeyRoundIcon />
                  Continue with single sign-on
                </Button>
              </div>

              <FieldSeparator className="text-xs">
                Or continue with email
              </FieldSeparator>

              <div className={fieldPanel}>
                <Field className={fieldRow}>
                  <FieldLabel htmlFor="email" className={rowLabel}>
                    Email
                  </FieldLabel>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    className={rowInput}
                  />
                </Field>
                <Field className={fieldRow}>
                  <div className="flex items-center justify-between gap-2">
                    <FieldLabel htmlFor="password" className={rowLabel}>
                      Password
                    </FieldLabel>
                    <a
                      href="#"
                      className="rounded-sm text-xs text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Input
                      id="password"
                      type={show ? "text" : "password"}
                      autoComplete="current-password"
                      required
                      className={rowInput}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      className="-mr-1 rounded-md text-muted-foreground"
                      aria-label={show ? "Hide password" : "Show password"}
                      aria-pressed={show}
                      onClick={() => setShow((s) => !s)}
                    >
                      {show ? <EyeOffIcon /> : <EyeIcon />}
                    </Button>
                  </div>
                </Field>
              </div>

              <Field orientation="horizontal">
                <Checkbox id="remember" />
                <FieldLabel htmlFor="remember" className="font-normal">
                  Keep me signed in
                </FieldLabel>
              </Field>

              <div className="flex flex-col gap-2">
                <Button type="submit" size="lg">
                  Sign in
                </Button>
                <Button
                  variant="outline"
                  type="button"
                  size="lg"
                  className="shadow-none"
                >
                  <FingerprintIcon />
                  Sign in with a passkey
                </Button>
              </div>
            </form>
            <CardFooter className="justify-center rounded-b-lg text-muted-foreground">
              <p>
                No account?{" "}
                <a
                  href="#"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Sign up
                </a>
              </p>
            </CardFooter>
          </Card>
        </div>

        <p className="text-center text-xs text-balance text-muted-foreground">
          By continuing you agree to the{" "}
          <a
            href="#"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Terms
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Privacy Policy
          </a>
          .
        </p>
      </main>
    </div>
  )
}
