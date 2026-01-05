import { useState, useMemo, useEffect } from "react";
import { motion } from "motion/react";
import { Accordion } from "@base-ui/react/accordion";
import { AlertDialog } from "@base-ui/react/alert-dialog";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { Avatar } from "@base-ui/react/avatar";
import { Button } from "@base-ui/react/button";
import { Checkbox } from "@base-ui/react/checkbox";
import { CheckboxGroup } from "@base-ui/react/checkbox-group";
import { Collapsible } from "@base-ui/react/collapsible";
import { Combobox } from "@base-ui/react/combobox";
import { ContextMenu } from "@base-ui/react/context-menu";
import { Dialog } from "@base-ui/react/dialog";
import { Field } from "@base-ui/react/field";
import { Fieldset } from "@base-ui/react/fieldset";
import { Form } from "@base-ui/react/form";
import { Input } from "@base-ui/react/input";
import { Menu } from "@base-ui/react/menu";
import { Menubar } from "@base-ui/react/menubar";
import { Meter } from "@base-ui/react/meter";
import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { NumberField } from "@base-ui/react/number-field";
import { Popover } from "@base-ui/react/popover";
import { PreviewCard } from "@base-ui/react/preview-card";
import { Progress } from "@base-ui/react/progress";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";
import { ScrollArea } from "@base-ui/react/scroll-area";
import { Select } from "@base-ui/react/select";
import { Separator } from "@base-ui/react/separator";
import { Slider } from "@base-ui/react/slider";
import { Switch } from "@base-ui/react/switch";
import { Tabs } from "@base-ui/react/tabs";
import { Toast } from "@base-ui/react/toast";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { Toolbar } from "@base-ui/react/toolbar";
import { Tooltip } from "@base-ui/react/tooltip";
import "./App.css";
import "./themes.css";
import "./samples/samples.css";
import SampleOne from "./samples/SampleOne";
import SampleTwo from "./samples/SampleTwo";
import SampleThree from "./samples/SampleThree";
import SampleFour from "./samples/SampleFour";

// ═══════════════════════════════════════════════════════════════════════════
// THEME TYPES & CONFIG
// ═══════════════════════════════════════════════════════════════════════════

type Theme = "brutalist" | "cloud-nine" | "synthwave" | "type-specimen";
type ViewMode =
  | "components"
  | "sample-1"
  | "sample-2"
  | "sample-3"
  | "sample-4";

