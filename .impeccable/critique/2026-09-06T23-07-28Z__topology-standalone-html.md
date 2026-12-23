---
target_identity: "file:/tmp/claude-3000/-mnt-applications-docker-stacks-truenas-dashboard/de72d1a2-84aa-4b24-86b6-99b016d8c4d4/scratchpad/topology-standalone.html"
timestamp: 2026-09-06T23-07-28Z
slug: topology-standalone-html
---
Method: dual-agent (A: design-review subagent · B: detector/browser subagent)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Pulses+color communicate load well; no legend explains what pulse speed/color/direction mean beyond one topbar sentence |
| 2 | Match System / Real World | 3 | Real hardware/pool names throughout; "wires" metaphor implies physical cabling that doesn't match how CPU/RAM telemetry actually flows |
| 3 | User Control and Freedom | 2 | No filter/collapse of the 27 leaves, no drill-in; pan/zoom present but only one "reset to 100%" |
| 4 | Consistency and Standards | 2 | Token reuse matches the live dashboard's DESIGN.md system, but `.panel`/`.topology-zoom` use a resting `box-shadow` that DESIGN.md explicitly bans (Flat-By-Design Rule) |
| 5 | Error Prevention | 3 | Nothing destructive to prevent; drag-vs-click disambiguation (`moved` flag) is a thoughtful touch |
| 6 | Recognition Rather Than Recall | 1 | 16 core leaves force the eye to hold values in memory to compare — no sort, no "worst first" |
| 7 | Flexibility and Efficiency | 1 | No keyboard shortcuts, no expert path to the hottest node, mouse/touch only for pan/zoom |
| 8 | Aesthetic and Minimalist Design | 2 | In tension with the product's own principle ("one glance beats deep drill-down") — 27 wired leaves is drill-down detail on the overview page |
| 9 | Error Recovery | 2 | No visible state for stale/disconnected data at all |
| 10 | Help and Documentation | 1 | One line of subtitle text is the entire onboarding; no legend, no tooltip index |
| **Total** | | **20/40** | **Acceptable — significant improvements needed** |

## Design Specificity Verdict

Authored specifically for this server (real pool names, honest single-package temp instead of fabricated per-core numbers, correct disk-to-disk-via-RAM routing) but the diagram *form* — hub-and-spoke with bezier wires and traveling dots — is the single most common "network topology" visual metaphor and doesn't itself signal "home NAS."

Deterministic scan ran in degraded regex-fallback mode; of 5 advisory findings, 4 were false positives against DESIGN.md's own documented ranges (Body 12-13px, Label 10-11px, small radius 8-10px). One independently-verified real issue: `.panel`/`.topology-zoom` use a resting box-shadow, violating DESIGN.md's Flat-By-Design Rule. Browser evidence unavailable (no browser automation configured this session); contrast already independently checked and fixed earlier this session.

## Priority Issues

**[P0] 27 individually-wired leaves on what's meant to be the "glance" overview.** Contradicts the product's own stated principle. Fix: default to collapsed hub-only view, expand to leaves on click/focus. → `/impeccable distill`

**[P0] No legend for the encoding scheme.** Four different encodings (load-color, pulse-speed, direction, disk-identity-color) explained only by one topbar sentence. Fix: persistent compact legend. → `/impeccable clarify`

**[P1] Resting box-shadow violates the project's own Flat-By-Design Rule.** Fix: drop `box-shadow: var(--shadow)`, rely on border + tonal step. → `/impeccable polish`

**[P1] Mouse/touch-only pan and zoom, no keyboard path.** Fails power users and keyboard/screen-reader users alike. Fix: arrow-key pan, +/- zoom, real focus stops on hubs/leaves. → `/impeccable audit`

**[P2] No hub-level warning badge when a child leaf is warned.** Fix: badge/dot on hub ring when any child is warned. → `/impeccable clarify`

**[P3] Hub icons render at ~1.15px effective stroke vs the documented 2px icon spec.** → `/impeccable typeset`

## Persona Red Flags

**Alex (Power User):** No sort-by-load, no "jump to worst offender," no keyboard shortcuts; Ctrl/Cmd+wheel zoom has no visible affordance.

**Sam (Accessibility-Dependent):** Whole diagram is one `<svg>`; hubs/leaves have hover-only `<title>` text, no per-node `aria-label`; Tab reaches the canvas but not individual nodes; warning state leans on color alone.

## Minor Observations

- Explanatory note is in Russian while the rest of the UI is English (dev-only, flag before shipping).
- Internet/Globe hub has an empty subtitle string.
- 14px base body font-size sits between DESIGN.md's Body/Title bands.

## Questions to Consider

1. If "one glance beats deep drill-down" is the product principle, why is this widget's densest design the first thing users see?
2. Would a 5-tile health-status row with a topology detail-page link communicate faster than the wire/pulse metaphor?
3. Does the canvas still read calmly with 3 disks warned at once, or does it become a wall of orange?
