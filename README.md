# 🐚 Shellfish

A **Svelte 5** interface-component and layout-primitive library for the Monsan suite.

Shellfish is designed as the canonical, minimalist Svelte 5 primitive library:

- **No Div Soup**: Strict focus on semantic, accessible native HTML elements.
- **Standardized Elevation & Borders**: Tokenized borders (`--border-width: 2px`), strict near-square geometry (`--radius-none`, `--radius-xs: 2px`, `--radius-sm: 4px`), and minimal elevation tokens (`--shadow-none`, `--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-border`).
- **No unnecessary complexity**: Direct, lightweight, reactive and TypeScript-typed code.

---

## 🛠️ Stack

- **Framework**: Svelte 5 (Runes mode required)
- **Kit**: SvelteKit + `@sveltejs/package`
- **Language**: TypeScript (strict mode)
- **Styles**: Native CSS with design-system variables
- **Tests**: Vitest + Playwright Component Testing
- **Local Port**: `4401` (`http://localhost:4401`)

---

## 📦 Installation and Usage in Suite Apps

Import global styles in the root `+layout.svelte`:

```svelte
<script>
	import 'shellfish/shellfish.css';
</script>
```

## 📐 Standards

Canonical rules, technical exceptions, validation criteria and compliance
status are in [docs/STANDARDS.md](./docs/STANDARDS.md).

Import components:

```svelte
<script>
	import { AppShell, Section, Row, Column, Button, Input, Card } from 'shellfish';
</script>
```

---

## 🧩 Component notes

The full prop reference lives in the TSDoc of `src/lib/types/`.

### Tabs

`collapsible` (default `false`): clicking, or pressing Enter/Space on, the active
tab collapses it — `value` becomes `undefined` and no panel is shown. Arrow keys
never collapse, and link tabs (`href`) are never collapsed.

```svelte
<Tabs bind:value collapsible>…</Tabs>
```

### Tags

`options` (`TagOption[]`: `value`, `label`, `disabled?`, `palette?`) turns the
field into a combobox: the list opens on focus or typing and filters ignoring
accents and case. `tags` stores each `value`, chips show the `label`, and unknown
values are shown as they are. Text outside the list is rejected unless
`allowCustom` is set.

```svelte
<Tags bind:tags options={[{ value: 'br', label: 'Brasil' }]} />
```

### Input `type="number"`

A plain field with the native spin buttons hidden; typing and keyboard arrows
keep their native behavior. `stepper` adds side-by-side decrease/increase
buttons that honor `min`, `max`, `step` (including `"any"`, which steps by 1),
`disabled` and `readonly`, and dispatch `input` and `change`.

```svelte
<Input type="number" stepper min={0} max={20} bind:value={quantity} />
```

### Select `prefixText`

Muted text before the selected label (`Filter: All`). It joins the accessible
name and is not part of the options.

```svelte
<Select prefixText="Filter:" {options} />
```

### FormField

The label is always a solid plate. On boxed controls (Input, Select, Textarea,
Tags, DatePicker, TimePicker, FileUpload) it sits over the top border; on the
others (Slider, groups, ColorPicker, custom content) it sits just above. Long
labels are truncated. `tooltip` adds a second plate with a `?` beside it.

---

## 🚀 Commands

```bash
# Run standalone test and quality gate (local & CI)
pnpm test

# Run workspace governance checks (when inside Zoo/)
pnpm run standards
pnpm run policy

# Run type checking
pnpm run typecheck

# Run linting and formatting checks
pnpm run lint
pnpm run format

# Run unit & browser component tests
pnpm run test:unit

# Build the catalog and package (dist/)
pnpm run build
pnpm run build:package
pnpm run lint:package

# Run the deployed catalog build
pnpm start
```

## Internal catalog deployment

The catalog can run as an authenticated internal Coolify app. See
[docs/deployment.md](./docs/deployment.md) and
[docs/production-smoke-checks.md](./docs/production-smoke-checks.md).

---

## 📄 License

Distributed under the **GNU Affero General Public License v3.0** (`AGPL-3.0-only`). See [LICENSE](./LICENSE) for details.
