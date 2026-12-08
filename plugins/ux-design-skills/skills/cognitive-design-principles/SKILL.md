---
name: cognitive-design-principles
description: "Audit UIs for cognitive load and cognitive accessibility (W3C COGA): memory burden, distraction, confusing flows, decision overload, unclear errors and language. Use when the user asks to review, critique or audit any screen, form, flow, component, mockup, screenshot or design description for usability, cognitive load, COGA, inclusive design, neurodivergent users, or 'is this easy to use?'. Also use when building forms, sign-up/login, checkout, onboarding or other multi-step flows. Returns the 3 highest-impact findings first, with the full list on request."
---

# Cognitive Design Principles

Check how much thinking an interface demands: what people must remember, what pulls their attention away, and how hard it is to learn, decide and understand. The audit uses the 48 sourced principles in `references/principles.md` and leads with the few changes that would help most.

Outside this audit: sensory and motor issues (contrast, keyboard, captions, flashing, screen-reader announcements) — check with a WCAG checker.

## Workflow

1. Read `references/principles.md` in full. It holds the principles (Memory M1–M9, Focus F1–F8, Learn L1–L6, Decide D1–D11, Communicate C1–C14), the Source key, the Mindset section and the Out of scope list. Cite principles by ID and take their wording from the file, not from memory: the file is the sourced version.
2. Apply the "worst day" lens from the Mindset section throughout.
3. Work through every category, checking the interface against each principle's **Look for** line. Don't stop once you have three problems: the ranking below only picks the right three if the candidate list is complete.
4. Record each finding internally with ID, severity, where, problem and fix. Don't show this working list. Make one finding per principle per distinct problem: group repeated instances into a single finding and list every location in "where" (missing `autocomplete` on four inputs is one M2 finding). If one problem matches several principles, record it once, under the principle whose **Look for** line names it most specifically; if still tied, the earlier principle. Consistent granularity keeps the top 3 and the counts the same between runs. Before recording a finding, look for code or copy in the material that already handles it: a submit button that disables and changes to "Logging in…" is feedback, and a list at the top that links to each field is an error summary. If it's handled, it isn't a finding. If a gap you can point to in the code only affects screen-reader users, it goes on the "Outside this audit" line.
5. Rank the findings with the impact rule, then write the output.

Report only what the material shows. A static screenshot can't reveal a timeout or lost form state, so don't guess at them. Anything on the Out of scope list stays out of the findings; if you notice one, mention it on the optional "Outside this audit" line instead.

Make every fix concrete. "Improve the error messages" helps no one; "Change 'Invalid input' to 'Enter a phone number, like 07700 900000'" can be shipped today. In "where", name the element or quote the code.

## Severity (Author)

- **Critical**: Someone will fail a task, lose their work, experience distress, or be excluded, with no workaround. Example: a countdown that wipes the form; paste blocked on a password field, so password-manager users can't sign in.
- **Warning**: Someone in a stressed/distracted/impaired state will struggle. Example: a generic "Invalid" error.
- **Note**: Could be better, but unlikely to block anyone. Example: an icon-only toggle.

A workaround means people can still finish without losing anything. Starting over, or retyping something they don't know by heart (a generated password), is no workaround, so it's Critical. Retyping something in front of them (a card number) is a workaround, so it isn't Critical: rate it Warning or Note.

## Impact ranking (Author)

Sort all findings by these keys. Each key only breaks ties left by the one before it.

1. **Severity**: Critical, then Warning, then Note.
2. **Core task path**: a finding that blocks the main thing the screen exists for (paying, signing in, submitting) beats one on a side path.
3. **Reach**: one that affects everyone beats one that affects a subgroup.
4. **Cost**: if still tied, the cheaper fix wins.
5. **Principle order**: if still tied, the earlier principle wins (M, F, L, D, C, then by number).

The top 3 after sorting are the ones you show. Without a fixed order, "highest impact" is a judgement call and two runs on the same screen would pick different findings. The fixed keys make the choice repeatable. Letting the cheaper fix win a tie gets quick wins shipped first.

## Default output

A full audit is a lot to take in, which is exactly the load this skill looks for. Three ranked findings are enough to act on, and the rest is one question away. Use this template:

```
## Cognitive load check: <name>
<one-line verdict>

**1. <short problem>**: <where>
<why it matters, 1 sentence> **Fix:** <concrete change>
*<ID> <headline> · <up to 2 source tags>*

<N> more findings (x critical, y warnings, z notes). Want the full list?
Outside this audit: <issue>, <issue> — check with a WCAG checker.
```

Repeat the numbered finding block for each of the top 3, or fewer if fewer exist.

For example, one finding looks like this:

```
**1. Paste is blocked on the password field**: login form, `onPaste={e => e.preventDefault()}`
People using a password manager can't sign in, so they reset their password or give up. **Fix:** Remove the `onPaste` handler and add `autocomplete="current-password"`.
*M3 Don't block paste or make people remember · WCAG 3.3.8 · NIST 800-63B-4*
```

Rules:

