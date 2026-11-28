import type { ComponentEntry, Group } from "./types"

export const groups: { id: Group; title: string }[] = [
  { id: "overlays", title: "Overlays" },
  { id: "menus", title: "Menus" },
  { id: "controls", title: "Controls & inputs" },
  { id: "disclosure", title: "Disclosure & navigation" },
  { id: "display", title: "Display" },
  { id: "chat", title: "Chat & AI" },
]

// Sorted by group (in `groups` order), then title.
export const components: ComponentEntry[] = [
  {
    slug: "alert-dialog",
    title: "Alert Dialog",
    group: "overlays",
    visual: true,
    description:
      "Modal dialog that interrupts the user for a destructive or important confirmation.",
  },
  {
    slug: "dialog",
    title: "Dialog",
    group: "overlays",
    visual: true,
    description:
      "Modal window layered over the page for focused tasks and forms.",
  },
  {
    slug: "drawer",
    title: "Drawer",
    group: "overlays",
    visual: true,
    description:
      "Swipeable panel that slides in from a screen edge, with drag-to-dismiss.",
  },
  {
    slug: "hover-card",
    title: "Hover Card",
    group: "overlays",
    visual: true,
    description:
      "Rich preview card that appears when hovering or focusing a trigger.",
  },
  {
    slug: "popover",
    title: "Popover",
    group: "overlays",
    visual: true,
    description: "Floating panel anchored to a trigger for contextual content.",
  },
  {
    slug: "sheet",
    title: "Sheet",
    group: "overlays",
    visual: true,
    description:
      "Side panel that slides in from an edge to hold supplementary content.",
  },
  {
    slug: "toast",
    title: "Toast",
    group: "overlays",
    visual: true,
    description:
      "Brief, stackable notifications that appear and dismiss on their own.",
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    group: "overlays",
    visual: true,
    description: "Small label that explains an element on hover or focus.",
  },
  {
    slug: "command",
    title: "Command",
    group: "menus",
    visual: true,
    description:
      "Searchable command palette with grouped, keyboard-navigable items.",
  },
  {
    slug: "context-menu",
    title: "Context Menu",
    group: "menus",
    visual: true,
    description: "Menu opened by right-click or long-press on an area.",
  },
  {
    slug: "dropdown-menu",
    title: "Dropdown Menu",
    group: "menus",
    visual: true,
    description: "Menu of actions opened from a trigger button.",
  },
  {
    slug: "menubar",
    title: "Menubar",
    group: "menus",
    visual: true,
    description: "Horizontal bar of menus, like a desktop application menu.",
  },
  {
    slug: "navigation-menu",
    title: "Navigation Menu",
    group: "menus",
    visual: true,
    description: "Site navigation with animated dropdown content panels.",
  },
  {
    slug: "autocomplete",
    title: "Autocomplete",
    group: "controls",
    visual: true,
    description:
      "Free-form text input with optional filtered suggestions.",
  },
  {
    slug: "button",
    title: "Button",
    group: "controls",
    visual: true,
    description: "Clickable button with variants and sizes.",
  },
  {
    slug: "button-group",
    title: "Button Group",
    group: "controls",
    visual: false,
    description: "Joins related buttons into one visually connected group.",
  },
  {
    slug: "calendar",
    title: "Calendar",
    group: "controls",
    visual: true,
    description: "Month grid for picking a date or a range of dates.",
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    group: "controls",
    visual: true,
    description: "Checkbox with an animated check mark.",
  },
  {
    slug: "combobox",
    title: "Combobox",
    group: "controls",
    visual: true,
    description:
      "Autocomplete input that filters a list of options as you type.",
  },
  {
    slug: "field",
    title: "Field",
    group: "controls",
    visual: false,
    description:
      "Layout primitives for form fields: labels, descriptions, errors, groups.",
  },
  {
    slug: "color-picker",
    title: "Color Picker",
    group: "controls",
    visual: true,
    description:
      "Color picker with a saturation and brightness area, hue slider, hex field and swatches.",
  },
  {
    slug: "file-input",
    title: "File Input",
    group: "controls",
    visual: true,
    description:
      "File picker in four designs: field, drop zone, button and image, with validation.",
  },
  {
    slug: "input",
    title: "Input",
    group: "controls",
    visual: true,
    description: "Single-line text input.",
  },
  {
    slug: "input-group",
    title: "Input Group",
    group: "controls",
    visual: false,
    description: "Input with leading or trailing addons, icons and buttons.",
  },
  {
    slug: "input-otp",
    title: "Input OTP",
    group: "controls",
    visual: true,
    description: "One-time-code input split into individual slots.",
  },
  {
    slug: "label",
    title: "Label",
    group: "controls",
    visual: false,
    description: "Accessible text label for form controls.",
  },
  {
    slug: "native-select",
    title: "Native Select",
    group: "controls",
    visual: true,
    description: "Styled wrapper around the native browser select element.",
  },
  {
    slug: "radio-group",
    title: "Radio Group",
    group: "controls",
    visual: true,
    description: "Set of radio options where only one can be selected.",
  },
  {
    slug: "select",
    title: "Select",
    group: "controls",
    visual: true,
    description: "Custom dropdown for choosing one value from a list.",
  },
  {
    slug: "slider",
    title: "Slider",
    group: "controls",
    visual: true,
    description: "Draggable control for choosing a value or range.",
  },
  {
    slug: "switch",
    title: "Switch",
    group: "controls",
    visual: true,
    description: "On/off toggle with a sliding thumb.",
  },
  {
    slug: "tag-input",
    title: "Tag Input",
    group: "controls",
    visual: true,
    description:
      "Creatable multi-value input for free-form tags.",
  },
  {
    slug: "textarea",
    title: "Textarea",
    group: "controls",
    visual: true,
    description: "Multi-line text input.",
  },
  {
    slug: "toggle",
    title: "Toggle",
    group: "controls",
    visual: true,
    description: "Two-state button that can be pressed on or off.",
  },
  {
    slug: "toggle-group",
    title: "Toggle Group",
    group: "controls",
    visual: true,
    description: "Group of toggles with single or multiple selection.",
  },
  {
    slug: "accordion",
    title: "Accordion",
    group: "disclosure",
    visual: true,
    description: "Vertically stacked sections that expand and collapse.",
  },
  {
    slug: "breadcrumb",
    title: "Breadcrumb",
    group: "disclosure",
    visual: true,
    description:
      "Trail of links showing the current location in the page hierarchy.",
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    group: "disclosure",
    visual: true,
    description: "Single region that expands and collapses with animation.",
  },
  {
    slug: "pagination",
    title: "Pagination",
    group: "disclosure",
    visual: true,
    description: "Page navigation with previous, next and numbered links.",
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    group: "disclosure",
    visual: true,
    description:
      "Collapsible application sidebar with groups, menus and mobile sheet.",
  },
  {
    slug: "tabs",
    title: "Tabs",
    group: "disclosure",
    visual: true,
    description: "Tabbed sections with default and line variants.",
  },
  {
    slug: "alert",
    title: "Alert",
    group: "display",
    visual: true,
    description: "Callout that highlights important information.",
  },
  {
    slug: "aspect-ratio",
    title: "Aspect Ratio",
    group: "display",
    visual: false,
    description:
      "Container that keeps its content at a fixed width-to-height ratio.",
  },
  {
    slug: "avatar",
    title: "Avatar",
    group: "display",
    visual: true,
    description: "User image with a fallback for initials or icons.",
  },
  {
    slug: "badge",
    title: "Badge",
    group: "display",
    visual: true,
    description: "Small label for status, counts or categories.",
  },
  {
    slug: "card",
    title: "Card",
    group: "display",
    visual: true,
    description: "Container with header, content and footer sections.",
  },
  {
    slug: "carousel",
    title: "Carousel",
    group: "display",
    visual: true,
    description: "Swipeable slideshow with previous and next controls.",
  },
  {
    slug: "chart",
    title: "Chart",
    group: "display",
    visual: true,
    description: "Themed wrappers and tooltips for Recharts charts.",
  },
  {
    slug: "direction",
    title: "Direction",
    group: "display",
    visual: false,
    description: "Provider and hook for left-to-right or right-to-left layout.",
  },
  {
    slug: "empty",
    title: "Empty",
    group: "display",
    visual: false,
    description: "Placeholder shown when there is no content or data.",
  },
  {
    slug: "item",
    title: "Item",
    group: "display",
    visual: false,
    description:
      "Flexible row layout for media, title, description and actions.",
  },
  {
    slug: "kbd",
    title: "Kbd",
    group: "display",
    visual: false,
    description: "Styled keyboard key indicator.",
  },
  {
    slug: "progress",
    title: "Progress",
    group: "display",
    visual: true,
    description: "Bar showing how far a task has progressed.",
  },
  {
    slug: "resizable",
    title: "Resizable",
    group: "display",
    visual: true,
    description: "Panel groups with draggable handles to resize them.",
  },
  {
    slug: "scroll-area",
    title: "Scroll Area",
    group: "display",
    visual: true,
    description: "Custom-styled scrollable region with themed scrollbars.",
  },
  {
    slug: "separator",
    title: "Separator",
    group: "display",
    visual: false,
    description: "Thin line that divides content, horizontal or vertical.",
  },
  {
    slug: "flow",
    title: "Flow",
    group: "display",
    visual: true,
    description:
      "Directed flow diagram of nodes and connectors, with parallel branches.",
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    group: "display",
    visual: false,
    description: "Pulsing placeholder shown while content loads.",
  },
  {
    slug: "spinner",
    title: "Spinner",
    group: "display",
    visual: true,
    description: "Animated loading indicator.",
  },
  {
    slug: "table",
    title: "Table",
    group: "display",
    visual: true,
    description:
      "Semantic table with header, body, footer and caption styling.",
  },
  {
    slug: "world-map",
    title: "World Map",
    group: "display",
    visual: true,
    description:
      "SVG world map with choropleth shading, sized bubbles and status probes.",
  },
  {
    slug: "attachment",
    title: "Attachment",
    group: "chat",
    visual: true,
    description: "File or media chip for items attached to a message.",
  },
  {
    slug: "bubble",
    title: "Bubble",
    group: "chat",
    visual: true,
    description: "Chat bubble with sender-based styling and grouping.",
  },
  {
    slug: "code-block",
    title: "Code Block",
    group: "chat",
    visual: true,
    description: "Code container with a header, title and copy action.",
  },
  {
    slug: "marker",
    title: "Marker",
    group: "chat",
    visual: true,
    description:
      "Full-width divider or label row (with optional icon) for events within a conversation.",
  },
  {
    slug: "message",
    title: "Message",
    group: "chat",
    visual: true,
    description: "Chat message row with avatar, content and actions.",
  },
  {
    slug: "message-scroller",
    title: "Message Scroller",
    group: "chat",
    visual: true,
    description:
      "Scrolling viewport that follows new messages and offers jump-to-latest.",
  },
  {
    slug: "questionnaire",
    title: "Questionnaire",
    group: "chat",
    visual: true,
    description: "Step-by-step question flow with progress and answer options.",
  },
  {
    slug: "trace",
    title: "Trace",
    group: "chat",
    visual: true,
    description:
      "Timeline of steps showing an AI agent's reasoning or tool calls.",
  },
]

export function getComponent(slug: string): ComponentEntry | undefined {
  return components.find((c) => c.slug === slug)
}
