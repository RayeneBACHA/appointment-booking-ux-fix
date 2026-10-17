
# Appointment Booking UX Fix

A React + Vite project that reproduces and addresses a usability issue observed in the online appointment booking system of the German Federal Employment Agency (Bundesagentur für Arbeit).

## 1. Project Overview

The project demonstrates an issue with address-form processing and explores possible improvements to the user experience.

Original application:
https://web.arbeitsagentur.de/portal/terminvereinbarung/pc/agenturen/anliegenauswahl

This is an independent educational project and is not affiliated with or endorsed by the Bundesagentur für Arbeit.

## 2. Problem Description

When a user completes the required address fields, the appointment options do not immediately appear.

The user must perform an additional action, such as:

- Pressing Tab
- Clicking outside the input field
- Changing focus to another element

The behavior was observed on desktop and mobile devices.

This may confuse users who expect the appointment options to appear after entering their address.

## 3. Technical Investigation

The behavior was investigated using Chrome DevTools.

### Browser Events

While entering the address, the browser produces normal `input` events.

After the user leaves the active field, additional events occur:

- `change`
- `blur`
- `focusout`

### Network Analysis

The application sends an XHR request named `concerns` after the additional user interaction.

The observed request returned HTTP 200, followed by the appearance of the appointment options.

This suggests that the update may depend on an input-commit or focus-related event.

The exact root cause in the original Angular application remains unconfirmed.

## 4. Local Implementation

The project provides two modes.

### Buggy Mode

Simulates the observed behavior:

- The user completes the address.
- The appointment options remain hidden.
- Leaving the final field triggers their display.

### Fixed Mode

Implements three improvements:

1. A Continue button to confirm the address.
2. Support for submitting the form using Enter.
3. An optional automatic update after seven seconds without further input, provided the required fields pass validation.

Validation messages are displayed when the user attempts to continue with incomplete or invalid fields.

The seven-second delay is an experimental UX choice, not a verified solution to the original application's underlying issue.

## 5. Technologies

- React
- JavaScript
- Vite
- HTML
- CSS
- Git

## 6. Installation

Clone the repository:

```bash
git clone <https://github.com/RayeneBACHA/appointment-booking-ux-fix.git>
```

Enter the project directory:

```bash
cd appointment-booking-ux-fix
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## 7. Testing

1. Select Buggy Mode.
2. Complete all address fields.
3. Observe that the appointment options remain hidden.
4. Move focus away from the final input.
5. Observe that the options appear.
6. Switch to Fixed Mode.
7. Modify an address field.
8. Press Enter or click Continue to display the options.

Alternatively, wait seven seconds after completing the fields.

All appointment options are simulated locally.

## 8. Limitations

- This is a React reproduction, not the original Angular source code.
- No requests are sent to the Bundesagentur für Arbeit's appointment backend.
- The current validation checks required fields, postal-code format, and country selection.
- It does not verify whether a physical address exists.
- The project does not create real appointments.

## 9. Possible Future Improvements

- Validate postal-code and municipality combinations.
- Integrate an authorized address-verification service.
- Improve field-specific error messages.
- Add automated tests for keyboard and mobile interactions.
- Evaluate accessibility with keyboard and screen-reader testing.

## 10. Purpose

The project was developed to investigate a real-world usability problem, demonstrate a possible solution, and support technical discussion with the responsible development team.
