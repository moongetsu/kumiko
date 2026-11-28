"use client"

import { useState } from "react"
import { CheckIcon, QuoteIcon } from "lucide-react"

import {
  GithubIcon,
  GoogleIcon,
  MicrosoftIcon,
} from "@/components/blocks/auth-icons"
import { Logo } from "@/components/docs/logo"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const rules = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "A number", test: (p: string) => /\d/.test(p) },
  { label: "An uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "A symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
]

const strengthLabels = ["Too weak", "Weak", "Fair", "Good", "Strong"]

const providerGrid =
  "grid grid-cols-3 gap-px overflow-hidden rounded-lg border bg-border bg-clip-padding"
const providerCell =
  "h-16 flex-col gap-1.5 rounded-none border-0 bg-card text-xs text-muted-foreground shadow-none hover:bg-muted hover:text-foreground focus-visible:z-10 focus-visible:ring-0 focus-visible:inset-ring-2 focus-visible:inset-ring-ring/60 dark:bg-card dark:hover:bg-muted [&_svg:not([class*='size-'])]:size-5"

const fieldPanel =
  "flex flex-col divide-y overflow-hidden rounded-lg border bg-card/70 backdrop-blur-md transition-[border-color,box-shadow] has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-ring/50"
const fieldRow =
  "min-w-0 gap-1 px-3 pt-2.5 pb-1.5 transition-colors has-[input:focus-visible]:bg-muted/50"
const rowLabel = "text-xs font-medium text-muted-foreground"
const rowInput =
  "h-7 rounded-none border-0 bg-transparent px-0 py-0 focus-visible:ring-0 dark:bg-transparent"

// Bare logo mark. The logo uses currentColor, so it takes the foreground color
// and flips between light and dark mode.
const logoMark = "flex items-center justify-center rounded-md text-foreground"

const facts = [
  { term: "Identity", value: "SAML and OIDC" },
  { term: "Provisioning", value: "SCIM" },
  { term: "Compliance", value: "Audit logs" },
]

