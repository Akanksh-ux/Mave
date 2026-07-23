# Implementation Plan - Maven Landing Page Final Polish

We will build the **Final CTA**, **Footer**, **Global Cursor**, **Scrollbars**, and **Background Effects** to deliver a polished experience.

---

## 1. Landing Page Final CTA ([FinalCta.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/landing/FinalCta.tsx))
- **Visuals**: Full-width glass panel with huge blurred gradient orbs, absolute animated grids, and subtle glows.
- **Content**: Headline *"Ready to build the future?"* and subheading *"Ship products faster with AI-powered workflows."*
- **Actions**: Primary *"Start Free"* and secondary *"Book Demo"* buttons with animated border shifts, hover glows, and scales.
- **Entrance**: Animate once on viewport scroll reveal using Framer Motion or GSAP ScrollTrigger.

## 2. Shared SaaS Footer ([Footer.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/landing/Footer.tsx))
- **Layout**: 4-column structured grid:
  - *Col 1*: Maven Logo, description (*"The AI operating system for modern product teams"*), and interactive social icon hover links (Github, LinkedIn, Twitter, Discord) showing glows and color transitions.
  - *Col 2 (Product)*: Features, Pricing, Integrations, Roadmap.
  - *Col 3 (Resources)*: Documentation, Blog, API, Community.
  - *Col 4 (Company)*: About, Careers, Privacy, Terms.
- **Bottom line**: *"© 2026 Maven. Crafted with precision."*

## 3. Global Custom Cursor ([CustomCursor.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/layout/CustomCursor.tsx))
- Renders an **outer ring** and **inner dot** tracking client pointer coordinates with smooth interpolation (GSAP quickTo or requestAnimationFrame).
- Scales the cursor ring up when hovering buttons and interactive links, glows when hovering cards, and fully hides on mobile viewports.

## 4. Background Effects ([GlobalBackground.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/layout/GlobalBackground.tsx))
- Renders background mesh gradients, floating particles, absolute noise overlays, and grid overlays across the page.
- Track pointer events to draw a soft radial light matching the mouse coordinates.

## 5. Styling Polish ([index.css](file:///c:/Users/akank/Documents/vs.java/maven/src/index.css))
- Formulate custom scrollbar rules in CSS: dark track background, rounded purple thumb, and subtle glows on hover.
- Injects standard keyframe transitions for navbar glass strength changes and button gradient shifts.

---

## Technical Files to Create & Modify

### [NEW] Components
1. [FinalCta.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/landing/FinalCta.tsx): Full-width landing CTA widget.
2. [Footer.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/landing/Footer.tsx): Responsive multi-column footer layout.
3. [CustomCursor.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/layout/CustomCursor.tsx): Floating cursor overlay.
4. [GlobalBackground.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/layout/GlobalBackground.tsx): Shader background canvas widget.

### [MODIFY]
1. [Home.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/components/landing/Home.tsx): Embed `FinalCta` at the bottom of the section list.
2. [index.css](file:///c:/Users/akank/Documents/vs.java/maven/src/index.css): Custom scrollbars and transitions.
3. [App.tsx](file:///c:/Users/akank/Documents/vs.java/maven/src/App.tsx): Mount the global custom cursor, global backgrounds, and render the `Footer` at the bottom of the landing layout.
