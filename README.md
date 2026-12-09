# Appointment Booking UX Investigation and Local Fix

Independent React + Vite prototype investigating a usability issue observed in the online appointment-booking flow of the **Bundesagentur für Arbeit** (German Federal Employment Agency).

**Original page:** [Online appointment booking](https://web.arbeitsagentur.de/portal/terminvereinbarung/pc/agenturen/anliegenauswahl)

> This is an independent learning project, not an official BA application or a patch to its production system. All appointment options shown in the prototype are local mock data. The prototype does not book appointments or use BA backend APIs.

## Problem 1 — Appointment options wait for an additional interaction

After the required address fields are filled, the **„Ihr Anliegen“** section may remain hidden, even though **Deutschland** is already selected. Moving focus away from the last edited field, for example by pressing **Tab** or clicking elsewhere, triggers the next step. The behavior was reported on desktop and mobile devices, and was observed regardless of which field was edited last.

This can leave users without a clear indication of how to continue.

### Evidence: Before and after the focus change

**Before:** The address form is displayed, but the appointment-reason section is not yet visible. No `concerns` request is present in the filtered network list.

![Address form before the focus change](src/assets/screenshots/01-before-focus-change.png)

**After:** Following a further interaction, the `concerns` XHR request appears with HTTP **200**, and the **„Ihr Anliegen“** section is shown.

![Appointment-reason section after focus change, with concerns request](src/assets/screenshots/02-after-focus-change.png)

## Investigation

The issue was explored using Chrome DevTools (Elements, Console and Network).

- Typing in a text field produced normal `keydown`, `input` and `keyup` events.
- Moving focus away from the edited field produced `change`, `blur` and `focusout` events.
- In the observed reproduction, the `concerns` XHR request appeared only after that additional interaction. It returned HTTP **200** and the appointment options appeared.
- Pressing **Alt** in the tested browser also caused the field to lose focus. This was confirmed by the corresponding `blur` and `focusout` events.

**Hypothesis:** Form validation or loading the appointment reasons may depend on a commit/focus-related event rather than reacting to completed input immediately. This remains a hypothesis. The original implementation and exact root cause were not available for inspection.

## Local prototype

The project contains two modes for comparison.

| Mode      | Behavior                                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Buggy** | Simulates the observed behavior by showing appointment reasons when the last edited field loses focus.                                                              |
| **Fixed** | Adds a **Weiter** submit button and supports **Enter** to continue. Also demonstrates an optional seven-second idle update after the input passes basic validation. |

Both modes keep the form and the appointment-reason list local. The **Fixed** mode is a UX proposal, not a confirmed solution for the production Angular code.

### Prototype screenshots

The two images below show the local React interface before entering an address. The main difference is the explicit action offered in Fixed mode. They illustrate the user interface, not the event behavior itself.

**Buggy mode:** No visible Continue button. Users must leave the edited field before the appointment-reason section can appear.

![Local React prototype in Buggy mode](src/assets/screenshots/04-local-buggy-mode.png)

**Fixed mode:** Provides a visible **Weiter zu „Ihr Anliegen“** button and supports form submission with **Enter**. An optional seven-second idle update is also implemented.

![Local React prototype in Fixed mode](src/assets/screenshots/05-local-fixed-mode.png)

### Why a Continue button?

A dedicated action makes it possible to proceed without discovering an implicit keyboard or focus behavior. It also lets users take their time when typing. The seven-second timer is an experimental alternative, not a reliable way to know whether a user has finished typing.

## Problem 2 — Possible address-validation gap

An additional observation suggests that invented street names or house numbers can pass through the address-entry step and reach the appointment-reason selection interface.

![Address form with a made-up street name and house number](src/assets/screenshots/03-address-validation.png)

This screenshot supports a **potential data-quality / validation concern**. It does **not** by itself establish that the address was verified, that a final appointment was booked, or that a security vulnerability exists. Server-side checks and the intended business rules have not been independently established.

The local prototype currently checks basic requirements (nonempty text fields, a five-digit postal code and country selection). It does not check whether a street or house number exists.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

To check the production build:

```bash
npm run build
```

## Test the UX comparison

1. Select **Buggy version** and fill in the required address fields.
2. Observe that **„Ihr Anliegen“** does not appear until the current field loses focus.
3. Switch to **Fixed version**.
4. Edit a field and confirm with **Enter** or the **Weiter** button.
5. Optionally, after completing all basic validation fields, leave the form unchanged for seven seconds to observe the idle update.
6. Enter missing or malformed data and submit to view the validation message.

The appointment options are mock data. No live booking is created.

## Technology

React, JavaScript, Vite, CSS, Chrome DevTools and Git.

## Limitations and future work

- This is a behavioral reproduction built in React. The original website appears to use Angular; this project is not a direct code patch.
- The precise trigger inside the original app has not been proven.
- The project has no address-registry integration or live booking backend.
- The `concerns` request is documented through browser observation, not reproduced as a call to BA systems.
- Possible improvements include per-field error messages, accessible status feedback, keyboard/screen-reader checks, and address verification through an authorized data source.

## Repository and use

The repository was prepared as a private code-review portfolio project. Access to a private GitHub repository requires an invitation from its owner; sharing the URL alone does not grant access.