export default function Page() {
  const [password, setPassword] = useState("")
  const passed = rules.filter((r) => r.test(password)).length
  const complete = passed === rules.length

  return (
    <div className="grid min-h-svh bg-background lg:grid-cols-2">
      <aside className="relative hidden flex-col justify-between gap-10 overflow-hidden border-r bg-card/40 p-10 lg:flex">
        <a
          href="#"
          className="relative flex w-fit items-center gap-3 rounded-md font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className={cn(logoMark, "size-9")}>
            <Logo className="size-5" />
          </span>
          SwiftlyLabs
        </a>
        <div className="relative flex max-w-md flex-col gap-3">
          <Card className="gap-5 rounded-lg p-6">
            <figure className="flex flex-col gap-5">
              <span
                aria-hidden
                className="flex size-8 items-center justify-center rounded-md border bg-background/60 text-muted-foreground"
              >
                <QuoteIcon className="size-4" />
              </span>
              <blockquote className="text-lg leading-relaxed font-medium text-balance">
                We moved our whole fleet onto SwiftlyLabs in a weekend. Sign-in
                through our identity provider just worked.
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t pt-4">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold"
                >
                  AM
                </span>
                <span className="flex flex-col">
                  <span className="font-medium">Alex Moreau</span>
                  <span className="text-muted-foreground">
                    Head of Platform at Northwind
                  </span>
                </span>
              </figcaption>
            </figure>
          </Card>
          <dl className="grid grid-cols-3 divide-x rounded-lg border bg-card/60 backdrop-blur-md">
            {facts.map((f) => (
              <div key={f.term} className="flex flex-col gap-0.5 px-4 py-3">
                <dt className="text-xs text-muted-foreground">{f.term}</dt>
                <dd className="text-sm font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>

      <main className="relative flex items-center justify-center overflow-hidden px-4 py-10 sm:px-6 md:p-10">
        <form
          className="relative flex w-full max-w-sm flex-col gap-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <header className="flex flex-col gap-4">
            <a
              href="#"
              className={cn(
                logoMark,
                "size-11 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 lg:hidden"
              )}
            >
              <Logo className="size-6" />
              <span className="sr-only">SwiftlyLabs</span>
            </a>
            <div className="flex flex-col gap-1">
              <h1 className="text-xl font-semibold tracking-tight">
                Create your account
              </h1>
              <p className="text-sm text-muted-foreground">
                Free for 14 days. No credit card required.
              </p>
            </div>
          </header>

          <div
            role="group"
            aria-label="Sign up with a provider"
            className={providerGrid}
          >
            <Button
              variant="outline"
              type="button"
              aria-label="Sign up with Google"
              className={providerCell}
            >
              <GoogleIcon />
              Google
            </Button>
            <Button
              variant="outline"
              type="button"
              aria-label="Sign up with Microsoft"
              className={providerCell}
            >
              <MicrosoftIcon />
              Microsoft
            </Button>
            <Button
              variant="outline"
              type="button"
              aria-label="Sign up with GitHub"
              className={providerCell}
            >
              <GithubIcon />
              GitHub
            </Button>
          </div>

          <FieldSeparator className="text-xs">Or with email</FieldSeparator>

          <div className={fieldPanel}>
            <div className="grid grid-cols-2 divide-x">
              <Field className={fieldRow}>
                <FieldLabel htmlFor="first" className={rowLabel}>
                  First name
                </FieldLabel>
                <Input
                  id="first"
                  autoComplete="given-name"
                  required
                  className={rowInput}
                />
              </Field>
              <Field className={fieldRow}>
                <FieldLabel htmlFor="last" className={rowLabel}>
                  Last name
                </FieldLabel>
                <Input
                  id="last"
                  autoComplete="family-name"
                  required
                  className={rowInput}
                />
              </Field>
            </div>
            <Field className={fieldRow}>
              <FieldLabel htmlFor="work-email" className={rowLabel}>
                Work email
              </FieldLabel>
              <Input
                id="work-email"
                type="email"
                placeholder="you@company.com"
                autoComplete="email"
                aria-describedby="work-email-hint"
                required
                className={rowInput}
              />
              <FieldDescription id="work-email-hint" className="pb-1 text-xs">
                Teams with single sign-on are redirected to their provider.
              </FieldDescription>
            </Field>
            <Field className={cn(fieldRow, "gap-2 pb-3")}>
              <div className="flex flex-col gap-1">
                <FieldLabel htmlFor="new-password" className={rowLabel}>
                  Password
                </FieldLabel>
                <Input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  aria-describedby="password-rules"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={rowInput}
                />
              </div>
              <div className="flex items-center gap-3">
                <div aria-hidden className="grid flex-1 grid-cols-4 gap-1">
                  {rules.map((r, i) => (
                    <span
                      key={r.label}
                      className={cn(
                        "h-1.5 transition-colors motion-reduce:transition-none",
                        i >= passed
                          ? "bg-foreground/10"
                          : complete
                            ? "bg-[var(--brand,var(--primary))]"
                            : "bg-foreground/45"
                      )}
                    />
                  ))}
                </div>
                <span
                  aria-live="polite"
                  className={cn(
                    "w-16 text-right text-xs font-medium",
                    complete ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {password && (
                    <>
                      <span className="sr-only">Password strength: </span>
                      {strengthLabels[passed]}
                    </>
                  )}
                </span>
              </div>
              <ul
                id="password-rules"
                className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs"
              >
                {rules.map((r) => {
                  const ok = r.test(password)
                  return (
                    <li
                      key={r.label}
                      className={cn(
                        "flex items-center gap-1.5 transition-colors motion-reduce:transition-none",
                        ok ? "text-foreground" : "text-muted-foreground"
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-3.5 shrink-0 items-center justify-center rounded-sm border transition-colors motion-reduce:transition-none",
                          ok &&
                            "border-transparent bg-[var(--brand,var(--primary))] text-[var(--brand-foreground,var(--primary-foreground))]"
                        )}
                      >
                        {ok && (
                          <CheckIcon className="size-2.5" strokeWidth={3} />
                        )}
                      </span>
                      {r.label}
                      <span className="sr-only">
                        {ok ? ", met" : ", not met"}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </Field>
          </div>

          <Field orientation="horizontal">
            <Checkbox id="terms" required />
            <FieldLabel htmlFor="terms" className="font-normal">
              I agree to the Terms and Privacy Policy
            </FieldLabel>
          </Field>

          <Button type="submit" size="lg" disabled={!complete}>
            Create account
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <a
              href="#"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Sign in
            </a>
          </p>
        </form>
      </main>
    </div>
  )
}
