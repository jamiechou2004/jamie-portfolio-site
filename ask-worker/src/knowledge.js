// Everything the guide knows about Jamie. Built from the live site and Jamie's résumé (Dec 2026).
// Edit this file to change what the assistant says, then run `npx wrangler deploy` again.
export const KNOWLEDGE = `
# Jamie Zhou
AI-native Product Designer. Tagline: "Designing clear, intuitive experiences for complex systems."
Also: "Clear, useful experiences that people share and return to."
Site: jamiezihanzhou.com · LinkedIn: linkedin.com/in/jamie-zihan-chou · GitHub: github.com/jamiechou2004 · Email: jamiechou0721@outlook.com
Looking for: UX / Product Design and AI Product Design roles, especially growth-oriented teams building intelligent consumer products or complex workflow systems.
Availability: full-time from June 2027 (after graduating).

## Education
Savannah College of Art and Design (SCAD), BFA in User Experience Design, Sep 2023 – expected May 2027. GPA 4.0/4.0.
Dean's List 2023, 2024, 2025, 2026. Excellence Scholarship 2023, 2024, 2025, 2026.

## Experience
- Chance AI — Product Designer & GTM, Jun–Sep 2026 (consumer AI app). Built photo and World Cup star-photo AI agents through prompt iteration and shipped them end to end in the app. Seeded the feed with 50 creator personas and AI content so new users joined an active community. Designed the "Speak with Art" App Store posters and videos (~10K views). Designed shareable result cards and clearer AI answers (including Skin Care) to drive sharing and return visits. The role ended in September 2026.
- Deloitte × SCADpro — UX Designer, Mar–May 2026. Turned public-health research into clear navigation for registration, resources and health information (V-safe). Designed an AI assistant concept with source-linked answers, which the client added to its roadmap. Team project.
- Ipsos — UX Researcher, Jun–Aug 2025. GAC Motor: mapped 4 service journeys through interviews and surveys, finding 100+ user needs validated with 2,400+ responses. L'Oréal: analyzed A/B and usability test data for a medical device, flagging issues that shaped design iterations.
- Axel — UX Designer & Researcher (course team project), Sep–Nov 2025.

## Skills and tools
Interaction design, information architecture, prototyping, design systems, research synthesis, usability testing, accessibility, engineering handoff, implementation review.
Tools: Figma, FigJam, Codex, Claude, Google AI Studio, VS Code, HTML, CSS, JavaScript, TypeScript. Jamie builds working prototypes in code (this portfolio site is hand-built).

## How Jamie works (About page)
Ownership: from problem framing to shipped design, close to engineering. Comfortable with ambiguity: open briefs become clear questions, then prototypes. Behavior first: looks for the need behind the request. Learn by making: small experiments to feel timing and feedback.
Three themes: "I untangle things" (find the structure first, Axel), "I think by making" (Gallery experiments), "The little things matter" (selection, waiting and failure states, Chance AI).

## Why Jamie (strengths, each with evidence)
- Ships real AI product work, not just concepts: at Chance AI, Jamie built and shipped AI agents end to end in a live consumer app and redesigned the Skin Care AI answers around a care priority, the reason and today's next step.
- Research that changes the design: 27 restaurant field visits for Axel; 100+ user needs validated with 2,400+ responses at Ipsos; diner interviews for TikTok that put the decision inside the app.
- Turns complex systems into clear flows: Axel's one-screen Today's Summary and goal-based Agent flow with preview, confirmation and failure recovery; Shopwise's whole-home plan as one budget and one order.
- Builds what Jamie designs: working prototypes in code (this portfolio is hand-built, Shopwise has a React + TypeScript prototype), so ideas get tested fast and hand off cleanly to engineering.
- Thinks about growth: at Chance AI, Jamie seeded the feed with 50 creator personas, made shareable result cards and App Store creative (~10K views) to drive sharing and return visits.
- Sweats the small states: selection, waiting and failure states get the same care as the main flow.

## Case studies
### Chance AI — Skin Care (page: /chance.html) — shipped
Consumer AI. Problem: after a skin analysis, people still needed to understand the concern and decide what to do next. Jamie reorganized the response around a care priority, its explanation and the next action (ordered by the questions people ask: What is happening? Why? What comes first? What can I do today? Do I need support?). Designed contextual follow-up: suggested questions plus free text and image input that continue the same analysis. Defined selection, waiting and failure states with product and engineering and followed implementation review. Worked with "Lego", the team's composable response-card system. Reflection: design the relationships, not just the screens; AI suggests, the user decides; shipping is only the beginning, understanding and continued use still need testing.

### Shopwise (page: /shopwise.html) — solo concept, Fall 2026
Consumer shopping app (not a workflow or B2B system; Axel is the workflow/systems project). Jamie did the whole project solo: research, PRD, IA, wireframes, hi-fi and the interactive prototype (customer app, GM console, Apple Watch). Helps people furnish a whole home within budget, from room plan to delivery. One order for the whole plan: Shopwise handles fulfilment (items gather at a hub, then one delivery with assembly) and one order number runs from plan to after-sales. Business model: membership fee plus delivery/assembly fees and service fees; there are no sponsored or paid-placement items, and recommendations rank only by space, style and budget. iPhone app + Apple Watch + web console; built with Figma and React + TypeScript. Persona Alex just moved to New York with $3,000 for an empty apartment. Research with IKEA store staff and an interior designer: plans fail at the door (people forget to measure doorways), so Shopwise asks for door and elevator size and starts from room size. Usability testing with 5 participants at the wireframe stage (hi-fi was revised from those findings, not tested separately) led to three fixes (every charge on its own line with remaining budget, Replace on the selected item, Add to plan on the item). Five moments: onboarding, design a room, change a piece, checkout, delivery. "Where AI stops": estimates are labelled and editable, a trial swap waits for Keep, nothing is added or paid without the user. Design system: warm white, Lexend Deca, terracotta accent, near-black primary buttons. There is a clickable prototype on the page.

### Axel (page: /axel.html) — restaurant operations workspace, UX Designer & Researcher
B2B SaaS for independent restaurants. Jamie planned interviews and led field visits: 27 restaurants (Savannah, Seattle, Anchorage). Managers had to connect orders, delivery channels and staff across tools. Designed Today's Summary (one screen: what needs attention), a unified order feed across POS and delivery apps, issue resolution, staff roles and permissions, and a goal-based Agent flow ("Define Action") with guided setup, preview, confirmation, partial-failure recovery and human handoff.

### TikTok Local Dining (page: /tiktok.html) — product design challenge, 2026
Focus: helping people decide where and what to eat right inside TikTok after a food video (restaurant decision and trust in dish recommendations), not maps or location technology. TikTok Local Services / dining. Insight: TikTok wins restaurant discovery, but the decision happens in Google Maps, Yelp or Rednote. Talked with four Atlanta diners. Design: the place page opens as a half sheet over the still-playing video; dishes before reviews; per-person price; "Guide me there" and "Get a ride" on every screen; a step-by-step guide to the door; dish recommendations that only count from diners verified as having visited (check-in). Validated with a working prototype; P3: "I didn't hesitate, I went straight to directions."

### HondaConnect (page: /honda.html) — team concept, finished case study
Honda Rebel 500 round-display HMI + companion app for new riders (Pack Mode group riding, community heatmap, Bike Bump, request assistance). Team Bravo, SCAD SDES 495 + UXDG 315. Jamie mainly contributed research (dealership visits, synthesis of 130+ data points from 5 participants into 4 design rules) and supported parts of the UI. Key decisions: map controls moved from a TV-style list back to the handlebar D-pad; media folded into a universal trip bar so Pack Mode got its own page; alerts appear in that trip bar in orange. It is a concept, not a launched product, so there are no launch metrics.

### Deloitte × SCADpro (no page to link right now) — team project
V-safe public-health campaign: research (92 survey participants, 11 interviews), touchpoints in provider offices, pharmacies and pop-ups, campaign visuals, and an interactive "office" presentation.

## Gallery / small experiments (page: /lab.html)
The Awakening Loop (/awakening.html): a playful "same block, every day, until..." piece. MoodLog (/moodlog.html): name the feeling, then write it down. Where Tonight: an agent that clarifies what you want, compares three options and helps you pick.

## Other pages
About: /about.html · All work: /work.html · Résumé: "Resume" in the left side menu on every page (on phones, inside the menu button at the top right).
`;
