# Caboodle Skills

A marketplace of [Agent Skills](https://agentskills.io/specification) for Claude — reusable, self-contained capabilities that Claude loads on demand when a task matches. Each skill is packaged as a Claude Code plugin so it can be installed (and updated) with `/plugin`.

## Skills

### 🧠 `cognitive-design-principles`

Audit any UI for cognitive load and cognitive accessibility (W3C COGA): 48 sourced principles; top 3 findings first.

- Works on React components, HTML, wireframes, mockups, screenshots or plain design descriptions
- Leads with the 3 highest-impact findings, picked by a fixed ranking (severity, core task, reach, cost of fix), with the full list on request
- Every finding cites a principle ID (e.g. `M3`). The top 3 shows up to 2 key sources per finding; the full source list for each principle (W3C COGA, WCAG 2.2, DfE, GOV.UK, Microsoft, published research and more) is in `principles.md`
- Covers cognitive load and cognitive accessibility only; sensory and motor checks (contrast, keyboard, captions, flashing) are left to WCAG checkers
- Includes a code-pattern → principle lookup table (e.g. `onPaste` preventDefault → `M3`)

📄 [`SKILL.md`](./plugins/cognitive-design-principles/skills/cognitive-design-principles/SKILL.md) · [the 48 principles](./plugins/cognitive-design-principles/skills/cognitive-design-principles/references/principles.md)

## Install (recommended: plugin marketplace)

In Claude Code, add this repo as a marketplace once, then install the skills you want:

```
/plugin marketplace add teamcaboodle/claud-ai-skills
/plugin install cognitive-design-principles@caboodle-skills
```

To pull later improvements:

```
/plugin marketplace update caboodle-skills
```

Skills load automatically when a task matches their description — no restart needed.

## Install (manual copy)

Each skill also works as a plain folder. Copy just the inner skill directory into your skills path:

```bash
cp -r plugins/cognitive-design-principles/skills/cognitive-design-principles \
      /path/to/your-project/.claude/skills/
```

Claude discovers the skill from its `SKILL.md` frontmatter on the next session (or run `/reload-plugins` mid-session).

## Repository layout

```
.claude-plugin/
  marketplace.json                     # marketplace catalog: "caboodle-skills"
plugins/
  cognitive-design-principles/
    .claude-plugin/plugin.json
    skills/cognitive-design-principles/
      SKILL.md
      references/principles.md         # the 48 principles, with sources + examples
      evals/                           # eval cases: prompt, input files and graders
```

## Attribution

The `cognitive-design-principles` skill adapts and synthesises publicly available guidance from:

- W3C COGA: *Making Content Usable* (2021) and the COGA Research Modules on voice, online safety and supported decision-making (2026 drafts)
- WCAG 2.2, plus the WCAG 3.0 working draft
- UK Department for Education (DfE) cognitive accessibility guidelines
- GOV.UK Design System patterns and GOV.UK writing guidance; Home Office Design System and accessibility posters
- Microsoft Inclusive Design for Cognition and Mental Health guidebooks
- NIST SP 800-63B-4 (authentication)
- ETSI EN 301 549 V4.1.1 (Harmonised European Standard, clause 4.2.10 on cognition, language and learning)
- ISO 21801-1:2020, Cognitive accessibility: General guidelines (cited by clause heading)
- CPACC Body of Knowledge and the 7 Principles of Universal Design
- Published research, cited per principle

Every principle cites its sources; see the [Source key](./plugins/cognitive-design-principles/skills/cognitive-design-principles/references/principles.md#source-key) for versions and links.

These sources remain the property of their respective owners. The MIT license below covers this repository's original structuring, wording, and tooling.

## License

[MIT](./LICENSE) © 2026 Caboodle Studio
