---
component: LakeButton
title: Button
status: stable
group: Actions
description: Starts an action or moves the user forward, from “Save” to “Suspend card”, in every Swan app.
stories: Button
variants: mode
examples:
  primary: { color: current }
  secondary: { color: gray }
  tertiary: { color: gray, icon: edit-regular }
states: [testOnly_hovered, testOnly_pressed, disabled, loading]
anatomy: { mode: primary, color: current, icon: add-circle-regular, pill: true, children: New member }
anatomyParts: [container, icon, icon-label, label, pill]
playground:
  children: Save limits
  color: current
  colors: [current, gray, negative, partner, warning]
  icons: [lock-closed-regular, arrow-right-filled, add-circle-regular]
  hide: [direction, forceBackground]
---

## Overview

A button does one thing: it runs an action (`onPress`) or goes somewhere (`href`). It comes in three modes, from loud to quiet, in two sizes, with an optional icon.

Colour says what kind of action it is: the environment colour for the main action, gray for everything around it, red for what’s hard to undo. `current` is the live or sandbox colour in the Dashboard, and the partner’s brand colour in Web banking.

### Use something else when

- **The link sits in a sentence:** `Link`.
- **It copies or downloads:** `LakeCopyButton`, `LakeDownloadButton`.
- **It turns something on or off:** `Switch` or `Toggle`.
- **It switches between views:** `SegmentedControl` or `TabView`.

## Modes

Mode sets how loud the button is. Colour should only say what kind of action it is, never decorate.

### primary

The one action that moves forward: Save, Continue, Confirm. Usually `current`.

### secondary

Alternatives next to a primary: Cancel, Back, Request update. Usually `gray`.

### tertiary

Low-stakes or repeated actions: toolbars, rows, icon only. Usually `gray`.

## Anatomy

Every part uses an existing Lake primitive. Sizes are fixed in `LakeButton.tsx`, not in tokens.

1. **Container.** 48 px high (40 small), min 90 px wide, radius 6. Padding 20 px, or 26 / 24 px with a start icon.
2. **Icon.** 20 px (18 small), same colour as the label. Optional, start or end.
3. **Gap.** 12 px between icon and label (8 small).
4. **Label.** `semibold` 16 (`smallSemibold` 14), one line, truncates.
5. **Notification dot.** 10 px, `negative-500`, 2 px ring in the page colour, 3 px outside the corner.

### Motion

Background and text colour change in 150 ms on hover. Press is instant: primary darkens with a `gray-900` layer at 15 %, secondary and tertiary step one shade darker. No motion on focus. Lake turns every transition off when the system asks for reduced motion.

### Details that matter

The label stays on one line and truncates. While loading, the content is hidden but keeps its place, so the button never changes width. Icon and spinner share one size (20 or 18 px). The notification dot has a 2 px ring in the page colour so it stays readable on any button.

## States

Focus uses the browser’s outline: tab to the playground button to see it. The story below comes straight from Storybook.

::example{story="ButtonStates"}

## Behaviour

A button only ever does one thing: run `onPress`, or follow `href`.

1. **Rest.** Shows its mode and colour. Disabled buttons sit at 50 % opacity with a not-allowed cursor.
2. **Hover.** Background and text step one shade darker in 150 ms. Nothing changes on touch screens.
3. **Press.** Mouse down, Enter or Space. Primary gets a 15 % dark layer, secondary and tertiary a darker fill. `onPress` runs on release.
4. **Loading.** Set by the app with `loading`. Content hides but keeps its width, a spinner takes the icon size. The button stops reacting and, today, leaves the tab order.
5. **Back to rest, or countdown.** The app sets `loading` back to false. With `disabledUntil`, the button waits with a fill and a seconds count, then wakes up. Focus is not restored today.

### Keys

| Key | What it does |
| --- | --- |
| Tab | Moves focus to the button. Disabled and loading buttons are skipped (tabindex −1). |
| Enter | Activates a button or follows a link. |
| Space | Activates a button. On a link, it scrolls the page, as browsers do. |

## Rules

### Usage

- **One primary per view.** It’s the action that moves forward. Everything else is secondary or tertiary.
- **Primary takes the environment colour.** `current` is live or sandbox in the Dashboard, the partner’s brand colour in Web banking. Never pick `live` or `swan` by hand.
- **Red only for what can’t be undone easily.** Delete, suspend, cancel a contract. Primary `negative` for the final confirmation, secondary `negative` to open it.
- **Cancel and Back are secondary gray**, placed before the primary.
- **Tertiary for repeated or low-stakes actions**: toolbars, rows, icon-only buttons.
- **Small in dense places only**: tables, toolbars, filters, side panels. Large everywhere else.
- **Full width (`grow`) in narrow footers**, as in mobile banking forms.
- **Groups use `LakeButtonGroup`**: 16 px between buttons.

### Accessibility

- **Icon-only buttons have a label.** The types require `ariaLabel` when there’s no text.
- **Links are links.** With `href`, the role becomes `link`, so middle-click and “open in new tab” work.
- **Loading is exposed** with `aria-busy`, and the button stops reacting.
- **Disabled** sets `aria-disabled` and removes the button from the tab order.
- **Focus** uses the browser’s default outline: Lake adds no style of its own.
- **Targets are 40 px or more** in both sizes.
- **Text contrast** passes AA except in sandbox and with warning.

## Content

- **A verb, and the object when it helps**: “Suspend card”, not “OK” or “Yes”.
- **Sentence case, no full stop**, 1 to 3 words.
- **The confirm button repeats the dialog’s verb**: “Suspend card?” is answered by “Suspend”.
- **One word per idea** within a flow: “Back” or “Previous”, not both.
- **Shared labels live in `common.*`** in each app’s `locales/en.json`, so they’re translated once.

## Props

Either `children` or `ariaLabel` is required: `ariaLabel` gives icon-only buttons their name.

## Tracking

Button sends nothing on its own. It carries a stable action ID given by the screen, so the app can count the task that starts, not the button.

- **Hooks.** `onPress`, and any `data-*` attribute, which `Pressable` passes to the DOM element.
- **Name the task.** Put `data-faro-id` on buttons that start a key task, as a kebab-case verb and object.
- **Only key tasks.** Confirm, save, create, delete. Not Cancel, Close or Back.
- **Never send** an ID built from data (`delete-webhook-${id}`), the translated label, or a label that holds a name.

```tsx
<LakeButton mode="primary" onPress={onInvite} data-faro-id="invite-member">
  {t("members.invite")}
</LakeButton>
```

## Known issues

1. **Contrast in sandbox and with warning.** White on sandbox-500 is 3.6:1, on warning-500 2.2:1; warning text on white 3.4:1.
2. **No focus style of its own.** `--focus-ring-color` exists in `main.css` but nothing reads it.
3. **Focus is lost after a submit.** Loading and disabled buttons leave the tab order.
4. **Any of the 13 colours can be picked.** No guard keeps colours to their intent, so the same action can look different.
5. **Three Figma libraries have a button**, none linked to this code.