const themes: { id: Theme; name: string; description: string }[] = [
  {
    id: "brutalist",
    name: "Brutalist Tech",
    description: "Dark industrial with lime accents",
  },
  {
    id: "cloud-nine",
    name: "Cloud Nine",
    description: "Soft pastels with dreamy gradients",
  },
  {
    id: "synthwave",
    name: "Synthwave",
    description: "Retro-futuristic neon vibes",
  },
  {
    id: "type-specimen",
    name: "Type Specimen",
    description: "Editorial magazine aesthetic",
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// THEME SWITCHER
// ═══════════════════════════════════════════════════════════════════════════

function ThemeSwitcher({
  currentTheme,
  onThemeChange,
}: {
  currentTheme: Theme;
  onThemeChange: (theme: Theme) => void;
}) {
  return (
    <motion.div
      className="theme-switcher"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
    >
      <Tooltip.Provider>
        {themes.map((theme) => (
          <Tooltip.Root key={theme.id}>
            <Tooltip.Trigger
              className={`theme-btn theme-btn-${theme.id === "brutalist" ? "brutalist" : theme.id === "cloud-nine" ? "cloud" : theme.id === "synthwave" ? "synthwave" : "editorial"}`}
              data-active={currentTheme === theme.id}
              onClick={() => onThemeChange(theme.id)}
              aria-label={`Switch to ${theme.name} theme`}
            />
            <Tooltip.Portal>
              <Tooltip.Positioner className="tooltip-positioner">
                <Tooltip.Popup className="tooltip-popup">
                  <strong>{theme.name}</strong>
                  <br />
                  <span style={{ opacity: 0.7, fontSize: "0.75rem" }}>
                    {theme.description}
                  </span>
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        ))}
      </Tooltip.Provider>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// VIEW SWITCHER
// ═══════════════════════════════════════════════════════════════════════════

const viewOptions: { id: ViewMode; label: string; description: string }[] = [
  {
    id: "components",
    label: "Components",
    description: "Base UI component showcase",
  },
  {
    id: "sample-1",
    label: "Sample 1",
    description: "Console / Wellness / Music / Magazine",
  },
  {
    id: "sample-2",
    label: "Sample 2",
    description: "Chat / Journal / Social / Newsletter",
  },
  { id: "sample-3", label: "Sample 3", description: "Dashboards" },
  { id: "sample-4", label: "Sample 4", description: "CRUD Interfaces" },
];

function ViewSwitcher({
  currentView,
  onViewChange,
}: {
  currentView: ViewMode;
  onViewChange: (view: ViewMode) => void;
}) {
  return (
    <motion.div
      className="view-switcher"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
    >
      <Tooltip.Provider>
        {viewOptions.map((view) => (
          <Tooltip.Root key={view.id}>
            <Tooltip.Trigger
              className="view-btn"
              data-active={currentView === view.id}
              onClick={() => onViewChange(view.id)}
              aria-label={`Switch to ${view.label}`}
            >
              {view.label}
            </Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner className="tooltip-positioner">
                <Tooltip.Popup className="tooltip-popup">
                  <strong>{view.label}</strong>
                  <br />
                  <span style={{ opacity: 0.7, fontSize: "0.75rem" }}>
                    {view.description}
                  </span>
                </Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        ))}
      </Tooltip.Provider>
    </motion.div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO SECTION
// ═══════════════════════════════════════════════════════════════════════════

function Hero() {
  return (
    <header className="hero">
      <div className="hero-grid" />
      <div className="hero-glow" />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          @base-ui/react
        </motion.p>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-title-line">HEADLESS</span>
          <span className="hero-title-line accent">COMPONENTS</span>
          <span className="hero-title-line">FOR REACT</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <span className="italic">Unstyled, accessible, composable.</span>{" "}
          Build interfaces that are uniquely yours without sacrificing
          functionality.
        </motion.p>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="stat">
            <span className="stat-value">35+</span>
            <span className="stat-label">Components</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-value">100%</span>
            <span className="stat-label">Accessible</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-value">0kb</span>
            <span className="stat-label">CSS Shipped</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <span>Scroll to explore</span>
        <motion.div
          className="scroll-arrow"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          ↓
        </motion.div>
      </motion.div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SECTION WRAPPER
// ═══════════════════════════════════════════════════════════════════════════

function Section({
  id,
  title,
  description,
  children,
  index,
}: {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
  index: number;
}) {
  return (
    <motion.section
      id={id}
      className="section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
    >
      <div className="section-header">
        <span className="section-index">{String(index).padStart(2, "0")}</span>
        <div className="section-title-group">
          <h2 className="section-title">{title}</h2>
          <p className="section-description">{description}</p>
        </div>
      </div>
      <div className="section-content">{children}</div>
    </motion.section>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// COMPONENT DEMOS
// ═══════════════════════════════════════════════════════════════════════════

function AccordionDemo() {
  return (
    <Accordion.Root className="accordion-root">
      {["What is Base UI?", "Is it accessible?", "How do I style it?"].map(
        (question, i) => (
          <Accordion.Item key={i} value={String(i)} className="accordion-item">
            <Accordion.Header className="accordion-header">
              <Accordion.Trigger className="accordion-trigger">
                <span>{question}</span>
                <span className="accordion-icon">+</span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="accordion-panel">
              <div className="accordion-content">
                Base UI is a library of headless React components. It provides
                the logic and accessibility, you provide the styles. Perfect for
                design systems.
              </div>
            </Accordion.Panel>
          </Accordion.Item>
        ),
      )}
    </Accordion.Root>
  );
}

function AlertDialogDemo() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger className="btn btn-danger">
        Delete Item
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="dialog-backdrop" />
        <AlertDialog.Popup className="dialog-popup dialog-alert">
          <AlertDialog.Title className="dialog-title">
            Confirm Deletion
          </AlertDialog.Title>
          <AlertDialog.Description className="dialog-description">
            This action cannot be undone. Are you sure you want to permanently
            delete this item?
          </AlertDialog.Description>
          <div className="dialog-actions">
            <AlertDialog.Close className="btn btn-ghost">
              Cancel
            </AlertDialog.Close>
            <AlertDialog.Close className="btn btn-danger">
              Delete
            </AlertDialog.Close>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}

const countries = [
  "Argentina",
  "Australia",
  "Austria",
  "Belgium",
  "Brazil",
  "Canada",
  "Chile",
  "China",
  "Denmark",
  "Finland",
  "France",
  "Germany",
  "Greece",
  "India",
  "Ireland",
  "Italy",
  "Japan",
  "Mexico",
  "Netherlands",
  "New Zealand",
  "Norway",
  "Poland",
  "Portugal",
  "Spain",
  "Sweden",
  "Switzerland",
  "United Kingdom",
  "United States",
];

function AutocompleteDemo() {
  const [inputValue, setInputValue] = useState("");

  const filteredCountries = useMemo(() => {
    if (!inputValue) return countries;
    return countries.filter((country) =>
      country.toLowerCase().includes(inputValue.toLowerCase()),
    );
  }, [inputValue]);

  return (
    <div className="autocomplete-root">
      <Autocomplete.Root value={inputValue} onValueChange={setInputValue}>
        <div className="autocomplete-input-wrapper">
          <Autocomplete.Input
            placeholder="Search countries..."
            className="autocomplete-input"
          />
          <Autocomplete.Clear className="autocomplete-clear">
            ×
          </Autocomplete.Clear>
        </div>
        <Autocomplete.Portal>
          <Autocomplete.Positioner className="autocomplete-positioner">
            <Autocomplete.Popup className="autocomplete-popup">
              {filteredCountries.length === 0 ? (
                <Autocomplete.Empty className="autocomplete-empty">
                  No countries found
                </Autocomplete.Empty>
              ) : (
                filteredCountries.map((country) => (
                  <Autocomplete.Item
                    key={country}
                    value={country}
                    className="autocomplete-item"
                  >
                    {country}
                  </Autocomplete.Item>
                ))
              )}
            </Autocomplete.Popup>
          </Autocomplete.Positioner>
        </Autocomplete.Portal>
      </Autocomplete.Root>
    </div>
  );
}

function AvatarDemo() {
  return (
    <div className="avatar-group">
      <Avatar.Root className="avatar-root">
        <Avatar.Image
          className="avatar-image"
          src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?w=128&h=128&fit=crop"
          alt="User avatar"
        />
        <Avatar.Fallback className="avatar-fallback">JD</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root className="avatar-root">
        <Avatar.Image
          className="avatar-image"
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=128&h=128&fit=crop"
          alt="User avatar"
        />
        <Avatar.Fallback className="avatar-fallback">MK</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root className="avatar-root">
        <Avatar.Fallback className="avatar-fallback">AB</Avatar.Fallback>
      </Avatar.Root>
      <Avatar.Root className="avatar-root avatar-root-lg">
        <Avatar.Image
          className="avatar-image"
          src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=128&h=128&fit=crop"
          alt="User avatar"
        />
        <Avatar.Fallback className="avatar-fallback">SJ</Avatar.Fallback>
      </Avatar.Root>
    </div>
  );
}

function ButtonDemo() {
  return (
    <div className="button-demos">
      <Button className="btn btn-primary">Primary Button</Button>
      <Button className="btn btn-secondary">Secondary</Button>
      <Button className="btn btn-outline">Outline</Button>
      <Button className="btn btn-ghost">Ghost</Button>
      <Button className="btn btn-danger">Danger</Button>
      <Button className="btn btn-primary" disabled>
        Disabled
      </Button>
    </div>
  );
}

function CheckboxDemo() {
  return (
    <div className="checkbox-group">
      {["Enable notifications", "Auto-save drafts", "Dark mode"].map(
        (label, i) => (
          <label key={i} className="checkbox-label">
            <Checkbox.Root className="checkbox-root" defaultChecked={i === 1}>
              <Checkbox.Indicator className="checkbox-indicator">
                <svg viewBox="0 0 12 12" fill="none">
                  <path
                    d="M2 6l3 3 5-6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Checkbox.Indicator>
            </Checkbox.Root>
            <span>{label}</span>
          </label>
        ),
      )}
    </div>
  );
}

function CheckboxGroupDemo() {
  const [value, setValue] = useState<string[]>(["react"]);
  return (
    <CheckboxGroup
      value={value}
      onValueChange={setValue}
      className="checkbox-group-root"
    >
      <div className="checkbox-group-label">Select frameworks:</div>
      {["react", "vue", "angular", "svelte"].map((fw) => (
        <label key={fw} className="checkbox-label">
          <Checkbox.Root className="checkbox-root" name={fw}>
            <Checkbox.Indicator className="checkbox-indicator">
              <svg viewBox="0 0 12 12" fill="none">
                <path
                  d="M2 6l3 3 5-6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Checkbox.Indicator>
          </Checkbox.Root>
          <span style={{ textTransform: "capitalize" }}>{fw}</span>
        </label>
      ))}
      <div className="checkbox-group-value">
        Selected: {value.join(", ") || "none"}
      </div>
    </CheckboxGroup>
  );
}

function CollapsibleDemo() {
  const [open, setOpen] = useState(false);

  return (
    <Collapsible.Root
      open={open}
      onOpenChange={setOpen}
      className="collapsible-root"
    >
      <Collapsible.Trigger className="collapsible-trigger">
        <span>View More Details</span>
        <span className="collapsible-icon" data-open={open}>
          ▼
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel className="collapsible-panel">
        <div className="collapsible-content">
          This content can be toggled open and closed. It's perfect for FAQs,
          expandable sections, or any content that should be hidden by default.
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

const fonts = [
  { value: "inter", label: "Inter" },
  { value: "roboto", label: "Roboto" },
  { value: "sf-pro", label: "SF Pro" },
  { value: "helvetica", label: "Helvetica" },
  { value: "arial", label: "Arial" },
  { value: "monument", label: "Monument Extended" },
  { value: "neue-machina", label: "Neue Machina" },
];

function ComboboxDemo() {
  const [value, setValue] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");

  const filteredFonts = useMemo(() => {
    if (!inputValue) return fonts;
    return fonts.filter((font) =>
      font.label.toLowerCase().includes(inputValue.toLowerCase()),
    );
  }, [inputValue]);

  return (
    <div className="combobox-root">
      <Combobox.Root value={value} onValueChange={setValue}>
        <Combobox.Trigger className="combobox-trigger">
          <Combobox.Input
            placeholder="Select a font..."
            className="combobox-input"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <Combobox.Icon className="combobox-icon">▾</Combobox.Icon>
        </Combobox.Trigger>
        <Combobox.Portal>
          <Combobox.Positioner className="combobox-positioner">
            <Combobox.Popup className="combobox-popup">
              {filteredFonts.length === 0 ? (
                <Combobox.Empty className="combobox-empty">
                  No fonts found
                </Combobox.Empty>
              ) : (
                filteredFonts.map((font) => (
                  <Combobox.Item
                    key={font.value}
                    value={font.value}
                    className="combobox-item"
                  >
                    {font.label}
                    <Combobox.ItemIndicator className="combobox-item-indicator">
                      ✓
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                ))
              )}
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}

function ContextMenuDemo() {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="context-menu-trigger">
        <div className="context-menu-area">
          <span className="context-menu-icon">⊞</span>
          <span>Right-click this area</span>
          <span className="context-menu-hint">or long-press on mobile</span>
        </div>
      </ContextMenu.Trigger>
      <ContextMenu.Portal>
        <ContextMenu.Positioner className="context-menu-positioner">
          <ContextMenu.Popup className="context-menu-popup">
            <ContextMenu.Item className="context-menu-item">
              ↩ Undo
            </ContextMenu.Item>
            <ContextMenu.Item className="context-menu-item">
              ↪ Redo
            </ContextMenu.Item>
            <ContextMenu.Separator className="context-menu-separator" />
            <ContextMenu.Item className="context-menu-item">
              ✂ Cut
            </ContextMenu.Item>
            <ContextMenu.Item className="context-menu-item">
              ⎘ Copy
            </ContextMenu.Item>
            <ContextMenu.Item className="context-menu-item">
              ⎗ Paste
            </ContextMenu.Item>
            <ContextMenu.Separator className="context-menu-separator" />
            <ContextMenu.Item className="context-menu-item context-menu-item-danger">
              🗑 Delete
            </ContextMenu.Item>
          </ContextMenu.Popup>
        </ContextMenu.Positioner>
      </ContextMenu.Portal>
    </ContextMenu.Root>
  );
}

function DialogDemo() {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="btn btn-primary">Open Dialog</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="dialog-backdrop" />
        <Dialog.Popup className="dialog-popup">
          <Dialog.Title className="dialog-title">
            Welcome to Base UI
          </Dialog.Title>
          <Dialog.Description className="dialog-description">
            This is a fully accessible dialog component. It traps focus, closes
            on escape, and manages screen reader announcements.
          </Dialog.Description>
          <div className="dialog-actions">
            <Dialog.Close className="btn btn-ghost">Cancel</Dialog.Close>
            <Dialog.Close className="btn btn-primary">Continue</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function FieldDemo() {
  return (
    <div className="field-demos">
      <Field.Root className="field-root">
        <Field.Label className="field-label">Email</Field.Label>
        <Input placeholder="you@example.com" className="input" />
        <Field.Description className="field-description">
          We'll never share your email.
        </Field.Description>
      </Field.Root>
      <Field.Root className="field-root" invalid>
        <Field.Label className="field-label">Password</Field.Label>
        <Input
          type="password"
          placeholder="••••••••"
          className="input input-invalid"
        />
        <Field.Error className="field-error">
          Password must be at least 8 characters.
        </Field.Error>
      </Field.Root>
    </div>
  );
}

function FieldsetDemo() {
  return (
    <Fieldset.Root className="fieldset-root">
      <Fieldset.Legend className="fieldset-legend">
        Contact Information
      </Fieldset.Legend>
      <div className="fieldset-content">
        <Field.Root className="field-root">
          <Field.Label className="field-label">Name</Field.Label>
          <Input placeholder="John Doe" className="input" />
        </Field.Root>
        <Field.Root className="field-root">
          <Field.Label className="field-label">Phone</Field.Label>
          <Input placeholder="+1 (555) 000-0000" className="input" />
        </Field.Root>
      </div>
    </Fieldset.Root>
  );
}

function FormDemo() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <Form
      className="form-root"
      errors={errors}
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const email = formData.get("email") as string;
        if (!email.includes("@")) {
          setErrors({ email: "Please enter a valid email" });
        } else {
          setErrors({});
          alert("Form submitted!");
        }
      }}
    >
      <Field.Root className="field-root" name="email">
        <Field.Label className="field-label">Email</Field.Label>
        <Input name="email" placeholder="you@example.com" className="input" />
        <Field.Error className="field-error" />
      </Field.Root>
      <button type="submit" className="btn btn-primary">
        Submit Form
      </button>
    </Form>
  );
}

function InputDemo() {
  return (
    <div className="input-demos">
      <Input placeholder="Default input" className="input" />
      <Input placeholder="Disabled input" className="input" disabled />
      <Input type="password" placeholder="Password input" className="input" />
    </div>
  );
}

function MenuDemo() {
  return (
    <Menu.Root>
      <Menu.Trigger className="btn btn-secondary">Open Menu ▾</Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="menu-positioner">
          <Menu.Popup className="menu-popup">
            <Menu.Item className="menu-item">New File</Menu.Item>
            <Menu.Item className="menu-item">Open...</Menu.Item>
            <Menu.Item className="menu-item">Save</Menu.Item>
            <Menu.Separator className="menu-separator" />
            <Menu.Item className="menu-item">Export</Menu.Item>
            <Menu.Item className="menu-item menu-item-danger">Delete</Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

function MenubarDemo() {
  return (
    <Menubar className="menubar-root">
      <Menu.Root>
        <Menu.Trigger className="menubar-trigger">File</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="menu-positioner">
            <Menu.Popup className="menu-popup">
              <Menu.Item className="menu-item">New Window</Menu.Item>
              <Menu.Item className="menu-item">New Tab</Menu.Item>
              <Menu.Separator className="menu-separator" />
              <Menu.Item className="menu-item">Save</Menu.Item>
              <Menu.Item className="menu-item">Save As...</Menu.Item>
              <Menu.Separator className="menu-separator" />
              <Menu.Item className="menu-item">Exit</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger className="menubar-trigger">Edit</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="menu-positioner">
            <Menu.Popup className="menu-popup">
              <Menu.Item className="menu-item">Undo</Menu.Item>
              <Menu.Item className="menu-item">Redo</Menu.Item>
              <Menu.Separator className="menu-separator" />
              <Menu.Item className="menu-item">Cut</Menu.Item>
              <Menu.Item className="menu-item">Copy</Menu.Item>
              <Menu.Item className="menu-item">Paste</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger className="menubar-trigger">View</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="menu-positioner">
            <Menu.Popup className="menu-popup">
              <Menu.Item className="menu-item">Zoom In</Menu.Item>
              <Menu.Item className="menu-item">Zoom Out</Menu.Item>
              <Menu.Separator className="menu-separator" />
              <Menu.Item className="menu-item">Full Screen</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <Menu.Root>
        <Menu.Trigger className="menubar-trigger">Help</Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="menu-positioner">
            <Menu.Popup className="menu-popup">
              <Menu.Item className="menu-item">Documentation</Menu.Item>
              <Menu.Item className="menu-item">About</Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </Menubar>
  );
}

function MeterDemo() {
  return (
    <div className="meter-demos">
      <div className="meter-item">
        <div className="meter-header">
          <span>Storage Used</span>
          <span className="meter-value">75%</span>
        </div>
        <Meter.Root value={75} className="meter-root">
          <Meter.Track className="meter-track">
            <Meter.Indicator className="meter-indicator" />
          </Meter.Track>
        </Meter.Root>
      </div>
      <div className="meter-item">
        <div className="meter-header">
          <span>Battery Level</span>
          <span className="meter-value meter-value-low">15%</span>
        </div>
        <Meter.Root value={15} className="meter-root">
          <Meter.Track className="meter-track">
            <Meter.Indicator className="meter-indicator meter-indicator-low" />
          </Meter.Track>
        </Meter.Root>
      </div>
    </div>
  );
}

function NumberFieldDemo() {
  const [value, setValue] = useState<number | null>(25);

  return (
    <div className="number-field-demos">
      <label className="number-field-label">Quantity</label>
      <NumberField.Root
        value={value}
        onValueChange={setValue}
        className="number-field-root"
      >
        <NumberField.Group className="number-field-group">
          <NumberField.Decrement className="number-field-btn">
            −
          </NumberField.Decrement>
          <NumberField.Input className="number-field-input" />
          <NumberField.Increment className="number-field-btn">
            +
          </NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
    </div>
  );
}

function NavigationMenuDemo() {
  return (
    <NavigationMenu.Root className="nav-menu-root">
      <NavigationMenu.List className="nav-menu-list">
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="nav-menu-trigger">
            Products{" "}
            <NavigationMenu.Icon className="nav-menu-icon">
              ▾
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner className="nav-menu-positioner">
              <NavigationMenu.Popup className="nav-menu-popup">
                <div className="nav-menu-content">
                  <NavigationMenu.Link href="#" className="nav-menu-link-card">
                    <div className="nav-menu-link-title">Components</div>
                    <div className="nav-menu-link-desc">
                      Headless UI primitives
                    </div>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#" className="nav-menu-link-card">
                    <div className="nav-menu-link-title">Templates</div>
                    <div className="nav-menu-link-desc">
                      Production-ready starters
                    </div>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#" className="nav-menu-link-card">
                    <div className="nav-menu-link-title">Icons</div>
                    <div className="nav-menu-link-desc">
                      Beautiful icon library
                    </div>
                  </NavigationMenu.Link>
                </div>
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Trigger className="nav-menu-trigger">
            Resources{" "}
            <NavigationMenu.Icon className="nav-menu-icon">
              ▾
            </NavigationMenu.Icon>
          </NavigationMenu.Trigger>
          <NavigationMenu.Portal>
            <NavigationMenu.Positioner className="nav-menu-positioner">
              <NavigationMenu.Popup className="nav-menu-popup">
                <div className="nav-menu-content">
                  <NavigationMenu.Link href="#" className="nav-menu-link-card">
                    <div className="nav-menu-link-title">Documentation</div>
                    <div className="nav-menu-link-desc">
                      Learn the fundamentals
                    </div>
                  </NavigationMenu.Link>
                  <NavigationMenu.Link href="#" className="nav-menu-link-card">
                    <div className="nav-menu-link-title">Blog</div>
                    <div className="nav-menu-link-desc">
                      Latest updates and news
                    </div>
                  </NavigationMenu.Link>
                </div>
              </NavigationMenu.Popup>
            </NavigationMenu.Positioner>
          </NavigationMenu.Portal>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#" className="nav-menu-link">
            Pricing
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        <NavigationMenu.Item>
          <NavigationMenu.Link href="#" className="nav-menu-link">
            Contact
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      </NavigationMenu.List>
    </NavigationMenu.Root>
  );
}

function PopoverDemo() {
  return (
    <Popover.Root>
      <Popover.Trigger className="btn btn-outline">
        Show Popover
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner className="popover-positioner">
          <Popover.Popup className="popover-popup">
            <Popover.Arrow className="popover-arrow" />
            <Popover.Title className="popover-title">Pro Tip</Popover.Title>
            <Popover.Description className="popover-description">
              Popovers are perfect for contextual information, settings panels,
              or rich tooltips.
            </Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

function PreviewCardDemo() {
  return (
    <PreviewCard.Root>
      <PreviewCard.Trigger
        href="https://base-ui.com"
        className="preview-card-trigger"
      >
        Hover to preview Base UI →
      </PreviewCard.Trigger>
      <PreviewCard.Portal>
        <PreviewCard.Positioner className="preview-card-positioner">
          <PreviewCard.Popup className="preview-card-popup">
            <PreviewCard.Arrow className="preview-card-arrow" />
            <div className="preview-card-content">
              <div className="preview-card-image" />
              <div className="preview-card-title">Base UI</div>
              <div className="preview-card-description">
                A library of headless, unstyled React components.
              </div>
            </div>
          </PreviewCard.Popup>
        </PreviewCard.Positioner>
      </PreviewCard.Portal>
    </PreviewCard.Root>
  );
}

function ProgressDemo() {
  const [value, setValue] = useState(65);

  return (
    <div className="progress-demos">
      <div className="progress-item">
        <div className="progress-header">
          <span>Upload Progress</span>
          <span className="progress-value">{value}%</span>
        </div>
        <Progress.Root value={value} className="progress-root">
          <Progress.Track className="progress-track">
            <Progress.Indicator className="progress-indicator" />
          </Progress.Track>
        </Progress.Root>
      </div>

      <div className="progress-controls">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setValue(Math.max(0, value - 10))}
        >
          -10%
        </button>
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => setValue(Math.min(100, value + 10))}
        >
          +10%
        </button>
      </div>

      <div className="progress-item">
        <div className="progress-header">
          <span>Indeterminate</span>
        </div>
        <Progress.Root value={null} className="progress-root">
          <Progress.Track className="progress-track">
            <Progress.Indicator className="progress-indicator progress-indeterminate" />
          </Progress.Track>
        </Progress.Root>
      </div>
    </div>
  );
}

function RadioDemo() {
  return (
    <RadioGroup defaultValue="comfortable" className="radio-group">
      {[
        { value: "compact", label: "Compact" },
        { value: "comfortable", label: "Comfortable" },
        { value: "spacious", label: "Spacious" },
      ].map(({ value, label }) => (
        <label key={value} className="radio-label">
          <Radio.Root value={value} className="radio-item">
            <Radio.Indicator className="radio-indicator" />
          </Radio.Root>
          <span>{label}</span>
        </label>
      ))}
    </RadioGroup>
  );
}

function ScrollAreaDemo() {
  return (
    <ScrollArea.Root className="scroll-area-root">
      <ScrollArea.Viewport className="scroll-area-viewport">
        <div className="scroll-area-content">
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} className="scroll-area-item">
              Item {i + 1} - Scroll to see more content
            </div>
          ))}
        </div>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar
        className="scroll-area-scrollbar"
        orientation="vertical"
      >
        <ScrollArea.Thumb className="scroll-area-thumb" />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

function SelectDemo() {
  return (
    <Select.Root defaultValue="react">
      <Select.Trigger className="select-trigger">
        <Select.Value />
        <Select.Icon className="select-icon">▾</Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="select-positioner">
          <Select.Popup className="select-popup">
            {["React", "Vue", "Angular", "Svelte", "Solid"].map((fw) => (
              <Select.Item
                key={fw}
                value={fw.toLowerCase()}
                className="select-item"
              >
                <Select.ItemText>{fw}</Select.ItemText>
                <Select.ItemIndicator className="select-item-indicator">
                  ✓
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

function SeparatorDemo() {
  return (
    <div className="separator-demo">
      <div className="separator-text">Above the separator</div>
      <Separator className="separator-root" />
      <div className="separator-text">Below the separator</div>
      <div className="separator-horizontal">
        <span>Left</span>
        <Separator
          className="separator-root separator-vertical"
          orientation="vertical"
        />
        <span>Right</span>
      </div>
    </div>
  );
}

function SliderDemo() {
  const [volume, setVolume] = useState(50);
  const [rangeStart, setRangeStart] = useState(25);
  const [rangeEnd, setRangeEnd] = useState(75);

  return (
    <div className="slider-demos">
      <div className="slider-item">
        <div className="slider-header">
          <span>Volume</span>
          <span className="slider-value">{volume}%</span>
        </div>
        <Slider.Root
          value={volume}
          onValueChange={(val) => setVolume(val as number)}
          className="slider-root"
        >
          <Slider.Control className="slider-control">
            <Slider.Track className="slider-track">
              <Slider.Indicator className="slider-indicator" />
              <Slider.Thumb className="slider-thumb" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </div>

      <div className="slider-item">
        <div className="slider-header">
          <span>Price Range</span>
          <span className="slider-value">
            ${rangeStart} - ${rangeEnd}
          </span>
        </div>
        <Slider.Root
          value={[rangeStart, rangeEnd]}
          onValueChange={(val) => {
            const arr = val as number[];
            setRangeStart(arr[0]);
            setRangeEnd(arr[1]);
          }}
          className="slider-root"
        >
          <Slider.Control className="slider-control">
            <Slider.Track className="slider-track">
              <Slider.Indicator className="slider-indicator" />
              <Slider.Thumb className="slider-thumb" />
              <Slider.Thumb className="slider-thumb" />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
      </div>
    </div>
  );
}

function SwitchDemo() {
  return (
    <div className="switch-group">
      {["Airplane Mode", "Wi-Fi", "Bluetooth"].map((label, i) => (
        <label key={i} className="switch-label">
          <span>{label}</span>
          <Switch.Root defaultChecked={i === 1} className="switch-root">
            <Switch.Thumb className="switch-thumb" />
          </Switch.Root>
        </label>
      ))}
    </div>
  );
}

function TabsDemo() {
  return (
    <Tabs.Root defaultValue="overview" className="tabs-root">
      <Tabs.List className="tabs-list">
        <Tabs.Tab value="overview" className="tabs-tab">
          Overview
        </Tabs.Tab>
        <Tabs.Tab value="features" className="tabs-tab">
          Features
        </Tabs.Tab>
        <Tabs.Tab value="specs" className="tabs-tab">
          Specs
        </Tabs.Tab>
        <Tabs.Indicator className="tabs-indicator" />
      </Tabs.List>
      <Tabs.Panel value="overview" className="tabs-panel">
        <p>
          Base UI provides the building blocks for creating beautiful,
          accessible interfaces.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="features" className="tabs-panel">
        <p>
          Headless components, keyboard navigation, screen reader support, and
          more.
        </p>
      </Tabs.Panel>
      <Tabs.Panel value="specs" className="tabs-panel">
        <p>
          Zero runtime CSS. Full TypeScript support. Tree-shakeable exports.
        </p>
      </Tabs.Panel>
    </Tabs.Root>
  );
}

function ToastDemoInner() {
  const toastManager = Toast.useToastManager();

  return (
    <>
      <button
        className="btn btn-primary"
        onClick={() =>
          toastManager.add({
            title: "Action completed successfully!",
          })
        }
      >
        Show Toast
      </button>
      <Toast.Viewport className="toast-viewport">
        {toastManager.toasts.map((toast) => (
          <Toast.Root key={toast.id} toast={toast} className="toast-root">
            <Toast.Title className="toast-title">
              {toast.title as React.ReactNode}
            </Toast.Title>
            <Toast.Close className="toast-close">×</Toast.Close>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </>
  );
}

function ToastDemo() {
  return (
    <div className="toast-demo">
      <Toast.Provider>
        <ToastDemoInner />
      </Toast.Provider>
    </div>
  );
}

function ToggleDemo() {
  return (
    <div className="toggle-demos">
      <Toggle className="toggle-single" aria-label="Toggle bold">
        <strong>B</strong>
      </Toggle>

      <ToggleGroup defaultValue={["left"]} className="toggle-group">
        <Toggle value="left" className="toggle-item" aria-label="Align left">
          ⫷
        </Toggle>
        <Toggle
          value="center"
          className="toggle-item"
          aria-label="Align center"
        >
          ⫿
        </Toggle>
        <Toggle value="right" className="toggle-item" aria-label="Align right">
          ⫸
        </Toggle>
      </ToggleGroup>
    </div>
  );
}

function ToolbarDemo() {
  return (
    <Toolbar.Root className="toolbar-root">
      <Toolbar.Button className="toolbar-btn">
        <strong>B</strong>
      </Toolbar.Button>
      <Toolbar.Button className="toolbar-btn">
        <em>I</em>
      </Toolbar.Button>
      <Toolbar.Button className="toolbar-btn">
        <u>U</u>
      </Toolbar.Button>
      <Toolbar.Separator className="toolbar-separator" />
      <Toolbar.Button className="toolbar-btn">⫷</Toolbar.Button>
      <Toolbar.Button className="toolbar-btn">⫿</Toolbar.Button>
      <Toolbar.Button className="toolbar-btn">⫸</Toolbar.Button>
      <Toolbar.Separator className="toolbar-separator" />
      <Toolbar.Link href="#" className="toolbar-link">
        Help
      </Toolbar.Link>
    </Toolbar.Root>
  );
}

function TooltipDemo() {
  return (
    <div className="tooltip-demos">
      {["Hover me", "Focus me", "Touch me"].map((text, i) => (
        <Tooltip.Root key={i}>
          <Tooltip.Trigger className="btn btn-ghost">{text}</Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Positioner className="tooltip-positioner">
              <Tooltip.Popup className="tooltip-popup">
                <Tooltip.Arrow className="tooltip-arrow" />
                Tooltip content #{i + 1}
              </Tooltip.Popup>
            </Tooltip.Positioner>
          </Tooltip.Portal>
        </Tooltip.Root>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════

export default function App() {
  const [theme, setTheme] = useState<Theme>("brutalist");
  const [view, setView] = useState<ViewMode>("components");

  useEffect(() => {
    // Apply theme to document
    if (theme === "brutalist") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme]);

  // Render sample view
  const renderSampleView = () => {
    switch (view) {
      case "sample-1":
        return <SampleOne />;
      case "sample-2":
        return <SampleTwo />;
      case "sample-3":
        return <SampleThree />;
      case "sample-4":
        return <SampleFour />;
      default:
        return null;
    }
  };

  const components = [
    {
      id: "accordion",
      title: "Accordion",
      description: "Collapsible content panels",
      component: AccordionDemo,
    },
    {
      id: "alert-dialog",
      title: "Alert Dialog",
      description: "Confirmation modals",
      component: AlertDialogDemo,
    },
    {
      id: "autocomplete",
      title: "Autocomplete",
      description: "Filtered search input",
      component: AutocompleteDemo,
    },
    {
      id: "avatar",
      title: "Avatar",
      description: "User profile images",
      component: AvatarDemo,
    },
    {
      id: "button",
      title: "Button",
      description: "Interactive controls",
      component: ButtonDemo,
    },
    {
      id: "checkbox",
      title: "Checkbox",
      description: "Binary selection controls",
      component: CheckboxDemo,
    },
    {
      id: "checkbox-group",
      title: "Checkbox Group",
      description: "Multiple selections",
      component: CheckboxGroupDemo,
    },
    {
      id: "collapsible",
      title: "Collapsible",
      description: "Expandable sections",
      component: CollapsibleDemo,
    },
    {
      id: "combobox",
      title: "Combobox",
      description: "Searchable dropdown",
      component: ComboboxDemo,
    },
    {
      id: "context-menu",
      title: "Context Menu",
      description: "Right-click actions",
      component: ContextMenuDemo,
    },
    {
      id: "dialog",
      title: "Dialog",
      description: "Modal overlays",
      component: DialogDemo,
    },
    {
      id: "field",
      title: "Field",
      description: "Form field wrapper",
      component: FieldDemo,
    },
    {
      id: "fieldset",
      title: "Fieldset",
      description: "Field grouping",
      component: FieldsetDemo,
    },
    {
      id: "form",
      title: "Form",
      description: "Form validation",
      component: FormDemo,
    },
    {
      id: "input",
      title: "Input",
      description: "Text input fields",
      component: InputDemo,
    },
    {
      id: "menu",
      title: "Menu",
      description: "Dropdown actions",
      component: MenuDemo,
    },
    {
      id: "menubar",
      title: "Menubar",
      description: "Application menu",
      component: MenubarDemo,
    },
    {
      id: "meter",
      title: "Meter",
      description: "Scalar measurements",
      component: MeterDemo,
    },
    {
      id: "navigation-menu",
      title: "Navigation Menu",
      description: "Website navigation",
      component: NavigationMenuDemo,
    },
    {
      id: "number-field",
      title: "Number Field",
      description: "Numeric input",
      component: NumberFieldDemo,
    },
    {
      id: "popover",
      title: "Popover",
      description: "Contextual overlays",
      component: PopoverDemo,
    },
    {
      id: "preview-card",
      title: "Preview Card",
      description: "Link previews",
      component: PreviewCardDemo,
    },
    {
      id: "progress",
      title: "Progress",
      description: "Loading indicators",
      component: ProgressDemo,
    },
    {
      id: "radio",
      title: "Radio Group",
      description: "Single selection",
      component: RadioDemo,
    },
    {
      id: "scroll-area",
      title: "Scroll Area",
      description: "Custom scrollbars",
      component: ScrollAreaDemo,
    },
    {
      id: "select",
      title: "Select",
      description: "Dropdown selection",
      component: SelectDemo,
    },
    {
      id: "separator",
      title: "Separator",
      description: "Visual dividers",
      component: SeparatorDemo,
    },
    {
      id: "slider",
      title: "Slider",
      description: "Range input controls",
      component: SliderDemo,
    },
    {
      id: "switch",
      title: "Switch",
      description: "Toggle controls",
      component: SwitchDemo,
    },
    {
      id: "tabs",
      title: "Tabs",
      description: "Tabbed navigation",
      component: TabsDemo,
    },
    {
      id: "toast",
      title: "Toast",
      description: "Notifications",
      component: ToastDemo,
    },
    {
      id: "toggle",
      title: "Toggle",
      description: "Pressed state buttons",
      component: ToggleDemo,
    },
    {
      id: "toolbar",
      title: "Toolbar",
      description: "Action bar",
      component: ToolbarDemo,
    },
    {
      id: "tooltip",
      title: "Tooltip",
      description: "Hover information",
      component: TooltipDemo,
    },
  ];

  return (
    <div className="app">
      <ThemeSwitcher currentTheme={theme} onThemeChange={setTheme} />
      <ViewSwitcher currentView={view} onViewChange={setView} />

      {view === "components" ? (
        <>
          <Hero />

          <main className="main">
            <nav className="component-nav">
              <div className="nav-inner">
                {components.map(({ id, title }) => (
                  <a key={id} href={`#${id}`} className="nav-link">
                    {title}
                  </a>
                ))}
              </div>
            </nav>

            <div className="sections">
              {components.map(
                ({ id, title, description, component: Component }, index) => (
                  <Section
                    key={id}
                    id={id}
                    title={title}
                    description={description}
                    index={index + 1}
                  >
                    <Component />
                  </Section>
                ),
              )}
            </div>
          </main>

          <footer className="footer">
            <div className="footer-content">
              <p className="footer-text">
                Built with <span className="accent">Base UI</span> +{" "}
                <span className="accent">React</span>
              </p>
              <p className="footer-fonts">
                Typography: Monument Extended, Neue Machina, Editorial New by{" "}
                <span className="italic">Pangram Pangram</span>
              </p>
            </div>
          </footer>
        </>
      ) : (
        <main className="sample-main">{renderSampleView()}</main>
      )}
    </div>
  );
}
