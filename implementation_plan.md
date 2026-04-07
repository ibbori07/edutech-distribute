# EduHub Web Application Implementation Plan

This plan outlines the steps to build the main screen and structural registration flow for the "EduHub" Edutech service platform, based on the provided specifications.

## Proposed Changes

We will develop a modern, highly-responsive, and accessible web UI using vanilla HTML, pure CSS (focusing on a clean, trustworthy public/B2B aesthetic), and JavaScript for interactivity.

### Base Styles & Assets
- `index.css`: A comprehensive stylesheet containing the design system (CSS variables for reliable blues, neutral grays, modern typography like 'Noto Sans KR' or 'Pretendard'). It will include:
  - Header/Footer styles (GNB dropdowns, utility menus).
  - UI components (buttons, input fields, badges, steppers).
  - Layout utilities (flex, grid).
- CSS Animations: Smooth transitions for dropdowns, accordion, sliders, and stepper flow.

### Main Homepage (`index.html`)
- **Header**: Logo, GNB with 2-depth dropdowns, Login/Signup utilities.
- **Hero/Banner**: Fixed banner representing the platform identity.
- **Integrated Search**: Collapsible search area.
  - Category badges.
  - Extensive table-based filter (Checkboxes for Category, Content Type, Language, etc.) with a reset button.
- **Main Content**: Split view for 'Edutech Services' and 'Teacher Sharing'.
- **Partner Slider**: Infinite scrolling slider for 5 registered company logos.
- **Bottom Section**: 2-column layout for Notices (list) and FAQ (accordion).
- **Footer**: Agency info and family site select box.

### Registration Flow (`signup.html`)
- **Step Controller**: 4-step progress indicator.
- Single Page Application (SPA) feel within `signup.html` via JS toggling sections (`step-1`, `step-2`, `step-3`, `step-4`).
- **STEP 1 (Terms)**: Accordion/Popups for terms details, checkbox validation to enable the Next button.
- **STEP 2 (Verification)**: Grid of auth providers, trigger button for Ministry of Interior auth (simulated popup).
- **STEP 3 (Info Entry)**: Read-only fields, custom ID (@domain UI), strength/match validation for password, email/phone verification simulation with 5-minute timer countdown, consent radios.
- **STEP 4 (Completion)**: Success message, masked ID display, navigation buttons.

### Script (`script.js`)
- Dropdown logic for GNB.
- Accordion functionality for FAQ.
- Infinite slider logic for company logos.
- Stepper state management for the signup flow.
- Form validations (password matching, required fields).
- Timer logic for email verification.
- Modal/Popup management for Terms and Single Sign-On.

## User Review Required

> [!IMPORTANT]
> The design aesthetic will prioritize a "clean, trustworthy, and modern B2B/Public Institution" feel, using a professional color palette (e.g., Trustworthy Blue and White/Grays). Does this align with your vision, or do you have specific brand colors in mind for the Seoul Office of Education or EduHub?

> [!NOTE]
> Since we cannot run actual backend logic, actions like "Identity Verification Popup", "Email Code Dispatch", and "Password Strength Validation" will be simulated realistically through JavaScript to demonstrate the UX.

## Verification Plan
1. Open `index.html` in the browser to verify the layout, search filters, slider, and dropdowns.
2. Open `signup.html` and step through the registration flow from Step 1 to 4, ensuring validations (checking required terms, matching passwords, countdown timer) work as specified.
