---
target_identity: "file:/tmp/claude-3000/-mnt-applications-docker-stacks-truenas-dashboard/de72d1a2-84aa-4b24-86b6-99b016d8c4d4/scratchpad/mission-control-preview.html"
timestamp: 2026-09-06T23-28-32Z
slug: mission-control-preview-html
---
## Impeccable Critique — System Topology / Mission Control preview

Method: dual-agent (A: design review · B: detector/browser evidence)

### Design Health Score
25/40 — Acceptable

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Restart middlewared gives no pending/success/failure feedback |
| 2 | Match System/Real World | 4 | Real ZFS vocabulary, real hardware/pool/disk names |
| 3 | User Control and Freedom | 2 | No confirm/undo on middlewared restart; no way to acknowledge chronic attention items |
| 4 | Consistency and Standards | 4 | Token discipline reads airtight by eye; detector found undocumented type-scale drift |
| 5 | Error Prevention | 1 | System-wide restart action same visual weight as theme toggle |
| 6 | Recognition Rather Than Recall | 3 | 7-hue disk palette must be memorized across pages, no legend |
| 7 | Flexibility and Efficiency | 1 | Cmd-K hint and sortable-looking headers wired to nothing |
| 8 | Aesthetic and Minimalist Design | 4 | Restrained: no shadows, one typeface, disciplined spacing |
| 9 | Error Recovery | 1 | No designed state for WS drop, stale data, empty tables |
| 10 | Help and Documentation | 2 | Some in-context tooltips; Settings fully disabled |

### Design Specificity Verdict
High specificity in domain content (real hardware, real pool topology, k10temp single-sensor reasoning). Generic at the chrome layer (Cmd-K, table headers are unwired dashboard tropes). Detector (regex-degraded, undercount) found 23+5 advisory font-size/radius values off the DESIGN.md ramp; true drift is larger since decimal sizes weren't even caught. No non-advisory findings. Browser overlay unavailable (no browser-automation tool exposed this session).

### Priority Issues
[P0] Chronic alarm with no severity tiering or acknowledgment — boot-pool (real data-loss risk) and sdc-88%-used (slow advisory) share identical warn styling forever, no acknowledge/mute path. Fix: severity tiers + acknowledge/snooze. -> /impeccable polish
[P0] Unconfirmed destructive-adjacent action — "Restart middlewared" restarts TrueNAS's own middleware on one click, no confirmation/feedback, same weight as theme toggle. Fix: confirmation + loading/result state + visual demotion. -> /impeccable harden
[P1] Fake affordances — Cmd-K search and sortable table headers have no listeners anywhere in the script. Fix: wire for real or strip the inviting visual language. -> /impeccable polish
[P1] No error/empty/disconnected states anywhere — no WS-drop banner, no empty-table states, despite PRODUCT.md requiring portability to differently-shaped servers. Fix: stale-data banner + empty states. -> /impeccable harden
[P2] No legend for the 7-hue disk-identity palette — must memorize hue-to-disk mapping across page navigation. Fix: always-visible key. -> /impeccable polish

### Persona Red Flags
Alex (power user): Cmd-K does nothing; table headers don't sort; Settings disabled with card-reorder capability unreachable.
Sam (accessibility): prefers-reduced-motion removes topology pulses with no static substitute (direction/speed data vanishes); hub/leaf SVG nodes have role=img+label but no tabindex, unreachable by keyboard/screen-reader.

### Minor Observations
Mixed Russian/English copy leaks into user-facing prototype text; DESIGN.md's documented process-avatar component is unused in the Top Processes table; "qbittorent" possible typo in container list.
