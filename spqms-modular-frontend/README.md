# SPQMS — Smart Patient Queue Management System (Modular Frontend)

A complete, modular, frontend-only **Smart Patient Queue Management System (SPQMS)** built with plain HTML5, CSS3, and vanilla JavaScript.

## Overview
This project provides a central portal launcher linking to:
- **Patient Module (8 features):** Dashboard, Appointment Booking, Live Token Tracker (with local SVG QR code), Payments, Visit History, Prescriptions, Health Guides, and Feedback.
- **Doctor Module (5 features):** Dashboard, Queue Management, Write Prescription, Ward & Bed Status, and Doctor Profile.
- **Shared Modules (2 features):** Emergency Helpline console and Demo Authentication.

## Disclosure of Reconstructed Source
No prior SPQMS source code or screenshots were supplied in the active conversation history. This project was cleanly reconstructed to fulfill the exact directory tree, modularity rules, and functional requirements provided in the prompt.

## Folder Structure
- `index.html` — Central landing page and portal launcher
- `README.md` — Project documentation
- `assets/icons/` — `spqms-logo.svg`, `emergency-icon.svg`
- `assets/images/` — `hospital-banner.svg`, `qr-token.svg`
- `css/` — `global.css`, `layout.css`
- `js/store.js` — Shared `localStorage` state store (`spqms_v1_`) and toast notifications
- `pages/patient/` — 8 feature directories (`dashboard`, `booking`, `token`, `payment`, `history`, `prescriptions`, `guides`, `feedback`)
- `pages/doctor/` — 5 feature directories (`dashboard`, `queue`, `prescriptions`, `beds`, `profile`)
- `pages/shared/` — 2 feature directories (`emergency`, `auth`)

## Technologies Used
- HTML5 (semantic markup, accessible labels)
- CSS3 (CSS variables, Flexbox, Grid, responsive media queries)
- Vanilla JavaScript (ES6+, `localStorage` persistence)
- Local SVG assets (no external image dependencies)

## How to Run Locally in VS Code
1. Extract `spqms-modular-frontend.zip`.
2. Open the extracted `spqms-modular-frontend` folder in VS Code.
3. Install/use the **Live Server** extension, right-click `index.html`, and click **Open with Live Server**.
4. Alternatively, run `python -m http.server 8000` inside the folder and open `http://localhost:8000`.

## Shared Architecture & State Management
- `css/global.css` defines the design tokens, buttons, cards, badges, forms, tables, and toast notification styles.
- `css/layout.css` provides the responsive sidebar and topbar shell.
- `js/store.js` exposes `window.SPQMSStore` with `get()`, `set()`, `resetAll()`, and `toast()`. All keys are prefixed with `spqms_v1_`.

## Limitations & Future Backend Integration
All authentication, appointments, payments, prescriptions, bed assignments, and emergency requests are **demo simulations stored in browser `localStorage`**. For production use, connect `js/store.js` to a secure REST/GraphQL backend with real authentication, payment gateways, and encrypted medical records.
