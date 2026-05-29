---
name: project-auth-conventions
description: Auth UI conventions: component structure, shared BgLines component, logo asset paths, theme tokens, and how form validity is mirrored into signals.
metadata:
  type: project
---

## Auth page structure
All auth screens (login, forgot password, reset password) are siblings rendered inside `<router-outlet>` of `auth-layout`. The layout handles the `bg-backdrop` background, the `BgLines` decorative corner artwork (top-right rotated 180°, bottom-left), and the version footer. Pages only need to render the card form.

## BgLines component
`app-bg-lines` lives in `src/app/presentation/layout/auth-layout/bg-lines.ts`. It is decorative-only (`aria-hidden="true"`), sized `362x252px` via host class. Import and use it in the layout, NOT in individual page components.

## Logo asset paths
Logo SVG parts are under `/assets/auth/logo/`: `g81.svg`, `g82.svg`, `g83.svg`, `t681.svg`, `g87.svg`. Eye icon: `/assets/auth/icons/eye.svg`. Decorative background stripe SVGs: `/assets/auth/bg/rect-368.svg` etc.

## Theme tokens in styles.css
Do not modify `styles.css` during parallel editing sessions. Available tokens:
- Colors: `primary` (#01427e), `primary-hover`, `backdrop` (#cfd8dc), `muted` (#474747), `field` (#49454f), `outline` (#e3e2e3), `disabled` (#d3d3d3)
- Text scale: `text-heading` (24px), `text-body` (16px), `text-caption` (18px)
- Card: `max-w-card` (436px), `shadow-card`
- Font: `font-sans` = Nunito Sans

## Form validity + signals (OnPush pattern)
With `ChangeDetectionStrategy.OnPush`, `form.valid` is not reactive on its own. Mirror it into a signal via `statusChanges` + `takeUntilDestroyed`:
```ts
ngOnInit(): void {
  this.form.statusChanges
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(() => this.formValid.set(this.form.valid));
}
```
Then use `computed()` over that signal.

## Inline values not yet tokenized
- Error/countdown red: `#b3261e` (Figma: `Primarios/Rojo` is `#ea0029` but this is Material error red used in input validation). Suggest token name: `--color-error: #b3261e`.
- Small button font size: `14px` (Figma: `Componentes/Boton/Small`). Suggest token: `--text-btn-sm: 14px`.
- Code digit input width: `42px` / height `50px` — no standard Tailwind scale value covers these exactly.
