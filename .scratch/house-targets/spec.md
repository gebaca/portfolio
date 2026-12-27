# Both house strips follow the mouse; drop the right strip's card hover

Status: ready-for-human

## Goal

- Both strips follow the mouse.
- The right strip no longer reacts to hovering or focusing project cards or the archive link.
- The left strip keeps its menu hover and click push.
- Nothing else changes.

This also removes the stuck-target bug in `houseFocus.ts`. No new module is needed: with one
kind of target left, `houseNav.ts` already is that module.

## Steps

Paths are under `src/`. Line numbers are from before any edit, so work bottom-up in each file.

### 1. `Components/Houses/useParallaxStrip.ts`

In this hook, `isFull` means "right strip" and `!isFull` means "left strip, with the menu".

1. Delete the `./houseFocus` import (lines 5-9).
2. Delete the `activeTarget` variable (lines 107-109).
3. Line 156: `const target = isFull ? null : getActiveNavTarget();`
4. Lines 163-167, so both strips use the mouse unless a menu item is active:
   ```ts
   const effectivePointerY = hoverBand
     ? (hoverBand.top + hoverBand.bottom) / 2
     : pointerY;
   ```
5. Lines 173-181: remove the `isFull ?` choice, so `calmTarget` is always the `1 - clamp(...)` formula.
6. Lines 213-219, where only the menu can produce a band now:
   ```ts
   const band: HoverBand | null = hoverBand
     ? { top: hoverBand.top - heights[i] / 2, bottom: hoverBand.bottom + heights[i] / 2 }
     : null;
   ```
7. Line 223, so fast scrolling never weakens the menu hover:
   `let shift = (hoverBand ? wave : wave * calm) + extraXs[i];`
8. Delete `unsubscribeFocus` (lines 237-242 and 276).
9. Lines 268-273: remove the `if (isFull)` so both strips listen to the pointer.

### 2. `Components/Sections/Works.tsx`

Delete `cardRef`, `archiveLinkRef`, `reportBand`, `clearBand`, `reportArchiveLink`,
`clearArchiveLink`, their `ref` / `onPointer*` / `onFocus` / `onBlur` props, and the
`useRef` and `houseFocus` imports.

### 3. Delete `Components/Houses/houseFocus.ts`

## Check

- `npm run build` and `npm run lint`: no new errors.
- With a mouse on a wide screen: both strips follow the pointer.
- Hovering a project card or the archive link adds no extra push. Other cards still dim.
- Hovering or tabbing to a menu item moves the left strip; clicking it gives the push.

## Optional

- The left strip moves less (`shiftScale` 0.35 against 1, line 52 of the hook). If following the
  mouse looks too faint, raise it. It also scales the menu hover and click push.

## Comments

2026-12-26: Superseded in part. The menu hover and click push were also removed (they did not look good, "for now"), so `houseNav.ts` is deleted and both strips only follow the mouse.
