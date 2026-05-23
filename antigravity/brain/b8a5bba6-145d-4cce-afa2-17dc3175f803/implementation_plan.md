# Implementation Plan - Sofia Liaqat Portfolio Website

This plan details the design and implementation of a professional, modern, and highly attractive personal portfolio website for **Sofia Liaqat**, structured according to her background in Computer Science, Data Science, Generative AI, and Office Administration.

## Goal
Build a state-of-the-art, responsive personal portfolio website that showcases Sofia's technical capabilities, projects, professional experience, certifications, and versatile skills. The design will be premium, interactive, and fully customized to highlight both her AI/CS background and her strong administrative capabilities.

---

## User Review Required

> [!IMPORTANT]
> The portfolio will be created inside a dedicated directory: `C:\Users\A1 MOBILE SHOP\.gemini\antigravity\scratch\sofia-liaqat-portfolio`.
> Once the plan is approved, please open or set this subdirectory as your active workspace to easily view and run the project.

> [!NOTE]
> To truly showcase Sofia's skills, we are adding two highly premium interactive features:
> 1. **Interactive Diabetes Prediction Simulator**: A beautiful, client-side visual simulation based on her capstone project ("Advanced Diabetes Prediction in Pregnant Women using ML & Deep Learning"). Visitors can adjust sliders (Glucose, BMI, Age, etc.) and see a real-time prediction meter.
> 2. **AI Assistant Chatbot**: A smart client-side conversational widget where visitors can select questions or type inquiries about Sofia, receiving automated, intelligent responses about her qualifications, experience, and skills.

---

## Proposed Changes

We will create a pure, high-performance HTML/CSS/JavaScript application inside the project folder. This avoids heavy build steps, loads instantly, and runs seamlessly.

### Core Structure

```mermaid
graph TD
    A[index.html] --> B[styles.css]
    A --> C[script.js]
    A --> D[Assets/Images]
    B --> E[CSS Variable Theme System]
    C --> F[Dynamic Typing Effect]
    C --> G[Interactive ML Diabetes Simulator]
    C --> H[Interactive AI Chatbot Widget]
    C --> I[Contact Form & Toast System]
    C --> J[Theme Switcher Dark/Light]
```

### Component Breakdown

#### [NEW] [index.html](file:///C:/Users/A1%20MOBILE%20SHOP/.gemini/antigravity/scratch/sofia-liaqat-portfolio/index.html)
The main structural entry point, following semantic HTML5. It will include:
- **SEO Elements**: Meta tags, open graph metadata, and descriptive titles.
- **Glassmorphic Navigation Bar**: Brand monogram, links, and theme toggle.
- **Hero Section**: Big bold styling, background animation containers, typing subheadings, CTA buttons.
- **About & Education Section**: Profile details, side-by-side timelines for degrees (BS CS, ICS, Matric) and languages.
- **Skills Hub**: Filterable tabs (Technical, Office, Creative/AI) with glowing skill meters and cards.
- **Work Experience Section**: Visual timelines for Pak Peace International School and DIGISTARTUPGROUP.
- **Interactive Projects Showcase**: Capstone project block with the Diabetes Prediction Simulator and a showcase of other competencies.
- **Certifications & Interests Section**: Beautifully aligned cards with micro-animations.
- **Contact Form Section**: Clean layout, input animations, social links (GitHub, LinkedIn, Phone, Email, Location).
- **AI Chatbot Widget**: Fixed-position chat bubble that opens a beautiful interactive chat modal.
- **Toast Notifications UI**: Dynamic popups for events (e.g. message sent).

#### [NEW] [styles.css](file:///C:/Users/A1%20MOBILE%20SHOP/.gemini/antigravity/scratch/sofia-liaqat-portfolio/styles.css)
The style system, creating a premium visual environment:
- **Design Tokens**: Custom HSL variables for dark/light themes (primary violet/indigo, accents cyan/teal, dark-bg/light-bg, text-primary, text-secondary).
- **Typography**: Google Fonts ("Outfit" for headings, "Inter" for body text).
- **Glassmorphism**: Elegant blur effects, border gradients, and soft shadow styles.
- **Layouts**: Responsive Flexbox and Grid structures matching all screen sizes.
- **Animations**: Typing animations, fade-ins, float animations for backgrounds, and hover scale transitions.
- **Print stylesheet**: Integrated `@media print` rules to generate a beautiful, clean two-page PDF resume when clicking "Download CV".

#### [NEW] [script.js](file:///C:/Users/A1%20MOBILE%20SHOP/.gemini/antigravity/scratch/sofia-liaqat-portfolio/script.js)
The logic layer that makes the website alive:
- **Dark/Light Mode toggling**: Saved to local storage.
- **Typing effect**: Seamlessly loops through her professional roles.
- **Skills filtering**: Dynamic animation when clicking categories.
- **Diabetes Prediction Simulator**: A rule-based mathematical proxy of a diabetes ML model that evaluates entered metrics and visually plots risk gauges, displaying educational insights.
- **AI Chatbot system**: A robust, client-side responsive conversation system with a comprehensive database of queries about Sofia's bio, education, skills, and project details.
- **Form handler**: Evaluates fields and displays beautiful animated toast messages on success.

---

## Verification Plan

### Automated/Tool Verification
- We will open a server or host the files locally.
- Validate structure and accessibility using standard checks.
- Verify page responsiveness across multiple screen widths.

### Manual Verification
- Test all interactive elements: Theme toggle, Skill category filtering, Diabetes simulator sliders, AI Chatbot widget options, and the Contact form.
- Test CV print formatting by checking print layouts in a browser preview.
