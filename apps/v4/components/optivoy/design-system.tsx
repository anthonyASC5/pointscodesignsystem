"use client"

import { useEffect, useRef, useState } from "react"
import {
  Check,
  ChevronDown,
  Command,
  Copy,
  Download,
  ExternalLink,
  Grid2X2,
  Layers,
  Loader2,
  Menu,
  Minus,
  Moon,
  Plus,
  Search,
  Sun,
  X,
} from "lucide-react"
import { Checkbox, Dialog, Slider, Switch, Tabs } from "radix-ui"

import { Button } from "@/registry/bases/radix/ui/button"

import "./design-system.css"

const sections = [
  "Overview",
  "Brand",
  "Colors",
  "Typography",
  "Buttons",
  "Inputs",
  "Components",
  "Patterns",
]
const palette = [
  {
    name: "Ink",
    hex: "#111111",
    token: "--ink",
    use: "Primary text · Actions",
  },
  {
    name: "Graphite",
    hex: "#454545",
    token: "--graphite",
    use: "Secondary text",
  },
  { name: "Stone", hex: "#737373", token: "--stone", use: "Supporting text" },
  { name: "Mist", hex: "#E5E5E5", token: "--mist", use: "Borders · Dividers" },
  {
    name: "Cloud",
    hex: "#F5F5F5",
    token: "--cloud",
    use: "Secondary surfaces",
  },
  {
    name: "White",
    hex: "#FFFFFF",
    token: "--white",
    use: "Primary background",
  },
]
const tokenCSS = `:root {\n  --background: #ffffff;\n  --foreground: #111111;\n  --primary: #111111;\n  --primary-foreground: #ffffff;\n  --secondary: #f5f5f5;\n  --secondary-foreground: #111111;\n  --muted: #f5f5f5;\n  --muted-foreground: #737373;\n  --border: #e5e5e5;\n  --input: #e5e5e5;\n  --ring: #737373;\n  --radius: 0.375rem;\n}\n`

function Mark({ small = false }: { small?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`ov-mark ${small ? "ov-mark-small" : ""}`}
    >
      <i />
      <i />
      <i />
    </span>
  )
}
function SectionTitle({
  title,
  description,
  tag,
}: {
  title: string
  description: string
  tag: string
}) {
  return (
    <div className="ov-section-heading">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <span className="ov-tag">{tag}</span>
    </div>
  )
}
function CopyButton({
  value,
  label = "Copy",
  onCopy,
}: {
  value: string
  label?: string
  onCopy: (value: string) => void
}) {
  return (
    <button className="ov-copy" onClick={() => onCopy(value)}>
      <Copy size={13} />
      {label}
    </button>
  )
}

