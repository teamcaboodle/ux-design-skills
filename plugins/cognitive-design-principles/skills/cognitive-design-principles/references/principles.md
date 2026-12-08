# Cognitive Design Principles

48 principles for auditing cognitive load and cognitive accessibility. The five categories follow Microsoft's cognitive demands: recall, focus, learning, decision-making and communication (MS-Cog).

Each principle has:
- **Why:** the reason it matters
- **Look for:** signals to check in a UI or in code (these are the author's audit heuristics)
- **Bad / Good:** an example of each
- **Do:** what to change
- **Source:** tags from the [source key](#source-key)

Every number in this file has a source tag or is labelled as a convention.

## Contents

- [Source key](#source-key)
- [Mindset](#mindset)
- [Memory](#memory): M1–M9
- [Focus](#focus): F1–F8
- [Learn](#learn): L1–L6
- [Decide](#decide): D1–D11
- [Communicate](#communicate): C1–C14
- [Out of scope](#out-of-scope)

---

## Source key

| Tag | Source | Version/date | URL |
|---|---|---|---|
| `COGA x.y.z` | W3C, Making Content Usable for People with Cognitive and Learning Disabilities (pattern number) | Group Note, 29 Apr 2021 | https://www.w3.org/TR/coga-usable/ |
| `COGA-Voice` | W3C COGA Research Module: voice systems | **Draft** Note, 5 Feb 2026 | https://www.w3.org/TR/coga-voice/ |
| `COGA-Safety` | W3C COGA Research Module: online safety (algorithms and data) | **Draft** Note, 5 Feb 2026 | https://www.w3.org/TR/coga-safety/ |
| `COGA-SDM` | W3C COGA Research Module: supported decision-making | **Draft** Note, 5 Feb 2026 | https://www.w3.org/TR/coga-sdm/ |
| `WCAG x.y.z` | WCAG 2.2 success criterion | Recommendation, 12 Dec 2024 edition | https://www.w3.org/TR/WCAG22/ |
| `WCAG3 x.y.z` | WCAG 3.0 guideline | **Draft**: Working Draft, 10 Sep 2026; not for conformance | https://www.w3.org/TR/wcag-3.0/ |
| `EN 301 549 x.y.z` | ETSI EN 301 549, Harmonised European Standard (clause number). Web requirements now align to WCAG 2.2 A/AA. It supports the European Accessibility Act (Directive (EU) 2019/882). Clause 4.2.10 is "Usage with limited cognition, language or learning" | V4.1.1 (2026-09): published Sep 2026; presumption of conformity applies once cited in the EU Official Journal | https://www.etsi.org/deliver/etsi_en/301500_301599/301549/04.01.01_60/en_301549v040101p.pdf |
| `ISO 21801-1 x.y.z` | ISO 21801-1:2020 Cognitive accessibility, Part 1: General guidelines (clause number). Part 2, ISO 21801-2:2022, covers reporting. Clause headings verified from the published table of contents; full text paywalled | Jan 2020 | https://www.iso.org/standard/71711.html |
| `DfE Gn` | Department for Education cognitive accessibility guidelines: G1 Understand what things are, G2 Find what they need, G3 Clear content, G4 Avoid and correct mistakes, G5 Focus, G6 Memory, G7 Help, G8 Personalisation | Last reviewed 4 Sep 2026 | https://accessibility.education.gov.uk/guidelines/coga |
| `GOV.UK question pages` | GOV.UK Design System pattern: question pages | Living guidance | https://design-system.service.gov.uk/patterns/question-pages/ |
| `GOV.UK check answers` | GOV.UK Design System pattern: check answers | Living guidance | https://design-system.service.gov.uk/patterns/check-answers/ |
| `GOV.UK error summary` | GOV.UK Design System component: error summary | Living guidance | https://design-system.service.gov.uk/components/error-summary/ |
| `GOV.UK validation` | GOV.UK Design System pattern: validation | Living guidance | https://design-system.service.gov.uk/patterns/validation/ |
| `GOV.UK start page` | GOV.UK Design System pattern: start using a service | Living guidance | https://design-system.service.gov.uk/patterns/start-using-a-service/ |
| `GOV.UK text input` | GOV.UK Design System component: text input (hint text) | Living guidance | https://design-system.service.gov.uk/components/text-input/ |
| `GOV.UK select` | GOV.UK Design System component: select | Living guidance | https://design-system.service.gov.uk/components/select/ |
| `GOV.UK style` | GOV.UK writing guidelines: clear language | Living guidance | https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/ |
| `HO <poster>` | Home Office "Dos and don'ts on designing for accessibility" posters: anxiety, autism, deaf, dyslexia, low vision | 2016; anxiety poster 2018; repo archived 14 Oct 2026 | https://ukhomeoffice.github.io/accessibility-posters/ (2016 posts: https://accessibility.blog.gov.uk/2016/09/02/dos-and-donts-on-designing-for-accessibility/) |
| `HO readability` | Home Office Design System: readability | Living guidance | https://design.homeoffice.gov.uk/accessibility/written-content/readability |
| `MS-Cog` | Microsoft, Inclusive Design for Cognition guidebook | 2023 | https://inclusive.microsoft.design/tools-and-activities/InclusiveDesignForCognitionGuidebook.pdf |
| `MS-MH` | Microsoft, Mental Health Guidebook | 2025 | https://inclusive.microsoft.design/articles/mental-health-guidebook |
| `CPACC` | IAAP CPACC Body of Knowledge | Content Oct 2023; v4.0, Feb 2025 (cognitive section unchanged) | https://www.accessibilityassociation.org/sfsites/c/resource/CPACCBoK |
| `UD n.x` | 7 Principles of Universal Design (guideline number) | v2.0, NC State University, 1997 | https://design.ncsu.edu/research/center-for-universal-design/ |
| `NIST 800-63B-4` | NIST SP 800-63B-4, Digital Identity Guidelines: Authentication | Final, Jul 2025 | https://pages.nist.gov/800-63-4/sp800-63b/authenticators/ |
| `Research: Pashler 2008` | Pashler et al.: no evidence that matching teaching to a preferred mode improves learning | 2008 | https://pubmed.ncbi.nlm.nih.gov/26162104/ |
| `Research: Kalyuga (expertise reversal)` | Kalyuga et al., "The expertise reversal effect": guidance that helps novices can hinder experts | 2003 | https://ro.uow.edu.au/edupapers/136 |
| `Research: Scheibehenne 2010` | Scheibehenne et al.: choice overload meta-analysis, mean effect about zero | 2010 | https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf |
| `Research: Chernev 2015` | Chernev et al.: choice overload occurs only under certain conditions | 2015 | https://www.kellogg.northwestern.edu/faculty/research/detail/2015/when-product-assortment-leads-to-choice-overload-a-conceptual |
| `Research: Commarford 2008` | Commarford et al.: broad voice menus beat deep ones, especially for people with lower working memory | 2008 | https://doi.org/10.1518/001872008X250665 |
| `Research: Piepenbrock 2013` | Piepenbrock et al.: dark text on a light background reads better for most people | 2013 | https://docserv.uni-duesseldorf.de/servlets/DerivateServlet/Derivate-31413 |
| `Research: Larson` | Larson, "The Science of Word Recognition" (Microsoft Typography): capitals are slower because they're less practised | 2004 | https://learn.microsoft.com/en-us/typography/develop/word-recognition |
| `Research: Annals of Dyslexia 2026` | Meta-analysis: dyslexia fonts have no reliable effect; spacing matters more | 2026 | https://doi.org/10.1007/s11881-026-00389-8 |
| `Research: Wroblewski 2009` | Wroblewski: inline validation in web forms | A List Apart, 2009 | https://alistapart.com/article/inline-validation-in-web-forms/ |
| `Research: Baymard` | Baymard Institute: inline form validation | Living article | https://baymard.com/blog/inline-form-validation |
| `Author` | The author's own rule or heuristic; no listed source states it | n/a | n/a |

---

## Mindset

These shape how you audit. They aren't audit items.

- **Design for the worst day.** When auditing, picture someone tired, stressed or interrupted using the screen. Would they still finish the task? (Author)
- **"Solve for one, extend to many"** (Microsoft). A fix for one person's need usually helps many others. (MS-Cog · UD 1a)
- **Design for a need, not a diagnosis.** Many conditions share needs such as memory, focus or decision support. Design for the need. (MS-Cog)
- **Same experience where possible, equivalent when not.** Make the default accessible instead of building a separate version. (UD 1a)
- **"Recognize exclusion", "Learn from diversity"** (Microsoft). Exclusion happens by default. People who adapt every day are experts, so involve them. (MS-Cog)
- **Self-belief is situational.** Confidence and ability change with context and stress. Design for people's low moments. (MS-Cog)

---

## Memory

### M1. Your interface does the remembering, not your user.

**Why:** People can hold only a few things in mind at once. Each detail they must carry between steps makes the task harder.

**Look for:** details from an earlier step needed later but not shown; asking again for information already given; confirmation pages with no details; multi-step flows with no recap.

**Bad:** A booking confirmation that just says "Booking confirmed". **Good:** A confirmation that repeats every detail entered.

**Do:** Show earlier answers where they're needed. Pre-fill or offer to reuse what people already gave (WCAG 3.3.7). Carry names, dates and reference numbers forward.

**Source:** DfE G6 · COGA 4.7.5 · WCAG 3.3.7

### M2. Show options; don't make people recall them.

**Why:** Recognising an option is easier than recalling it. People shouldn't need to remember exact commands, codes or values.

**Look for:** missing `autocomplete` attributes on name, email, address and phone inputs; very long `<select>` lists; free-text fields with no suggestions for known values; features reachable only by typed commands or memorised shortcuts.

**Bad:** An address form that makes you type everything from scratch. **Good:** A form that suggests saved addresses and recent entries.

**Do:** Add `autocomplete` attributes to personal-data fields (WCAG 1.3.5). For long lists, use typeahead suggestions; GOV.UK treats `<select>` as a last resort. Show recent and frequent items. Make the current state visible.

**Source:** DfE G6 · COGA 4.7.5 · WCAG 1.3.5 · CPACC · GOV.UK select

### M3. Don't block paste or make people remember.

**Why:** Blocking paste forces people to retype what they have already stored, such as a card number, email or password, and that invites errors. Recalling passwords, retyping codes and solving puzzles are cognitive function tests (WCAG's term): they check memory and thinking, not identity. WCAG 3.3.8 asks for a way to log in without one.

**Look for:** `onPaste` with `preventDefault` (or `onpaste="return false"`) on any field, including confirm fields (email, card number, password, code); `autocomplete="off"` on login fields; password composition rules or forced rotation; puzzle CAPTCHAs; one-time codes split across inputs that block paste.

**Bad:** Passwords that must include symbols and be changed every few months. NIST 800-63B-4 says services SHALL NOT impose composition rules or require periodic changes. **Good:** Passkeys, magic links or biometrics, plus full password manager support.

**Do:** Allow paste and autofill in every field, including confirm fields. Support password managers. Offer a passwordless option. Drop composition rules and forced rotation. Use longer sessions where security allows.

**Source:** WCAG 3.3.8 · COGA 4.7.1–4.7.3 · COGA 4.7.5 · NIST 800-63B-4 · DfE G6

### M4. Requirements stay visible, not behind hover.

**Why:** Tooltips vanish, are hard to use on touch screens and make people remember the content while they type.

**Look for:** requirements only in a `title=` attribute or tooltip; info icons that hide rules; hover content that disappears when the pointer moves.

**Bad:** Password rules shown only when you hover over a small icon. **Good:** Rules shown under the label, visible while you type.

**Do:** Put requirements inline, visible without any action. Use tooltips only for extra detail, never for requirements. If content appears on hover or focus, make it dismissible and hoverable, and keep it visible until the pointer or focus moves away, the user dismisses it, or it's no longer valid (WCAG 1.4.13).

**Source:** DfE G6 · WCAG 1.4.13

### M5. Hints show the expected format before people type.

**Why:** A hint tells people what's expected, so they don't have to remember format rules or find them by getting it wrong.

**Look for:** `placeholder` used instead of a `<label>` or hint; hints that appear only after an error; hints placed below the field; no example for fields with a set format.

**Bad:** A phone field with no format guide until you get it wrong. **Good:** A hint between the label and the field: "For example, 07700 900000".

**Do:** Put hint text above the field, under the label, and link it with `aria-describedby`. Never rely on placeholder text alone; it disappears as people type. Include an example of the format.

**Source:** DfE G1/G6 · GOV.UK text input

### M6. Save progress so people can stop and resume.

**Why:** People get interrupted and need breaks. If they lose their work they have to start again, and some won't.

**Look for:** form state not kept across steps or on Back; no Back link in multi-step flows; no draft saving in long tasks; data lost on timeout or re-login; no "save and come back later".

**Bad:** A multi-step form that empties when you press Back. **Good:** A form that saves each step and shows what's done when you return.

**Do:** Keep data when people go back, and add a clear Back link; don't rely only on the browser's back button (GOV.UK question pages). Keep data after re-authentication (WCAG 2.2.5). Save automatically, or offer "save and come back later", with save points in long tasks. Show what's done when people return.

**Source:** COGA 4.5.2/4.5.9 · WCAG 2.2.5/2.2.6 · MS-Cog · DfE G4 · GOV.UK question pages

### M7. Don't rely on calculation or accurate spelling.

**Why:** Mental arithmetic and exact spelling are hard for many people, including people with dyscalculia or dyslexia. A typo shouldn't stop the task.

**Look for:** search with no typo tolerance or "Did you mean"; asking people to work out totals, dates or differences; codes or answers that must be typed exactly.

**Bad:** A search that returns "No results" for "recieve". **Good:** A search that shows results for "receive" and says so.

**Do:** Do the maths for people: show totals, amounts left and end dates. Make search tolerate typos and suggest corrections. Where an answer must be exact, offer radios or suggestions (not a long `<select>`) instead of making people type it.

**Source:** COGA 4.7.5 · HO dyslexia · EN 301 549 4.2.10

### M8. Support reminders and people's own systems (saved items, favourites, reminders).

**Why:** Many people manage memory with reminders, lists and saved items. Products that support these systems save them effort.

**Look for:** no way to save, bookmark or favourite items; no reminders for appointments, deadlines or renewals; pages whose URL can't be bookmarked or shared; no history of past orders or actions.

**Bad:** An appointment booked with no email, calendar file or reminder. **Good:** A confirmation with "Add to calendar" and an optional reminder.

**Do:** Let people save items and lists. Offer opt-in reminders for things that matter. Let people add events to their own calendar. Keep stable URLs that can be bookmarked.

**Source:** COGA 4.8.7 · MS-Cog

### M9. Voice, chat and AI interfaces mustn't make people hold the conversation in their head.

**Why:** Spoken menus and long chat replies make people hold options in mind while they listen or read. Broad, shallow voice menus work better than deep ones, especially for people with lower working memory.

**Look for:** deep phone menu trees; option numbers said before the option; no way to skip the menu or reach a human; chat with no visible history; bots that lead with no way for the user to take control.

**Bad:** A phone menu that reads every option before you know which number to press, then opens another menu. **Good:** A shallow menu that says the option before the number, with a way to reach a person at any point.

**Do:** Offer a way to skip the menu, for example to a human or to web chat. Keep menus shallow and say the option before the number. Keep a visible conversation history, and let the user decide who leads.

**Source:** COGA 4.7.4 · COGA-Voice · MS-Cog · Research: Commarford 2008

---

## Focus

### F1. Every element must earn its place.

**Why:** Every banner, animation and competing element takes attention. On busy screens, people have to filter out what doesn't matter before they can start.

**Look for:** several competing calls to action; decorative animation; banners and promos stacked above the task; dashboards that show everything at once; no clear main element.

**Bad:** A dashboard showing every metric when you need one. **Good:** One clear main element, related items grouped, secondary actions out of the way until needed.

**Do:** Ask of every element: does it help the current task? Make one thing stand out most. Group related items, with white space between groups. Move secondary content off the main path.

**Source:** DfE G5 · COGA 4.6.3 · CPACC

### F2. Don't interrupt people mid-task.

**Why:** Interruptions cost attention, and getting back to where you were takes effort.

**Look for:** a modal on page load; newsletter or promo popups; `beforeunload` promos; cross-sell popups during checkout; stacked modals; chat widgets that open by themselves.

**Bad:** Cross-sell popups during checkout. **Good:** Suggestions saved for the order confirmation page.

**Do:** Use inline content instead of modals where you can. Hold non-urgent prompts until a natural break or the end of the task. Never stack modals. Let people postpone or turn off interruptions, except emergencies (WCAG 2.2.4).

**Source:** DfE G5 · COGA 4.6.1 · WCAG 2.2.4

### F3. Let people control notifications at the source.

**Why:** Notifications compete for attention and can add stress. People should be able to quieten them without hunting through settings.

**Look for:** notifications with no mute or snooze on the notification itself; all-or-nothing notification settings; no way to pause notifications for a while.

**Bad:** Push notifications that can only be stopped deep in account settings. **Good:** Each notification offers "Mute this type" and "Pause for now".

**Do:** Put controls on the notification itself. Let people choose by type, and pause all of them for a while. Let people postpone non-urgent updates (WCAG 2.2.4).

**Source:** WCAG 2.2.4 · MS-MH

### F4. Nothing moves or plays unless people ask.

**Why:** Movement and sound pull attention from the task, and some motion causes discomfort.

**Look for:** `autoplay` on video or audio; auto-advancing carousels; animation without a `prefers-reduced-motion` guard; parallax; moving content with no pause control.

**Bad:** A news page where video plays as soon as you land. **Good:** Media that waits for you to press play, with clear controls.

**Do:** Don't autoplay media. Give anything that moves, blinks or scrolls a pause or stop control (WCAG 2.2.2). Respect `prefers-reduced-motion`: replace slides, zooms and parallax with fades or nothing (WCAG 2.3.3).

**Source:** DfE G5/G8 · COGA 4.5.1/4.9.1 · WCAG 2.2.2/2.3.3

### F5. Start with one thing per page.

**Why:** A page that asks one thing is easier to understand and keeps people focused on it.

**Look for:** long single-page forms; several unrelated questions on one screen; pages that mix a task with promotions.

**Bad:** An insurance form with dozens of fields on one screen. **Good:** One question per page, with progress shown.

**Do:** Start with one question per page; combine questions only if research shows it helps. Keep closely related fields together, such as the parts of an address. Let people check their answers at the end (D8).

**Source:** DfE G5 · GOV.UK question pages · COGA 4.2.4 · EN 301 549 4.2.10

### F6. Cut every step that doesn't serve the user's goal.

**Why:** If the effort is greater than people's motivation, they give up. Designers control the effort.

**Look for:** forced account creation before the task; repeated confirmations; steps that serve the business, not the user; cancel or unsubscribe flows longer than sign-up.

**Bad:** Making people create an account to read one article. **Good:** Direct access, with an account offered as a benefit.

**Do:** Map each step to a user goal and remove the rest. Keep the critical path short. Keep unsubscribing and cancelling short too.

**Source:** MS-Cog · COGA 4.6.2 · WCAG3 2.9.6

### F7. Time limits must be adjustable, with a warning.

**Why:** Time pressure makes thinking harder. People who read slowly, check carefully or feel anxious may run out of time.

**Look for:** `setTimeout` or countdowns on forms; sessions that expire with no warning; timers on checkout or booking; data lost when time runs out.

**Bad:** A ticket booking countdown with no way to extend. **Good:** No limit, or a warning before time runs out with a one-click "Give me more time".

**Do:** Remove time limits where you can. Otherwise, warn before time runs out and let people extend it (WCAG 2.2.1). Tell people upfront if inactivity could lose their data (WCAG 2.2.6). Keep their data if the session expires (M6).

**Source:** WCAG 2.2.1/2.2.6 · DfE G4 · HO anxiety · EN 301 549 4.2.10 · ISO 21801-1 7.3

### F8. Show people where they are and how far they've got.

**Why:** People get distracted and come back. They need to see where they are, how they got there and what's left.

**Look for:** deep pages with no breadcrumbs; navigation with no current-page marker (no `aria-current`); multi-step flows with no progress indicator; page titles that stay the same between steps.

**Bad:** Deeply nested pages with no sign of where you are. **Good:** Breadcrumbs, a highlighted current section and a step indicator.

**Do:** Use breadcrumbs on deep sites. Highlight the current section. Show progress in multi-step tasks. Make each page title say where people are.

**Source:** DfE G5 · WCAG 2.4.8 · COGA 4.3.2

---

## Learn

### L1. Make each page's purpose and structure obvious.

**Why:** People should know at a glance what a page is for and how it's organised. Otherwise they must work it out before they can act.

**Look for:** a missing or generic `<title>`; no `<h1>`, or headings that don't describe the content; skipped heading levels; no visible structure; a main action that's hard to find.

**Bad:** A page titled "Home" whose first heading is "Welcome". **Good:** A title and heading that say what the page is for, such as "Apply for a parking permit".

**Do:** Give each page a descriptive title and one clear main heading. Use headings that describe the content below them. Put the purpose and main action near the top.

**Source:** COGA 4.2.1/4.3.3 · WCAG 2.4.2/2.4.6 · DfE G2

### L2. Be predictable: same thing, same place, same behaviour.

**Why:** Consistency lets people act on habit instead of working out each screen.

**Look for:** navigation that moves between pages; the same action labelled differently; components that behave differently in different places.

**Bad:** A back button that sometimes goes back a page and sometimes closes the app. **Good:** The same actions, labels and positions on every screen.

**Do:** Keep navigation in the same place and order (WCAG 3.2.3). Name and style the same function the same way (WCAG 3.2.4). Keep help in the same place (WCAG 3.2.6; see C11). Follow platform norms.

**Source:** DfE G1 · COGA 4.2.2/4.2.3 · WCAG 3.2.3/3.2.4/3.2.6

### L3. Controls should look like controls and say what they do.

**Why:** People should know what will happen before they click or tap. Unclear controls make people guess or go looking for help.

**Look for:** "Submit", "Go", "Click here" or "OK" labels; clickable `<div>`s styled as plain text; links that don't look like links; hidden gestures with no visible clue; a change of page or context when a field gets focus or input.

**Bad:** A vague "Submit" button, or a swipe action with no sign it exists. **Good:** A button that says "Save and continue to payment".

**Do:** Label buttons with the action and its result. Make controls look interactive. Don't change context on focus or input (WCAG 3.2.1/3.2.2). Make core tasks possible without the help pages, and link to documentation for people who want more.

**Source:** DfE G1 · COGA 4.2.5/4.2.6 · WCAG 3.2.1/3.2.2

### L4. Pair icons with words.

**Why:** An unfamiliar icon is a puzzle. A text label removes the guesswork.

**Look for:** icon-only buttons, even with an `aria-label`; abstract or brand-specific icons; meaning given only in a tooltip.

**Bad:** An abstract geometric icon for settings. **Good:** A familiar icon with a visible text label.

**Do:** Give icons a visible text label. Use widely known symbols such as home, search, menu and close. When in doubt, use words.

**Source:** DfE G1 · COGA 4.2.7

### L5. Support beginners and experienced users.

**Why:** Beginners need guidance, but the same guidance slows experienced users down. Design for both experience levels.

**Look for:** tutorials that can't be skipped; no onboarding or guidance at all; advanced options mixed in with the basics; unexplained jargon; help that can't be found again once dismissed.

**Bad:** Pro software that drops you into a blank canvas with no help, or a tour you can't skip. **Good:** An optional guided start, with advanced options shown on demand.

**Do:** Offer both a guided route and a way to explore. Make guidance skippable and easy to reopen. Show simple options first and advanced ones on demand. Test with people who call themselves "not technical".

**Source:** MS-Cog · Research: Pashler 2008; Kalyuga (expertise reversal)

### L6. Respect people's settings and tools.

**Why:** Many people rely on browser settings, extensions and assistive tools. Products that break them take away vital support.

**Look for:** right-click, paste or text selection disabled; layouts that break with browser extensions or reading tools; ignoring `prefers-color-scheme`, `prefers-contrast` or `prefers-reduced-motion`; a forced light or dark theme; personalisation choices that aren't remembered.

**Bad:** An app that forces light mode and ignores the system setting. **Good:** An app that follows the system theme and offers an override.

**Do:** Use standard HTML that works with helper tools. Follow the system light or dark setting and offer an override: some people need dark mode, while others read light-on-dark worse. Don't disable browser features. Support personalisation, such as a simplified view, and remember people's choices.

**Source:** COGA 4.9.2–4.9.4 · DfE G8 · ISO 21801-1 7.4.6 · Research: Piepenbrock 2013

---

## Decide

### D1. Make large choices manageable.

**Why:** Choosing takes effort, and a long, flat list can lead to giving up or a rushed choice. Research finds the effect depends on context, so structure matters more than a fixed number of options.

**Look for:** long lists with no default, recommendation, filter or grouping; catalogues with no starting point; complex choices made in one step.

**Bad:** A streaming service showing hundreds of titles with no starting point. **Good:** A few recommended picks, plus filters to narrow the rest.

**Do:** Set sensible defaults. Offer recommendations. Let people filter and sort before showing everything. Group options, and break complex choices into smaller steps.

**Source:** MS-Cog · COGA 4.6.3 · Research: Scheibehenne 2010; Chernev 2015

### D2. Summary first, detail on demand.

**Why:** Some people decide on one key fact; others need the full picture. Layers of detail serve both.

**Look for:** comparisons that need several tabs; key facts buried in long text; no summary of the differences between options.

**Bad:** Having to open several tabs to compare products. **Good:** A comparison table with key facts first and details on demand.

**Do:** Lead with a short summary of the key facts. Let people expand for detail. Offer side-by-side comparison for complex choices.

**Source:** MS-Cog · COGA 4.4.8

### D3. Say whether to pick one or many.

**Why:** People shouldn't have to guess whether they can pick several options or must choose one.

**Look for:** checkbox or radio groups with no instruction; checkboxes where only one answer is allowed, or the reverse; groups with no `<fieldset>` and `<legend>`.

**Bad:** Survey checkboxes with no sign whether several picks are allowed. **Good:** "Select one" for radios and "Select all that apply" for checkboxes.

**Do:** Add an instruction to every group of options. Use radios for one answer and checkboxes for several. Put the question in a `<legend>`.

**Source:** DfE G3/G4

### D4. Mark optional fields; ask only what you need.

**Why:** Not everyone knows what an asterisk means, and every extra question adds effort.

**Look for:** asterisks marking required fields; questions with no clear use; optional fields that aren't marked.

**Bad:** A form with red asterisks on required fields. **Good:** Only necessary questions, with any optional field marked "(optional)".

**Do:** Remove questions you don't need. Don't mark required fields with asterisks (GOV.UK question pages). Mark optional fields "(optional)" instead.

**Source:** DfE G4 · GOV.UK question pages

### D5. Show costs and consequences before people commit.

**Why:** Finding out about costs or downsides late wastes effort, and people may not have the energy to start again.

**Look for:** fees, delivery or tax revealed only at the last step; no running total; actions whose results or downsides aren't stated, such as cancelling a plan or closing an account.

**Bad:** A checkout that reveals delivery costs only at the final step. **Good:** All fees shown upfront, with a running total throughout.

**Do:** Show all costs before people start. Keep a running total visible. Say what an action will do, including any downsides, before people confirm.

**Source:** COGA 4.5.3/4.8.3 · DfE G4

### D6. Make risky actions reversible, or confirm them clearly.

**Why:** People make slips on autopilot. Undo lets them recover, and a clear confirmation stops costly mistakes.

**Look for:** destructive actions with no confirm or undo; delete placed next to save or other common actions; confirmations that don't say what will be lost; confirmations that make people type a word.

**Bad:** One-click account deletion with no confirmation. **Good:** Deleted items go to a bin with Undo; permanent actions get a plain confirmation that names what will be lost.

**Do:** Prefer undo or soft delete to a warning. For actions that can't be undone, use a plain confirmation that says what will happen. Keep destructive controls away from common ones and style them differently. Let people check, correct or cancel legal and financial submissions (WCAG 3.3.4).

**Source:** UD 5a/5c/5d · WCAG 3.3.4/3.3.6 · ISO 21801-1 5.2.9

### D7. Accept the formats people actually type.

**Why:** Strict validation rejects valid answers and makes people guess the "right" format.

**Look for:** strict `pattern=` or `maxlength` on names, phone numbers or postcodes; rejecting spaces, hyphens or brackets; names rejected for apostrophes or length; dates that must match one exact format.

**Bad:** A phone field that rejects spaces, brackets or international formats. **Good:** A field that accepts any reasonable format and tidies it behind the scenes.

**Do:** Accept spaces, hyphens and common variations, then normalise them. Allow spaces in card numbers. Don't reject names with hyphens, apostrophes or unusual lengths.

**Source:** DfE G4 · COGA 4.5.8

### D8. Let people check answers before submitting.

**Why:** A review step lets people catch mistakes without relying on memory, and it reduces worry.

**Look for:** long or important forms that submit with no review; review pages with no way to change answers; payments processed at once.

**Bad:** A payment form that processes at once, with no review. **Good:** A "Check your answers" page with a "Change" link by each answer.

**Do:** Add a check answers page before final submission. Let people change any answer and return to the summary. Show every answer in full.

**Source:** DfE G4 · GOV.UK check answers · WCAG 3.3.4

### D9. Don't trick people.

**Why:** Deceptive design exploits the shortcuts people take when tired or rushed. People with cognitive disabilities are especially at risk.

**Look for:** `checked` by default on a consent or marketing checkbox; confirmshaming, such as "No thanks, I prefer paying full price"; false urgency or fake scarcity; ads disguised as content or buttons; algorithmic feeds with no explanation or way to change them.

**Bad:** A pre-ticked "Send me offers" box, and a decline link that says "No, I prefer paying full price". **Good:** An unticked opt-in, with neutral wording on both choices.

**Do:** Leave consent and marketing boxes unticked. Word yes and no options neutrally. Show urgency only when it's real. Label ads clearly, and explain why a feed shows what it does, with a way to change it.

**Source:** WCAG3 2.9.3/2.10.2 · COGA 4.5.11 · COGA-Safety

### D10. Give people time and support to decide.

**Why:** Some people need time, or a trusted person, to make a decision. Pressure leads to choices they regret.

**Look for:** decisions that must be made in one sitting; no way to save, print or share the options; "offer ends soon" pressure; no way for a supporter to help.

**Bad:** A contract that must be accepted now, with no way to save or share it. **Good:** "Save and decide later" and "Share with someone you trust".

**Do:** Let people save a decision and come back to it. Let them share the details with a trusted person, or let that person help. Remove pressure to decide now.

**Source:** COGA-SDM · WCAG3 2.11.1

### D11. Build trust: say what's safe, what's at stake and why you're asking.

**Why:** Worry about privacy, money or safety takes attention away from the task. People who feel threatened or unsure who they're dealing with may give up or rush.

**Look for:** sensitive questions, such as date of birth, income or health, with no reason given; no privacy or security reassurance where people enter payment or personal details; alarming or threatening wording ("Your account will be suspended!"); no clear sign of who runs the service.

**Bad:** "Your account will be suspended! Enter your date of birth now." **Good:** A reason by the question, "We need your date of birth to confirm it's you. We won't use it for anything else", on a page that clearly names the service and how to contact it.

**Do:** Say why you're asking for sensitive data and how you'll use it. Put privacy and security reassurance at the point of worry, such as next to the payment field. Use calm, factual wording, with no threats or alarm. Make it clear who people are dealing with. This principle is about honest reassurance: for tricks and pressure see D9, and for confirming that an action worked see C10.

**Source:** COGA 4.5.11 · ISO 21801-1 5.2.12 · HO anxiety · MS-MH

---

## Communicate

### C1. Use plain language.

**Why:** Complex language is a barrier for people with reading difficulties, people reading in another language and anyone tired or stressed.

**Look for:** long sentences (GOV.UK: split sentences over 25 words); unexplained jargon, legal or technical terms; abstract, passive phrasing; abbreviations that aren't spelled out.

**Bad:** Terms that need a dictionary to understand. **Good:** A plain summary in short sentences and common words.

**Do:** Use common words and short sentences. Split sentences over 25 words (GOV.UK style). Aim for a reading age of 9 at most (UK government practice: HO readability). Define jargon you can't avoid, and spell out abbreviations.

**Source:** DfE G3 · COGA 4.4.1–4.4.5 · WCAG 3.1.3–3.1.5 · GOV.UK style · HO readability · EN 301 549 4.2.10 · ISO 21801-1 6.2

### C2. Say it literally: no idioms or metaphors.

**Why:** Idioms confuse people who take words at face value, including some autistic people and people learning the language.

**Look for:** idioms such as "get the ball rolling" or "touch base"; metaphors and sarcasm; culture-specific phrases; jokes in instructions or errors.

**Bad:** "Get the ball rolling" or "Touch base with us". **Good:** "Start your application" or "Contact us".

**Do:** Use direct, concrete words. Replace idioms and metaphors. If you must use a figure of speech, explain it.

**Source:** COGA 4.4.4 · HO autism · CPACC

### C3. Break text up: headings, short paragraphs, one instruction per step. Keep key info on the page, not in PDFs.

**Why:** Long, unbroken text is hard to read and easy to get lost in. Information in PDFs is harder to find, read and adapt.

**Look for:** long paragraphs with no headings; several instructions in one sentence or step; terms and conditions as one block; key information only in PDFs or downloads.

**Bad:** Terms and conditions as one unbroken block, or guidance only in a downloadable PDF. **Good:** Short sections under clear headings, one instruction per step, on the page.

**Do:** Break text up with descriptive headings and lists. Keep paragraphs short, with white space between them. Put each instruction in its own step. Publish key information as a web page, not only as a PDF.

**Source:** DfE G3 · COGA 4.4.9/4.4.10 · HO low vision

### C4. Summarise long or complex content.

**Why:** A summary gives people the main point without reading everything, and helps them decide whether to read on.

**Look for:** long articles, policies or reports with no summary; complex legal, medical or financial content with no plain alternative.

**Bad:** A long privacy policy with no overview. **Good:** A short "What this means for you" summary at the top, with the full text below.

**Do:** Start long content with a short summary of the key points. Offer a plain-language version of complex content. Keep the summary and the full text consistent.

**Source:** COGA 4.4.8/4.8.2

### C5. Make text easy to read.

**Why:** Hard-to-read text adds effort to everything. Capitals are slower to read because they're less familiar, and spacing helps more than special fonts.

**Look for:** `px` font sizes; `text-transform: uppercase` or `text-align: justify` on body text; long runs of italics or capitals; underlined text that isn't a link; decorative fonts for body text; tight `line-height`; text that breaks when users increase spacing; very long lines.

**Bad:** IMPORTANT NOTICE: READ THIS CAREFULLY, justified, in a decorative font. **Good:** "Important" in bold, in a call-out box, in a clear left-aligned font.

**Do:** Use a clear, familiar font, sized in `rem` or `em`, not `px` (DfE G3). Left-align body text and use bold for emphasis, not capitals, italics or underlines. Set line height to at least 1.5 (WCAG 1.4.8) and make sure text still works when users change spacing (WCAG 1.4.12). Keep lines to about 50–75 characters; this is a comfort convention, not a research finding.

**Source:** DfE G3 · HO dyslexia · WCAG 1.4.8/1.4.12 · Research: Larson; Annals of Dyslexia 2026

### C6. Support text with images, diagrams and easy-to-follow video.

**Why:** Visuals can explain what words alone can't, and some people rely on them. Fast, dense video shuts out people who need more time.

**Look for:** processes explained only in text; decorative images that add nothing; long videos with no chapters, speed control or transcript; video too fast to follow.

**Bad:** Text-only assembly instructions, or a rapid-fire tutorial video. **Good:** Step-by-step diagrams with short text, and short, well-paced video chapters with transcripts.

**Do:** Use diagrams and screenshots to explain processes, with text alongside. Break video into short chapters. Offer speed control, captions and transcripts. Give meaningful images alt text.

**Source:** DfE G3 · COGA 4.3.5 · UD 4a

### C7. Use the formats and units people expect.

**Why:** Unfamiliar formats force mental translation, and some people can't convert at all.

**Look for:** ambiguous dates such as 03/04/2024; unfamiliar units; event times with no time zone; numbers presented in a harder form than needed.

**Bad:** "03/04/2024", which could be March or April. **Good:** "3 April 2024".

**Do:** Write dates with the month as a word, or in the local format. Default to the units people use where they live, and offer conversion. Add time zones where relevant. Explain numbers in plain terms.

**Source:** DfE G3 · COGA 4.4.6/4.4.13/4.5.12 · ISO 21801-1 6.3

### C8. Use colour consistently to support meaning.

**Why:** When each colour keeps one meaning, people learn it once and spot errors, warnings and status quickly. If the meaning shifts, or isn't written down, they have to stop and work it out or hold a colour key in their head.

**Look for:** the same colour meaning different things on different screens; a warning colour, such as red, used for decoration or promotions; one status shown in different colours in different places; colour codes whose meaning has to be remembered, with no label or with the legend shown somewhere else.

**Bad:** Red for errors on one page and for a "Sale" badge on the next. **Good:** Red kept for errors and urgent warnings, used the same way on every screen.

**Do:** Give each colour one meaning and use it the same way everywhere. Keep warning colours for warnings. Put the meaning next to the colour (a word or icon) so nobody has to memorise a key. Whether people can tell the colours apart at all is a sensory check, covered by the Out of scope line (WCAG 1.4.1).

**Source:** DfE G3 · COGA 4.7.5

### C9. Errors say what's wrong and how to fix it, kindly, next to the problem and in a summary.

**Why:** An error that only reports failure gives people a new problem on top of their task. Vague or blaming errors make people feel stupid, and some give up.

**Look for:** generic error strings ("Invalid", "Error", "Something went wrong"); unexplained error codes; errors only in a toast; no error summary, or one with no links; validation on `input` or `keyup` events (while typing); errors that clear the field; blaming tone.

**Bad:** "Invalid input", or "Error 403" with no explanation. **Good:** "Enter an email address in the correct format, like name@example.com", by the field and in a linked summary at the top.

**Do:** Say what went wrong and how to fix it, in plain, encouraging words; keep what people entered and let them try again without penalty (MS-Cog). Show an error summary at the top that links to each field, plus a message by each field. Validate when people submit (GOV.UK validation), and never while they type. Some research supports checks when people leave a field (Wroblewski 2009, Baymard), but GOV.UK advises against them, so add them only if your own testing supports it.

**Source:** DfE G4 · GOV.UK error summary · GOV.UK validation · WCAG 3.3.1/3.3.3 · MS-Cog · EN 301 549 4.2.10 · ISO 21801-1 7.5 · Research: Wroblewski 2009; Baymard

### C10. Confirm every action and say what happens next.

**Why:** Without feedback, people don't know whether something worked, so they repeat it or worry. Saying what happens next reduces anxiety.

**Look for:** actions with no visible result; silent failures; spinners with no message; confirmations with no next step or timeframe; no reference number.

**Bad:** You press Send and nothing visibly changes. **Good:** "Application sent. We'll email you a decision. Your reference number is below."

**Do:** Confirm every action visibly. Say what happens next and when. Give a reference people can quote. When something fails, say so honestly and give a next step.

**Source:** COGA 4.5.10 · HO anxiety · MS-Cog · WCAG3 2.11.2 · ISO 21801-1 5.3

### C11. Put help where people get stuck, in a consistent place.

**Why:** People who are struggling shouldn't have to leave the task to find help.

**Look for:** complex fields with no help nearby; help or contact links that move between pages; search hidden in a menu; errors with no link to help; help that loses the user's progress.

**Bad:** Form errors with no guidance, and help only on a separate support site. **Good:** Short help next to complex fields, and a help link in the same place on every page.

**Do:** Add help next to complex fields, for example in an expandable details section. Put help and contact options in the same place on every page (WCAG 3.2.6), and make search easy to spot (DfE G2). Link to relevant help from error messages. Open help without losing the user's progress.

**Source:** DfE G2/G7 · WCAG 3.2.6/3.3.5 · COGA 4.8.4/4.8.5 · ISO 21801-1 7.5

### C12. Offer more than one way to reach a human.

**Why:** Some people find phone calls stressful; others struggle to write. A single channel shuts people out.

**Look for:** phone-only or chatbot-only support; no route to a person; hidden contact details; account problems that need a phone call.

**Bad:** Phone-only customer support. **Good:** Chat, email, phone and callback, with the user choosing.

**Do:** Offer several channels, such as chat, email, phone and callback. Make reaching a person easy from any automated channel. Don't require a phone call to fix account problems.

**Source:** DfE G7 · COGA 4.8.1 · HO deaf · HO anxiety

### C13. Tell people what they'll need before they start.

**Why:** Knowing what's needed upfront lets people gather it and prepare, instead of finding out mid-task.

**Look for:** long tasks with no "Before you start" information; documents or information asked for page by page; no idea of how long it takes.

**Bad:** A visa application that reveals the documents you need page by page. **Good:** A start page listing the documents needed, information to have ready and how long it takes.

**Do:** Add a "Before you start" section: what people need, what it costs and roughly how long it takes. Show it before the first question. Say whether people can save and come back.

**Source:** DfE G7 · COGA 4.6.4 · GOV.UK start page

### C14. Help people reading in a second language.

**Why:** Many people read in a language that isn't their first. Changing terms and text that translation tools can't reach make them work harder, or shut them out.

**Look for:** the same thing called by different names; text in images; a missing or wrong `lang` attribute; layouts that break when text gets longer, as it can after translation; key content only in one language when many users read another. An idiom on its own belongs to C2, so record it there; C14 is for second-language support, such as consistent terms, translation-friendly pages and `lang`.

**Bad:** Help text that calls the same thing a "booking", a "reservation" and an "order", with the steps shown in a screenshot that browser translation can't read. **Good:** One name for each thing, and the steps as real text.

**Do:** Give each thing one name and use it every time. Make the page work with browser translation: use real text, not text in images; set `lang`; let layouts cope with longer strings. Where you can, offer key content in the main languages of your users.

**Source:** WCAG 3.1.1/3.1.2 · EN 301 549 4.2.10 · DfE G3 · ISO 21801-1 6.2.4/6.2.5

---

## Out of scope

These are sensory or motor checks. A WCAG checker covers them better.

- Handedness: UD 2b
- Keyboard access and visible focus: WCAG 2.1.1, 2.4.7
- Screen-reader announcements and accessible names: WCAG 4.1.2, 4.1.3
- Flashing: WCAG 2.3.1
- Captions for deaf users: WCAG 1.2.2 (the processing side of video is in C6)
- Colour vision: WCAG 1.4.1 (consistent colour meaning and colour keys people must memorise are in C8)
- Contrast: WCAG 1.4.3
- Target size and zoom: WCAG 2.5.8, 1.4.10
