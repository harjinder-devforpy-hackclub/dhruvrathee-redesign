# DESIGN.md — Dhruv Rathee Official Redesign

## Direction
**Editorial Broadsheet & Investigative Dossier** because Dhruv Rathee's real moat is sourced journalism (124+ numbered explainers, 125 public PDF source dossiers, 14 timestamped public corrections, 1,370 knowledge quiz questions) — not generic dark-mode SaaS hype.

## Signature Element
**The Investigative Issue Desk & Public Corrections Ledger**: every video is treated as a numbered investigative edition (`ISSUE #808`) paired with its downloadable source dossier, timestamped corrections, and playable video quiz, set on warm daylight newsprint with hairline editorial rules and vermilion issue markers.

## Tokens
- **Paper (`--bg`)**: `#F7F5F0` (Warm archival newsprint)
- **Elevated Surface (`--surface`)**: `#FFFFFF` (Crisp sheet white)
- **Muted Band (`--surface-alt`)**: `#EFECE4` (Tinted paper band)
- **Primary Ink (`--ink`)**: `#121316` (Charcoal broadsheet ink, >15:1 contrast on `#F7F5F0`)
- **Secondary Ink (`--ink-muted`)**: `#52504B` (>6.8:1 contrast on `#F7F5F0`)
- **Hairline Rule (`--rule`)**: `#DDD8CE`
- **Editorial Accent (`--vermilion`)**: `#C8281E` (Used strictly for issue numbers, live indicators, primary CTA, and active tabs)
- **Verification Green (`--verified`)**: `#156A43` (For sourced badges, quiz correct states, and form confirmations)
- **Typography**:
  - Display / Headlines: `'Newsreader'`, Georgia, serif (tight tracking `-0.025em`, crisp editorial authority)
  - UI & Body: `'Plus Jakarta Sans'`, system-ui, sans-serif (16px base, `line-height: 1.6`)
  - Issue numbers, timestamps, stats: `'JetBrains Mono'`, ui-monospace, monospace (`tabular-nums`)
- **Radius**: Crisp editorial `2px`–`6px` (never puffy SaaS `24px` pill cards)
- **Anti-slop guarantees**: Zero glowing radial blobs, zero purple/indigo gradients, zero emoji icons, zero `01/02/03` decorative numbering, zero broken `0` stat counters, zero raw `.html` routes.