export function DesignSystem() {
  const [active, setActive] = useState("Overview")
  const [dark, setDark] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [toast, setToast] = useState("")
  const [query, setQuery] = useState("")
  const [loading, setLoading] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [tab, setTab] = useState("preview")
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState("")
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const loadingTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const searchRef = useRef<HTMLInputElement>(null)

  function announce(message: string) {
    setToast(message)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(""), 3000)
  }
  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      announce("Copied to clipboard")
    } catch {
      const previousFocus = document.activeElement
      const selection = document.createElement("textarea")
      selection.value = value
      selection.className = "ov-clipboard-fallback"
      selection.setAttribute("readonly", "")
      document.body.appendChild(selection)
      selection.select()
      let copied = false
      try {
        copied = document.execCommand("copy")
      } finally {
        selection.remove()
        if (previousFocus instanceof HTMLElement)
          previousFocus.focus({ preventScroll: true })
      }
      announce(
        copied
          ? "Copied to clipboard"
          : "Clipboard unavailable. Use Export tokens to download the palette."
      )
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([tokenCSS], { type: "text/css" }))
    const link = document.createElement("a")
    link.href = url
    link.download = "optivoy-tokens.css"
    link.click()
    URL.revokeObjectURL(url)
    announce("Design tokens exported")
  }
  function navigate(name: string) {
    setActive(name)
    setMobileNav(false)
    setQuery("")
    document
      .getElementById(name.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth", block: "start" })
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(
              entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1)
            )
      },
      { rootMargin: "-10% 0px -65% 0px" }
    )
    sections.forEach((name) => {
      const el = document.getElementById(name.toLowerCase())
      if (el) observer.observe(el)
    })
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === "Escape") {
        setMobileNav(false)
        setQuery("")
      }
    }
    window.addEventListener("keydown", shortcut)
    return () => {
      observer.disconnect()
      window.removeEventListener("keydown", shortcut)
      if (toastTimer.current) clearTimeout(toastTimer.current)
      if (loadingTimer.current) clearTimeout(loadingTimer.current)
    }
  }, [])

  return (
    <div className={`optivoy ${dark ? "ov-dark" : ""}`}>
      <a href="#overview" className="ov-skip">
        Skip to content
      </a>
      <aside
        id="optivoy-navigation"
        className={`ov-sidebar ${mobileNav ? "ov-nav-open" : ""}`}
      >
        <a
          href="#overview"
          className="ov-wordmark"
          onClick={() => navigate("Overview")}
        >
          <Mark small />
          OPTIVOY<span className="ov-brand-dot">®</span>
        </a>
        <div className="ov-sidebar-caption">
          Design system <span>v1.0</span>
        </div>
        <div className="ov-sidebar-rule" />
        <span className="ov-nav-label">WORKSPACE</span>
        <nav aria-label="Design system sections">
          {sections.map((name, i) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              className={active === name ? "is-active" : ""}
              aria-current={active === name ? "location" : undefined}
              onClick={(event) => {
                event.preventDefault()
                navigate(name)
              }}
            >
              <span>
                {i === 0 ? (
                  <Grid2X2 size={16} />
                ) : (
                  <span className="ov-nav-number">
                    {String(i).padStart(2, "0")}
                  </span>
                )}
                {name}
              </span>
              {active === name && <span className="ov-active-dot" />}
            </a>
          ))}
        </nav>
        <div className="ov-sidebar-note">
          <Layers size={19} />
          <p>
            One system.
            <br />
            Every touchpoint.
          </p>
          <span>Built on shadcn/ui</span>
        </div>
        <div className="ov-sidebar-bottom">
          <span>Made for OPTIVOY</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </aside>

      <div className="ov-page">
        <header className="ov-topbar">
          <div className="ov-breadcrumb">
            <button
              className="ov-mobile-menu"
              aria-label="Toggle navigation"
              aria-expanded={mobileNav}
              aria-controls="optivoy-navigation"
              onClick={() => setMobileNav(!mobileNav)}
            >
              {mobileNav ? <X size={18} /> : <Menu size={18} />}
            </button>
            <span>Workspace</span>
            <span className="ov-slash">/</span>
            <strong>Design system</strong>
          </div>
          <div className="ov-toolbar">
            <div className="ov-search">
              <Search size={15} />
              <input
                ref={searchRef}
                aria-label="Search sections"
                placeholder="Find a component…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              <kbd>⌘ K</kbd>
              {query && (
                <div className="ov-search-results">
                  {sections
                    .filter((name) =>
                      name.toLowerCase().includes(query.toLowerCase())
                    )
                    .map((name) => (
                      <button key={name} onClick={() => navigate(name)}>
                        {name}
                      </button>
                    ))}
                  {!sections.some((name) =>
                    name.toLowerCase().includes(query.toLowerCase())
                  ) && <p>No sections found.</p>}
                </div>
              )}
            </div>
            <span className="ov-toolbar-divider" />
            <button
              className="ov-icon-button"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={() => setDark(!dark)}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <span className="ov-avatar">OV</span>
          </div>
        </header>

        <main className="ov-content">
          <section id="overview" className="ov-overview">
            <div className="ov-eyebrow">
              <span /> THE OPTIVOY FOUNDATION{" "}
              <span className="ov-version">VERSION 1.0</span>
            </div>
            <div className="ov-hero-line">
              <h1>
                Less noise.
                <br />
                <span>More intention.</span>
              </h1>
              <div className="ov-hero-actions">
                <Button onClick={() => navigate("Components")}>
                  Explore components <Grid2X2 size={15} />
                </Button>
                <Button variant="outline" onClick={download}>
                  <Download size={15} /> Export tokens
                </Button>
              </div>
            </div>
            <p className="ov-intro">
              A shared visual language for everything we build. Considered
              typography,
              <br className="ov-desktop-break" /> purposeful components, and the
              clarity of black and white.
            </p>
            <div className="ov-overview-meta">
              <span>
                <span className="ov-tiny-square" /> Monochrome by design
              </span>
              <span>Built with shadcn/ui</span>
              <span>Designed to work together</span>
            </div>
          </section>

          <section id="brand" className="ov-section">
            <SectionTitle
              title="The brand, distilled."
              description="A clear identity. Built to be recognized, never to distract."
              tag="FOUNDATION"
            />
            <div className="ov-brand-grid">
              <div className="ov-brand-tile ov-brand-light">
                <div className="ov-brand-lockup">
                  <Mark />
                  <span>
                    OPTIVOY<sup>®</sup>
                  </span>
                </div>
                <div className="ov-tile-caption">
                  <span>Primary lockup</span>
                  <span>Light surface</span>
                </div>
              </div>
              <div className="ov-brand-tile ov-brand-dark">
                <div className="ov-brand-lockup">
                  <Mark />
                  <span>
                    OPTIVOY<sup>®</sup>
                  </span>
                </div>
                <div className="ov-tile-caption">
                  <span>Inverse lockup</span>
                  <span>Dark surface</span>
                </div>
              </div>
            </div>
            <div className="ov-principles">
              <p>
                <strong>
                  01 <span>Clarity first</span>
                </strong>
                Make the important things obvious.
              </p>
              <p>
                <strong>
                  02 <span>Quiet confidence</span>
                </strong>
                Say more with fewer elements.
              </p>
              <p>
                <strong>
                  03 <span>Consistent by nature</span>
                </strong>
                Familiar, wherever you find us.
              </p>
            </div>
          </section>

          <section id="colors" className="ov-section">
            <SectionTitle
              title="A spectrum of simplicity."
              description="Six neutrals. Endless possibilities. Click a swatch to copy its value."
              tag="COLORS"
            />
            <div className="ov-palette">
              {palette.map((color) => (
                <button
                  key={color.name}
                  className="ov-swatch"
                  onClick={() => copy(color.hex)}
                  aria-label={`Copy ${color.name} ${color.hex}`}
                >
                  <span
                    className="ov-swatch-color"
                    style={{ background: `var(${color.token})` }}
                  >
                    <Copy size={16} />
                  </span>
                  <span className="ov-swatch-name">
                    {color.name}
                    <span>{color.hex}</span>
                  </span>
                  <span className="ov-swatch-use">{color.use}</span>
                </button>
              ))}
            </div>
            <div className="ov-note">
              <span className="ov-note-symbol">i</span>
              <p>
                Color has a job. Use contrast to create hierarchy, and
                whitespace to give it room.
              </p>
              <CopyButton value={tokenCSS} label="Copy tokens" onCopy={copy} />
            </div>
          </section>

          <section id="typography" className="ov-section">
            <SectionTitle
              title="Words with presence."
              description="Geist for expression and clarity. Geist Mono for the details."
              tag="TYPOGRAPHY"
            />
            <div className="ov-type-feature">
              <div className="ov-type-aa">
                Aa<span>GEIST SANS</span>
              </div>
              <div className="ov-type-description">
                <h3>
                  Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm
                  <br />
                  Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz
                </h3>
                <p>0123456789 & @ # % + =</p>
                <div>
                  <span>Regular 400</span>
                  <span>Medium 500</span>
                  <span>Semibold 600</span>
                </div>
              </div>
            </div>
            <div className="ov-type-scale">
              {[
                {
                  name: "Display",
                  text: "Make room for clarity.",
                  size: "56 / 60",
                  cls: "display",
                },
                {
                  name: "Heading 1",
                  text: "Good design feels inevitable.",
                  size: "36 / 44",
                  cls: "heading1",
                },
                {
                  name: "Heading 2",
                  text: "Every detail has a purpose.",
                  size: "28 / 36",
                  cls: "heading2",
                },
                {
                  name: "Heading 3",
                  text: "Build something considered.",
                  size: "20 / 28",
                  cls: "heading3",
                },
                {
                  name: "Body",
                  text: "A shared foundation for thoughtful digital experiences.",
                  size: "16 / 26",
                  cls: "body",
                },
                {
                  name: "Mono",
                  text: "const clarity = true;",
                  size: "14 / 22",
                  cls: "mono",
                },
              ].map((type) => (
                <div className="ov-type-row" key={type.name}>
                  <span>{type.name}</span>
                  <p className={`ov-type-${type.cls}`}>{type.text}</p>
                  <code>{type.size}</code>
                </div>
              ))}
            </div>
          </section>

          <section id="buttons" className="ov-section">
            <SectionTitle
              title="A clear next step."
              description="Consistent actions, with a hierarchy that makes sense."
              tag="BUTTONS"
            />
            <div className="ov-example-box">
              <div className="ov-example-top">
                <span>Variants</span>
                <CopyButton
                  value={
                    '<Button>Primary</Button>\n<Button variant="outline">Secondary</Button>\n<Button variant="ghost">Ghost</Button>'
                  }
                  onCopy={copy}
                />
              </div>
              <div className="ov-button-row">
                <div>
                  <Button onClick={() => announce("Primary action selected")}>
                    Primary action
                  </Button>
                  <span>Primary</span>
                </div>
                <div>
                  <Button
                    variant="outline"
                    onClick={() => announce("Secondary action selected")}
                  >
                    Secondary action
                  </Button>
                  <span>Secondary</span>
                </div>
                <div>
                  <Button
                    variant="secondary"
                    onClick={() => announce("Subtle action selected")}
                  >
                    Subtle action
                  </Button>
                  <span>Subtle</span>
                </div>
                <div>
                  <Button
                    variant="ghost"
                    onClick={() => announce("Ghost action selected")}
                  >
                    Ghost action
                  </Button>
                  <span>Ghost</span>
                </div>
                <div>
                  <Button variant="link" onClick={() => navigate("Inputs")}>
                    Text link <ExternalLink size={13} />
                  </Button>
                  <span>Link</span>
                </div>
              </div>
            </div>
            <div className="ov-two-col">
              <div className="ov-example-box">
                <div className="ov-example-top">
                  <span>Sizes</span>
                  <code>sm / default / lg</code>
                </div>
                <div className="ov-inline-demo">
                  <Button
                    size="sm"
                    onClick={() => announce("Small button selected")}
                  >
                    Small
                  </Button>
                  <Button onClick={() => announce("Default button selected")}>
                    Default
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => announce("Large button selected")}
                  >
                    Large
                  </Button>
                  <Button
                    size="icon"
                    aria-label="Add item"
                    onClick={() => announce("Item added")}
                  >
                    <Plus size={17} />
                  </Button>
                </div>
              </div>
              <div className="ov-example-box">
                <div className="ov-example-top">
                  <span>States</span>
                  <code>interactive / disabled</code>
                </div>
                <div className="ov-inline-demo">
                  <Button
                    onClick={() => {
                      setLoading(true)
                      loadingTimer.current = setTimeout(() => {
                        setLoading(false)
                        announce("Action completed")
                      }, 1200)
                    }}
                    disabled={loading}
                  >
                    {loading && <Loader2 size={15} className="ov-spin" />}
                    {loading ? "Loading…" : "Try loading"}
                  </Button>
                  <Button disabled>Disabled</Button>
                  <Button
                    variant="outline"
                    onClick={() => announce("Changes saved")}
                  >
                    <Check size={15} />
                    With icon
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section id="inputs" className="ov-section">
            <SectionTitle
              title="A little input. A lot of possibility."
              description="Forms that feel familiar, with clear labels and useful feedback."
              tag="INPUTS"
            />
            <div className="ov-two-col">
              <div className="ov-example-box ov-form-demo">
                <label htmlFor="name-demo">Full name</label>
                <input
                  id="name-demo"
                  className="ov-input"
                  placeholder="e.g. Alex Morgan"
                />
                <span className="ov-help">The name you’d like us to use.</span>
                <label htmlFor="email-demo">Email address</label>
                <input
                  id="email-demo"
                  className="ov-input"
                  type="email"
                  placeholder="you@company.com"
                />
                <label htmlFor="role-demo">Your role</label>
                <div className="ov-select-wrap">
                  <select
                    id="role-demo"
                    className="ov-input"
                    defaultValue="designer"
                  >
                    <option value="designer">Designer</option>
                    <option value="developer">Developer</option>
                    <option value="product">Product manager</option>
                  </select>
                  <ChevronDown size={15} />
                </div>
              </div>
              <div className="ov-example-box ov-form-demo">
                <label htmlFor="message-demo">
                  Message <span className="ov-optional">Optional</span>
                </label>
                <textarea
                  id="message-demo"
                  className="ov-input"
                  placeholder="Tell us what you have in mind…"
                  rows={3}
                />
                <label htmlFor="disabled-demo">Disabled input</label>
                <input
                  id="disabled-demo"
                  className="ov-input"
                  placeholder="This field is unavailable"
                  disabled
                />
                <label htmlFor="error-demo">Validation example</label>
                <input
                  id="error-demo"
                  className="ov-input ov-input-error"
                  aria-invalid="true"
                  aria-describedby="validation-help"
                  defaultValue="alex@"
                />
                <span id="validation-help" className="ov-help">
                  ⓘ Enter a complete email address.
                </span>
              </div>
            </div>
            <div className="ov-example-box ov-controls">
              <label>
                <Checkbox.Root className="ov-checkbox" defaultChecked>
                  <Checkbox.Indicator>
                    <Check size={12} />
                  </Checkbox.Indicator>
                </Checkbox.Root>{" "}
                I agree to the terms
              </label>
              <label>
                <Switch.Root
                  className="ov-switch"
                  checked={notifications}
                  onCheckedChange={setNotifications}
                >
                  <Switch.Thumb />
                </Switch.Root>{" "}
                Notifications {notifications ? "on" : "off"}
              </label>
              <div className="ov-slider-wrap">
                <span>Volume</span>
                <Slider.Root
                  className="ov-slider"
                  defaultValue={[60]}
                  max={100}
                  step={1}
                  aria-label="Volume"
                >
                  <Slider.Track>
                    <Slider.Range />
                  </Slider.Track>
                  <Slider.Thumb aria-label="Volume" />
                </Slider.Root>
              </div>
            </div>
          </section>

          <section id="components" className="ov-section">
            <SectionTitle
              title="Small parts. A complete language."
              description="Everyday building blocks, ready to work together."
              tag="COMPONENTS"
            />
            <div className="ov-two-col">
              <div className="ov-example-box">
                <div className="ov-example-top">
                  <span>Badges & avatars</span>
                  <code>status / identity</code>
                </div>
                <div className="ov-badges">
                  <span className="ov-badge ov-badge-solid">Default</span>
                  <span className="ov-badge">Secondary</span>
                  <span className="ov-badge ov-badge-outline">Outline</span>
                  <span className="ov-badge">
                    <Check size={12} /> Complete
                  </span>
                </div>
                <div className="ov-avatar-demo">
                  <div className="ov-avatar-stack">
                    <span>AM</span>
                    <span>JL</span>
                    <span>SK</span>
                    <span>+3</span>
                  </div>
                  <p>
                    Better, together.<span>Avatar group · 32px</span>
                  </p>
                </div>
              </div>
              <div className="ov-example-box">
                <div className="ov-example-top">
                  <span>Feedback</span>
                  <code>inform / confirm</code>
                </div>
                <div className="ov-alert">
                  <Check size={17} />
                  <div>
                    <strong>You’re all set.</strong>
                    <p>Your changes have been saved successfully.</p>
                  </div>
                </div>
                <div className="ov-feedback-actions">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      announce(
                        "This is a toast notification. Clear, brief, and out of the way."
                      )
                    }
                  >
                    Show toast
                  </Button>
                  <Dialog.Root>
                    <Dialog.Trigger asChild>
                      <Button variant="outline" size="sm">
                        Open dialog
                      </Button>
                    </Dialog.Trigger>
                    <Dialog.Portal>
                      <Dialog.Overlay className="ov-dialog-overlay" />
                      <Dialog.Content
                        className={`optivoy ov-dialog ${dark ? "ov-dark" : ""}`}
                      >
                        <Dialog.Title>Make it official.</Dialog.Title>
                        <Dialog.Description>
                          Dialogs focus attention on one decision. This example
                          confirms an action without leaving the page.
                        </Dialog.Description>
                        <div className="ov-dialog-actions">
                          <Dialog.Close asChild>
                            <Button variant="outline">Cancel</Button>
                          </Dialog.Close>
                          <Dialog.Close asChild>
                            <Button
                              onClick={() => announce("Changes confirmed")}
                            >
                              Confirm changes
                            </Button>
                          </Dialog.Close>
                        </div>
                        <Dialog.Close
                          className="ov-dialog-close"
                          aria-label="Close dialog"
                        >
                          <X size={18} />
                        </Dialog.Close>
                      </Dialog.Content>
                    </Dialog.Portal>
                  </Dialog.Root>
                </div>
              </div>
            </div>
            <div className="ov-two-col">
              <div className="ov-example-box ov-tabs-example">
                <Tabs.Root defaultValue="account">
                  <Tabs.List
                    className="ov-tabs-list"
                    aria-label="Settings examples"
                  >
                    <Tabs.Trigger value="account">Account</Tabs.Trigger>
                    <Tabs.Trigger value="preferences">Preferences</Tabs.Trigger>
                    <Tabs.Trigger value="security">Security</Tabs.Trigger>
                  </Tabs.List>
                  <Tabs.Content value="account">
                    <h3>Your space, your details.</h3>
                    <p>Manage your profile and personal information.</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate("Patterns")}
                    >
                      Edit profile
                    </Button>
                  </Tabs.Content>
                  <Tabs.Content value="preferences">
                    <h3>Make yourself at home.</h3>
                    <p>Choose the appearance that works for you.</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setDark(!dark)}
                    >
                      Toggle appearance
                    </Button>
                  </Tabs.Content>
                  <Tabs.Content value="security">
                    <h3>A little peace of mind.</h3>
                    <p>Review your password and account protection.</p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        announce("Security example: your account is protected.")
                      }
                    >
                      Check security
                    </Button>
                  </Tabs.Content>
                </Tabs.Root>
              </div>
              <div className="ov-example-box ov-accordion">
                <span className="ov-component-label">Accordion</span>
                {[
                  {
                    q: "What is the OPTIVOY design system?",
                    a: "A common set of visual foundations and interface components for building consistent OPTIVOY experiences.",
                  },
                  {
                    q: "How do I use the tokens?",
                    a: "Export the CSS tokens at the top of the page, then reference the custom properties in your styles.",
                  },
                  {
                    q: "Can I customize the components?",
                    a: "Yes. These shadcn components are designed to be owned and adapted while keeping a consistent visual language.",
                  },
                ].map((item) => (
                  <details key={item.q}>
                    <summary>
                      {item.q}
                      <Plus size={15} />
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section id="patterns" className="ov-section">
            <SectionTitle
              title="See the system come together."
              description="Foundations become experiences. Here’s a simple example."
              tag="PATTERNS"
            />
            <div className="ov-pattern">
              <div className="ov-pattern-toolbar">
                <div className="ov-segmented">
                  <button
                    className={tab === "preview" ? "is-selected" : ""}
                    onClick={() => setTab("preview")}
                  >
                    <Grid2X2 size={13} />
                    Preview
                  </button>
                  <button
                    className={tab === "tokens" ? "is-selected" : ""}
                    onClick={() => setTab("tokens")}
                  >
                    <Command size={13} />
                    Tokens
                  </button>
                </div>
                <span>Account / Create workspace</span>
              </div>
              {tab === "preview" ? (
                <div className="ov-pattern-preview">
                  <form
                    className="ov-workspace-card"
                    onSubmit={(event) => {
                      event.preventDefault()
                      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                        setEmailError("Enter a valid work email address.")
                        return
                      }
                      setEmailError("")
                      announce(
                        "Workspace example completed. You’re ready to build."
                      )
                    }}
                    noValidate
                  >
                    <Mark small />
                    <h3>A place for your next big idea.</h3>
                    <p>Create your OPTIVOY workspace and make it happen.</p>
                    <label htmlFor="workspace-email">Work email</label>
                    <input
                      id="workspace-email"
                      className="ov-input"
                      type="email"
                      placeholder="you@company.com"
                      value={email}
                      aria-invalid={!!emailError}
                      aria-describedby={
                        emailError ? "workspace-error" : undefined
                      }
                      onChange={(event) => {
                        setEmail(event.target.value)
                        setEmailError("")
                      }}
                      required
                    />
                    {emailError && (
                      <p className="ov-help" id="workspace-error">
                        {emailError}
                      </p>
                    )}
                    <Button type="submit">Create workspace</Button>
                    <span className="ov-workspace-note">
                      Interactive example · No account is created
                    </span>
                  </form>
                </div>
              ) : (
                <div className="ov-token-preview">
                  <CopyButton value={tokenCSS} onCopy={copy} />
                  <pre>{tokenCSS}</pre>
                </div>
              )}
            </div>
          </section>
          <section className="ov-section ov-foundation-details">
            <SectionTitle
              title="Consistency is in the details."
              description="A simple set of rules to keep every interface in rhythm."
              tag="TOKENS"
            />
            <div className="ov-detail-grid">
              <div>
                <h3>Spacing</h3>
                <div className="ov-spacing">
                  {[4, 8, 16, 24, 32, 48].map((size) => (
                    <div key={size}>
                      <span style={{ width: size }} />
                      <code>{size}</code>
                    </div>
                  ))}
                </div>
                <p>A 4px base, with room to breathe.</p>
              </div>
              <div>
                <h3>Corner radius</h3>
                <div className="ov-radii">
                  {[0, 4, 6, 12].map((size) => (
                    <div key={size}>
                      <span style={{ borderRadius: size }} />
                      <code>{size}px</code>
                    </div>
                  ))}
                </div>
                <p>6px for controls. 12px for containers.</p>
              </div>
              <div>
                <h3>Interaction</h3>
                <div className="ov-motion-sample">
                  <span />
                  <Minus size={18} />
                  <span />
                </div>
                <p>150ms ease. Respect reduced motion.</p>
              </div>
            </div>
          </section>
          <footer className="ov-footer">
            <a className="ov-wordmark" href="#overview">
              <Mark small />
              OPTIVOY
            </a>
            <span>Considered down to the last pixel.</span>
            <button onClick={() => navigate("Overview")}>Back to top</button>
          </footer>
        </main>
      </div>
      <div
        className={`ov-toast ${toast ? "ov-toast-visible" : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast && (
          <>
            <Check size={16} />
            <span>{toast}</span>
            <button
              aria-label="Dismiss notification"
              onClick={() => setToast("")}
            >
              <X size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  )
}
