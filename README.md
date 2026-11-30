# CUWEditor

**A table editor for Toyota's own calibration files.**

[Live site](https://cs92604.github.io/CUWEditor/) · [Try the demo](https://cs92604.github.io/CUWEditor/sandbox.html) · [Buy](https://cs92604.github.io/CUWEditor/buy.html)

CUWEditor is a Windows desktop app that opens a real Toyota/Lexus `.cuw` calibration
file - the same container TIS provides for a car and the Calibration Update Wizard
flashes back - and lets you see and edit the fuel, ignition, VVT, rev limit, and DTC
tables inside it in plain numbers, instead of raw hex.

This repository is the project's **public marketing/demo site**, not the app itself.
It's a static site (plain HTML/CSS/JS, no build step) deployed with GitHub Pages.

## What's in the app

- A real table editor: value grids, heatmaps, 2D/3D graphs, undo/redo
- A hex view with a live inspector, find, and marks - the ground truth under every table
- An auto table finder and library matcher that scores detected tables against known ones
- 12 built-in presets / off-the-shelf tune bundles, split into **STABLE** and **EXPERIMENTAL** tiers
- A DTC editor (off-road/track use only, behind a separate unlock)
- A changes/diff view, by table or as raw bytes
- Export with the image checksum automatically rebalanced

See [How to use it](https://cs92604.github.io/CUWEditor/how-to.html) for the full
TIS → CUWEditor → Calibration Update Wizard workflow, and the
[sandbox](https://cs92604.github.io/CUWEditor/sandbox.html) for a hands-on look
(plus real, redacted screenshots from the actual app).

## Current scope

Deeply confirmed on one platform so far: the **Lexus IS300** (2JZ-GE, NEC/Renesas V850
CPU, Gen 1 Denso ECU). The immediate goal is full support across every other 2JZ
chassis (Supra, Aristo, Chaser, Cresta, Mark II, Soarer, ...), then other Toyota
engine families on the same ECU lineage. See
[Roadmap](https://cs92604.github.io/CUWEditor/roadmap.html).

## Repo layout

```
index.html      Home
how-to.html      What you need + step-by-step workflow
sandbox.html     Interactive mock of the editor UI + real redacted screenshots
roadmap.html     Scope and what's next
buy.html         Pricing and how to buy
support.html     .cuw submission program / contact
terms.html       Terms of use
css/, js/        Shared theme and background effect
assets/          Icons and screenshots
```

## Contributing

The most useful contribution isn't code - it's data. Submitting a real `.cuw` from a
Gen 1 Denso ECU Toyota/Lexus this app doesn't fully support yet is what closes the
scope gap above, and it's rewarded with a purchase discount. See
[Support](https://cs92604.github.io/CUWEditor/support.html).

## Disclaimer

Independent reverse-engineering project. Not affiliated with, endorsed by, or
connected to Toyota Motor Corporation, Lexus, Denso, or any of their subsidiaries or
trademark holders. For off-road / closed-course use only - see
[Terms](https://cs92604.github.io/CUWEditor/terms.html).