- **Verdict.** One sentence naming the main risk, or saying the screen is in good shape. No score or grade.
- **Don't pad.** One or two findings on a well-built screen is the right result. Never add a weaker finding to reach three.
- **Plain language.** Follow C1 in your own writing: short sentences, common words, no jargon.
- **No scores.** Scores reward a screen for principles that don't apply, so a bare login page looks near perfect, and a number suggests a precision that a heuristic review doesn't have. Describe the findings instead.
- **No strengths section by default.** It delays the part people can act on. Strengths go in the full list.
- **Citation line.** Quote the principle's headline as it appears in `references/principles.md` but without its trailing full stop, then at most 2 of its source tags, written exactly as listed. A semicolon-joined `Research:` group counts as one tag. Use only tags that support this specific finding. Skip any tag that covers a different sub-point: WCAG 3.3.8, NIST and COGA 4.7.1–4.7.3 cover log-in only, so skip them for paste blocked on a card field; WCAG 3.2.1 and 3.2.2 cover context change, so skip them for a vague label. A tag that fits the principle but not the finding would send the reader to the wrong rule. Pick from the remaining tags in this order: (1) normative standards: WCAG x.y.z (2.2), NIST 800-63B-4; (2) COGA (including its Research Modules), DfE, GOV.UK, EN 301 549, ISO 21801-1; (3) everything else (MS, HO, CPACC, UD, WCAG3 draft, Research). Use `Author` only if the principle has nothing else. Within a tier, keep the order of the principle's Source line. Two tags keep the top 3 light to read; the full tags stay in `references/principles.md`.
- **Offer line.** N is the number of findings not shown above, and x + y + z = N. If there are 3 or fewer findings in total, there's nothing more to offer, so leave the offer line out.
- **Outside this audit.** Add this optional last line only when you actually noticed a sensory or motor issue (contrast, keyboard, captions, flashing, screen-reader announcements). Name only problems you can point to in the material, stated as fact: no "may", and nothing you couldn't check. Correct code isn't a gap, so check it the same way you check a finding. Put every such issue on this one line, separated by commas. It isn't a finding and isn't counted in N. Otherwise leave it out.
- **No findings.** Replace the verdict with one line saying no problems were found, plus the single biggest strength with its ID. Nothing else follows except the optional "Outside this audit" line.
- **Full audit requested upfront.** If the user asked for a "full audit", "everything" or similar, skip the offer and use the full list format straight away.

## Full list format

Use this when the user accepts the offer or asked for everything upfront. List every finding, including any already shown in the top 3.

```
## Cognitive load check: <name>
<one-line verdict>

### Critical
| ID | Where | Problem | Fix |
|---|---|---|---|
| <ID> | <where> | <problem> | <fix> |

### Warnings
(same table)

### Notes
(same table)

### Working well
- <strength> (<ID>)

Outside this audit: <issue>, <issue> — check with a WCAG checker.
```

Within each severity group, keep the impact ranking order. The tables show IDs only; the full source tags for each ID are in the Source line of `references/principles.md`, so don't repeat them here. Leave out empty groups. Give at most 3 "Working well" bullets. Add the "Outside this audit" line only if you noticed something.

## Build mode

When you're building a UI rather than reviewing one (forms, sign-up/login, checkout, onboarding, multi-step flows), read `references/principles.md` first, then apply the relevant principles as you write the code. Then end with:

```
**Principles applied:** <IDs only, e.g. M2, M5, D4, D7, C9>
**Open risks:**
- <risk you couldn't resolve in the build> (<ID>)
```

List up to 3 open risks, and leave the list out if there are none. Don't add an audit: the user asked for working code, and an unrequested review buries it. If they want a review, they'll ask.

## Code patterns (Author)

When the input is code, these patterns are signals, not verdicts. Each points to a principle to check, and context decides whether it's a finding: a `setTimeout` that hides a toast isn't a form time limit. The table is a starting point; most findings come from the **Look for** lines.

| Pattern | Principle |
|---|---|
| `onPaste` preventDefault | M3 |
| missing `autocomplete` on personal-data inputs | M2 / WCAG 1.3.5 |
| `placeholder` with no `<label>` / hint | M5 |
| `title=` or tooltip-only requirements | M4 |
| `<select>` with >~15 options | M2 |
| strict `pattern=` / `maxlength` on names, phones, postcodes | D7 |
| `setTimeout`/countdown on a form | F7 |
| `autoplay`, auto-advancing carousels | F4 |
| animation without a `prefers-reduced-motion` guard | F4 |
| modal on load / `beforeunload` promos | F2 |
| `checked` default on a consent/marketing checkbox | D9 |
| generic error strings ("Invalid", "Error") | C9 |
| "Submit"/"Go"/"Click here" labels | L3 |
| icon-only buttons | L4 |
| `text-transform: uppercase` / `text-align: justify` on body text | C5 |
| `px` font sizes | C5 |
| destructive action with no confirm/undo | D6 |
| form state not persisted across steps/back | M6 |

## Sources

Each principle in `references/principles.md` ends with source tags, explained in its Source key. `Author` marks the skill author's own heuristics, including the severity levels, the impact ranking and the code patterns above.
