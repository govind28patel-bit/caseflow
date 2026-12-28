# Cashflow design system rules

Source of truth: `cashflow.css` · Documentation: `design-system.html` · System owner: Govind Patel · Version 1.0.0, December 2026

Follow these rules when you build or change a Cashflow screen.

## Tokens

Use role tokens only. Never use a `--cf-ref-` token or a raw value in a component. All names and values are in `tokens.json`.

| Token | Role | Use it for | Never use it for |
|---|---|---|---|
| `--cf-action` | main action | one button per screen | decoration |
| `--cf-on-action` | text on the main action | labels on lime | text on other surfaces |
| `--cf-surface` | page background | screens | rows |
| `--cf-surface-raised` | rows and notes | cards on the page | inputs |
| `--cf-surface-field` | inputs and lists | fields, summary lists | page background |
| `--cf-surface-sheet` | bottom sheets | sheets | cards |
| `--cf-surface-strong` | strong surface | navigation, dark buttons | body text |
| `--cf-text` | main text | titles, amounts | disabled text |
| `--cf-text-muted` | second line | dates, help | errors |
| `--cf-short` | below zero or error | shortfall text | warnings without a number |
| `--cf-safe` | no shortfall | safe text | buttons |
| `--cf-income` | money in | income handle | links |
| `--cf-focus` | focus ring | keyboard focus | selection |

Space uses `--cf-space-1` to `--cf-space-12`. Corners use `--cf-radius-*`. Text uses `--cf-type-*`.

## Components

| Component | Class | Use when | Do not use when | States | Nearest wrong substitute |
|---|---|---|---|---|---|
| Button | `.cf-button` | start one action | navigation inside a list | default, pressed, focus, disabled | Icon tile |
| Icon tile | `.cf-tile` | a frequent tool at the top of Home | the icon is not obvious | strong, soft, with badge | Button |
| Badge | `.cf-badge` | a one or two word status | it should be tappable | neutral, short, safe, new | Filter chip |
| List row | `.cf-row` | one payment in a list | it needs a second button inside | default, paused, short | Summary list |
| Filter chip | `.cf-chip` | two to five filters | moving between pages | selected, not selected | Badge |
| Text field | `.cf-field` | one short answer | a rough amount will do | default, focus, error, disabled | Slider |
| Slider | `.cf-field with type range` | the effect matters more than the exact figure | the exact amount matters | default, focus | Text field |
| Stepper | `.cf-stepper` | a small count | the value is money | default | Slider |
| Meter | `.cf-meter` | comparing use, beside its number | showing loading | any width | Slider |
| Timeline handle | `.cf-handle` | moving one bill in time | choosing a date in a form | movable, income, locked, selected, dragging | Slider |
| Balance card | `.cf-balance` | safe to spend, once on Home | showing the bank balance alone | short, safe | Note |
| Note | `.cf-note` | a rule that stays on screen | reporting an event | warning, locked | Toast |
| Toast | `.cf-toast` | what just happened | the person must act | result, blocked | Note |
| Message | `.cf-message` | words to send to someone else | the app is speaking | one style | Note |
| Summary list | `.cf-list` | reviewing facts before saving | more than six facts | one style | List row |
| Bottom navigation | `.cf-nav` | four main areas | full-screen tasks | active, inactive | Filter chip |
| Bottom sheet | `.cf-sheet` | one decision | a long form, or on another sheet | open | a new page |
| Stack | `.cf-stack` | gaps between rows | mixed components | one style | custom margins |

## Layout and behaviour

| Rule | Do | Do not |
|---|---|---|
| Lead with safe to spend. | Version 2 home | Version 1 home, which led with the bank balance |
| Use one primary button on a screen. | Review sheet: "Not yet" and "Confirm plan" | [example needed] |
| Lock loans and credit cards to their date. | What if, car EMI locked | Version 1, "Shift Car EMI" |
| Name the day and the amount of a problem. | "₹15,028 short on 14 May" | Version 1, "Low balance risk" |
| Count bills before income on the same day. | Rent moves to 16 May when salary lands on 15 May | [example needed] |
| Save nothing until the person confirms. | Review sheet | [example needed] |

## Missing from the system

Ask the system owner. Do not invent these.

- Date picker
- Chart component
- Tablet and desktop layouts
- Loading state
- Login and consent screens

## Five-prompt test

Not run yet. Suggested tasks: add a savings goal row, a failed payment message, a dark version of Activity, a sheet to split rent, and a screen for a new user with no bills.
