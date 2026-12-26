# Execution Plan — MELODY STARS DUBAI Website

Based on [prd.md](./prd.md).

## Step 1: Gather Inputs & Assets
- [ ] Confirm project files to create (`index.html`, `style.css`, `script.js`, and `assets/`).
- [ ] Place the supplied team poster at `assets/melody-stars-poster.webp`.
- [ ] Provide real images for `assets/live-orchestra.jpg`, `assets/karaoke.jpg`, `assets/kaimuttippattu.jpg`, `assets/gazal-mehfil.jpg`, and `assets/performances/` — or confirm using clearly replaceable music-themed placeholders/generated images.

## Step 2: Inspect the Reference Website
- [ ] Open and inspect `https://b-techaluminiumfabrication.shabeebshibili130.workers.dev/` on desktop and mobile.
- [ ] Document page section order, layout grid, and spacing.
- [ ] Document color palette, backgrounds, and typography/font proportions.
- [ ] Document card styles, rounded corners, borders, and button hover effects.
- [ ] Document 3D depth/tilt effects, scroll animations, transitions, and gallery interactions.
- [ ] Document navigation bar behavior (sticky header, mobile menu).

## Step 3: Set Up the Project Structure
- [ ] Create the project layout:
  ```text
  song group/
  ├── index.html
  ├── style.css
  ├── script.js
  └── assets/
      ├── melody-stars-poster.webp
      ├── live-orchestra.jpg
      ├── karaoke.jpg
      ├── kaimuttippattu.jpg
      ├── gazal-mehfil.jpg
      └── performances/
  ```

## Step 4: Build the Core Design System (`style.css`)
- [ ] Replicate the reference site's CSS variables (colors, typography, spacing, border radii, shadows).
- [ ] Add responsive breakpoints for mobile, tablet, and desktop.
- [ ] Implement 3D perspective/hover styles, button transitions, elevation effects, and scroll-reveal animation classes.

## Step 5: Build All 7 Sections (`index.html`)
- [ ] **Navigation & Hero Section:** MELODY STARS DUBAI heading, tagline (`"One Beat. One Soul. One Melody."`), description, **Book Your Event** and **Explore Our Services** buttons, and `assets/melody-stars-poster.webp` with subtle 3D depth/lighting (no stretching or quality loss).
- [ ] **Event Booking / Enquiry Section** (replaces Price Calculator): Heading `"Plan Your Perfect Event"`, form with:
  - What do you need? (*Live Orchestra*, *Karaoke*, *Kaimuttippattu*, *Gazal Mehfil*)
  - Event Type (*Wedding*, *Birthday Party*, *Shop Inauguration*, *Private Function*, *Corporate Event*, *Other*)
  - Event Date
  - Event Location
  - Your Name
  - Phone Number
  - Additional Details (optional)
  - Submit button: **Send Booking Enquiry** (no fake prices or packages).
- [ ] **Our Services:** 4 interactive 3D cards (*Live Orchestra*, *Karaoke*, *Kaimuttippattu*, *Gazal Mehfil*).
- [ ] **Our Performances:** Interactive gallery matching the reference layout and 3D hover/lightbox interactions (using the team poster and music-event visuals).
- [ ] **Why Choose Us:** 4 feature cards (*Live Entertainment*, *Multiple Performance Styles*, *Special Event Experiences*, *Memorable Celebrations*).
- [ ] **Contact Us:** Heading `"Let's Make Your Event Special"` with two functional buttons:
  - **Chat on WhatsApp** → `https://wa.me/971582120950`
  - **Call Now** → `tel:+971505123985`
  - Final booking call-to-action.
- [ ] **Footer:** Business name, tagline, navigation links (*Home*, *Services*, *Performances*, *About*, *Contact*), and copyright `© 2026 MELODY STARS DUBAI. All rights reserved.`

## Step 6: Implement Interactivity (`script.js`)
- [ ] Responsive navigation toggle and smooth scrolling for anchor links.
- [ ] 3D hover/tilt effects on hero poster, service cards, and gallery cards.
- [ ] Scroll-triggered animations and performance gallery interactions.
- [ ] Booking form validation and WhatsApp redirect (`https://wa.me/971582120950?text=...`) pre-filled with customer name, selected service, event type, event date, event location, phone number, and additional details (no invented booking confirmation).

## Step 7: QA & Verification
- [ ] Test layout and responsiveness on desktop, tablet, and mobile viewports (no horizontal overflow, poster framing intact).
- [ ] Verify all navigation links, buttons, `tel:` link, WhatsApp link, and gallery interactions.
- [ ] Test booking form validation (missing required fields, valid submission message format).
- [ ] Confirm zero broken image paths, zero leftover B-TECH/aluminium text or images, and zero console errors.

## Step 8: Polish & Handoff
- [ ] Optimize image loading and add accessibility attributes (`alt` text, form `label`s, readable contrast, keyboard focus).
- [ ] Final review against Section 7 of `prd.md` (no fake prices, reviews, or statistics).
