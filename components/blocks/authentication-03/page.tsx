"use client"

import { useState } from "react"
import {
  ArrowLeftIcon,
  Building2Icon,
  CheckIcon,
  FingerprintIcon,
  MailIcon,
  ShieldCheckIcon,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { Logo } from "@/components/docs/logo"
import { Button } from "@/components/ui/button"
import { Card, CardFooter } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { cn } from "@/lib/utils"

type Step = "email" | "sso" | "code"

const optionGrid =
  "grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border bg-clip-padding"
const optionCell =
  "h-16 flex-col gap-1.5 rounded-none border-0 bg-card text-xs text-muted-foreground shadow-none hover:bg-muted hover:text-foreground focus-visible:z-10 focus-visible:ring-0 focus-visible:inset-ring-2 focus-visible:inset-ring-ring/60 dark:bg-card dark:hover:bg-muted"

const fieldPanel =
  "flex flex-col divide-y overflow-hidden rounded-lg border bg-background/60 transition-[border-color,box-shadow] has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50 dark:bg-input/30"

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
  const [step, setStep] = useState<Step>("email")
  const [email, setEmail] = useState("")
  const domain = email.split("@")[1]
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-background px-4 py-10 sm:px-6">
      <main className="relative flex w-full max-w-sm flex-col gap-6">
        <a
          href="#"
          className="mx-auto flex items-center justify-center rounded-md text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Logo className="size-8" />
          <span className="sr-only">SwiftlyLabs</span>
        </a>

        <div className="relative">
          <Corners />
          <Card className="gap-0 rounded-lg py-0">
            <motion.div
              key={step}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="p-5 sm:p-6"
            >
              {step === "email" && (
                <form
                  className="flex flex-col gap-5"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setStep("sso")
                  }}
                >
                  <header className="flex flex-col gap-1 text-center">
                    <h1 className="text-xl font-semibold tracking-tight">
                      Sign in to your workspace
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      Enter your work email. We find the right way in.
                    </p>
                  </header>
                  <div className={fieldPanel}>
                    <Field className="gap-1 px-3 pt-2.5 pb-1.5 transition-colors has-[input:focus-visible]:bg-muted/50">
                      <FieldLabel
                        htmlFor="sso-email"
                        className="text-xs font-medium text-muted-foreground"
                      >
                        Work email
                      </FieldLabel>
                      <Input
                        id="sso-email"
                        type="email"
                        placeholder="you@company.com"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-7 rounded-none border-0 bg-transparent px-0 py-0 focus-visible:ring-0 dark:bg-transparent"
                      />
                    </Field>
                  </div>
                  <Button type="submit" size="lg">
                    Continue
                  </Button>
                  <FieldSeparator className="text-xs">
                    Or sign in without a password
                  </FieldSeparator>
                  <div
                    role="group"
                    aria-label="Passwordless options"
                    className={optionGrid}
                  >
                    <Button
                      variant="outline"
                      type="button"
                      aria-label="Sign in with a passkey"
                      className={optionCell}
                    >
                      <FingerprintIcon className="size-5" />
                      Passkey
                    </Button>
                    <Button
                      variant="outline"
                      type="button"
                      className={optionCell}
                      disabled={!email}
                      onClick={() => setStep("code")}
                    >
                      <MailIcon className="size-5" />
                      Email me a code
                    </Button>
                  </div>
                </form>
              )}

              {step === "sso" && (
                <div className="flex flex-col gap-5">
                  <header className="flex flex-col gap-1 text-center">
                    <h1 className="text-xl font-semibold tracking-tight">
                      Your team uses single sign-on
                    </h1>
                    <p className="text-sm text-muted-foreground">
                      You are redirected to your identity provider to finish
                      signing in.
                    </p>
                  </header>
                  <div className="flex flex-col divide-y rounded-lg border bg-background/60 dark:bg-input/30">
                    <div className="flex items-center gap-3 px-3 py-3">
                      <span
                        aria-hidden
                        className="flex size-9 shrink-0 items-center justify-center rounded-md border bg-muted"
                      >
                        <Building2Icon className="size-4" />
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <span className="truncate font-medium">
                          {domain || "Your domain"}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Single sign-on detected
                        </span>
                      </div>
                      <span
                        aria-hidden
                        className="flex size-5 shrink-0 items-center justify-center rounded-sm bg-[var(--brand,var(--primary))] text-[var(--brand-foreground,var(--primary-foreground))]"
                      >
                        <CheckIcon className="size-3.5" strokeWidth={3} />
                      </span>
                    </div>
                    <p className="truncate px-3 py-2.5 text-xs text-muted-foreground">
                      Signing in as{" "}
                      <span className="font-medium text-foreground">
                        {email}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button size="lg">
                      <ShieldCheckIcon />
                      Continue with SSO
                    </Button>
                    <Button
                      variant="ghost"
                      size="lg"
                      onClick={() => setStep("email")}
                    >
                      <ArrowLeftIcon />
                      Use a different email
                    </Button>
                  </div>
                </div>
              )}

              {step === "code" && (
                <form
                  className="flex flex-col gap-5"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <header className="flex flex-col gap-1 text-center">
                    <h1 className="text-xl font-semibold tracking-tight">
                      Check your email
                    </h1>
                    <p className="text-sm break-words text-muted-foreground">
                      We sent a 6-digit code to{" "}
                      <span className="font-medium text-foreground">
                        {email}
                      </span>
                      .
                    </p>
                  </header>
                  <Field className="items-center gap-3">
                    <FieldLabel htmlFor="otp" className="sr-only">
                      Verification code
                    </FieldLabel>
                    <InputOTP
                      id="otp"
                      maxLength={6}
                      autoComplete="one-time-code"
                      containerClassName="justify-center"
                      autoFocus
                    >
                      <InputOTPGroup className="bg-background/60 dark:bg-transparent">
                        {Array.from({ length: 6 }, (_, i) => (
                          <InputOTPSlot
                            key={i}
                            index={i}
                            className="size-11 text-base font-medium first:rounded-l-md last:rounded-r-md"
                          />
                        ))}
                      </InputOTPGroup>
                    </InputOTP>
                    <FieldDescription className="text-center text-xs">
                      Did not get it?{" "}
                      <a href="#" className="underline underline-offset-4">
                        Resend code
                      </a>
                    </FieldDescription>
                  </Field>
                  <div className="flex flex-col gap-2">
                    <Button type="submit" size="lg">
                      Verify
                    </Button>
                    <Button
                      variant="ghost"
                      type="button"
                      size="lg"
                      onClick={() => setStep("email")}
                    >
                      <ArrowLeftIcon />
                      Back
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
            <CardFooter className="justify-center gap-2 rounded-b-lg text-xs text-muted-foreground">
              <ShieldCheckIcon aria-hidden className="size-3.5 shrink-0" />
              Protected by single sign-on, passkeys and audit logs.
            </CardFooter>
          </Card>
        </div>
      </main>
    </div>
  )
}
