# Cashflow

A UX case study with a working prototype and its design system, by Govind Patel.

| File | What it is |
|---|---|
| `index.html` | The case study |
| `design-system.html` | Design system documentation |
| `cashflow.css` | Tokens and components, ready to reuse |
| `tokens.json` | The same tokens as data |
| `DESIGN-SYSTEM.md` | Rules for designers, developers and AI tools |
| `proto.js`, `proto.css` | The app prototype, built on `cashflow.css` |

## Reuse the components

```html
<link rel="stylesheet" href="cashflow.css">
<button class="cf-button">Review this plan</button>
```

Add `data-cf-theme="dark"` to any parent for the dark theme. Load the Hanken Grotesk font for the intended look.

Cashflow is a portfolio concept, not a real financial service.
