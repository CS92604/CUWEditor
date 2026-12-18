<div align="center">
  <img src="assets/icon-64.png" width="64" height="64" alt="CUWEditor">

  # CUWEditor

  A table editor for Toyota's own calibration files.

  [**Watch the demo**](https://youtu.be/LPIzgVnDkFo) &nbsp;·&nbsp;
  [**Live site**](https://cuweditor.shop/) &nbsp;·&nbsp;
  [**Buy**](https://cuweditor.shop/buy.html)
</div>

<br>

<p align="center">
  <a href="https://youtu.be/LPIzgVnDkFo">
    <img src="assets/video-thumb.jpg" width="80%" alt="Watch the CUWEditor demo video on YouTube">
  </a>
  <br>
  <a href="https://youtu.be/LPIzgVnDkFo"><strong>▶ Watch the 72 second demo</strong></a>
  <br>
  <sub>All table values shown are dummy data.</sub>
</p>

CUWEditor opens a real Toyota/Lexus `.cuw` calibration file - the same container TIS
hands you for your car, and the one the Calibration Update Wizard flashes back - and
turns the fuel, ignition, VVT, rev limit, and DTC tables inside it into something you
can actually read and edit, instead of a hex dump.

This repo is the project's site: a static page describing the app, a sandbox you can
click around in your browser, and the buy page. The app itself is a Windows desktop
program, sold directly by email.

<br>

<p align="center">
  <img src="assets/screens/tables.jpg" width="49%" alt="Table editor">
  <img src="assets/screens/overview.jpg" width="49%" alt="Overview screen">
</p>

<sub>Real screenshots, taken with a real Lexus IS300 file loaded. The scrambled
patches are specific values that would help someone reverse-engineer the file
format - that's a property of these screenshots for software protection, not of
the app. CUWEditor itself shows everything in plain numbers.</sub>

<br>

## What it does

- A real table editor - value grids, heatmaps, 2D/3D graphs, undo/redo
- A hex view with a live inspector, find, and marks, for when you want to check the raw bytes behind a table
- An auto table finder that scores unlabeled tables against a library of known ones
- 12 built-in tunes you can apply with one click, split into **stable** (confirmed, low-risk) and **experimental** tiers
- A DTC editor for non-emissions codes (emissions codes are locked), for off-road/track use
- A diff view showing every cell you've changed, by table or as raw bytes
- Export rebalances the file's checksum automatically

<p align="center">
  <img src="assets/screens/hex.jpg" width="32%" alt="Hex view">
  <img src="assets/screens/presets.jpg" width="32%" alt="Presets">
  <img src="assets/screens/changes.jpg" width="32%" alt="Changes view">
</p>

Full workflow - what hardware you need, how TIS fits in, step by step - is on the
[How to use it](https://cuweditor.shop/how-to.html) page.

## What you need

- A **J2534 cable** - a Tactrix OpenPort 2.0 is the known-good choice
- **Toyota Techstream 18.0.0.3** and the **Calibration Update Wizard (Cuw.exe) 8.35.0.1**, both from Toyota's own TIS portal
- A **Techstream activation/license**
- A **`.cuw` file for your specific car**, obtained through TIS (not dumped off the ECU)
- **CUWEditor itself** - see [Pricing](#pricing) below

Full details, links, and the step-by-step flash workflow are on the
[How to use it](https://cuweditor.shop/how-to.html) page.

<sub>Techstream keygen/bypass sites exist and some of them work - don't use them.
Bypassing commercial software's licensing is unethical even when it works. Get a
real Techstream subscription instead.</sub>

<sub>TIS (Toyota's own portal, separate from Techstream) is sold in short-term
passes - a 2-Day subscription is around $30 - and is the only legitimate way to
get the `.cuw` matched to your vehicle/CAL ID.
[techinfo.toyota.com](https://techinfo.toyota.com/)</sub>

## Pricing

CUWEditor is a **Windows desktop app** - no account, no subscription. Activation needs internet and lasts 24 hours, then you enter your key again.
It opens, edits, and exports your own real `.cuw` files. There is no trial
download - [watch the demo video](https://youtu.be/LPIzgVnDkFo) instead.

<s>$120</s> **$50**, one time, per car (one set of CAL IDs) - a new car needs its
own purchase. There's no automated checkout yet: email
[cuweditor@gmail.com](mailto:cuweditor@gmail.com) to buy. Bulk/dealership pricing
is available over email too. See [Buy](https://cuweditor.shop/buy.html)
for details.

<sub>Discount: send a real `.cuw` from any Toyota or Lexus - 2JZ is the current focus, but any
other Toyota or Lexus counts too - **before** buying and you get a discount on your license.
Submission has to come in before the purchase - there's no retroactive discount for
buying first. See [Support](https://cuweditor.shop/support.html).</sub>

## Help it get there

The thing that moves the roadmap fastest isn't code, it's data. Send in a real `.cuw`
from a car this app doesn't support yet and you'll get a discount on a license for
your trouble. See [Support](https://cuweditor.shop/support.html) for
what counts.

## Where it stands

Supports every Toyota and Lexus ECU that has a `.cuw` file (Japanese-market cars: only those after 2005). Tested on 23 various Toyotas. Tables are fully named, one by one, for the **Lexus IS300** (2JZ-GE). Next up for named tables are the other US-market 2JZ cars (SC300, GS300, non-turbo US Supra), then other Toyota engine families. Details on [Roadmap](https://cuweditor.shop/roadmap.html).

## In this repo

| | |
|---|---|
| `index.html` | Home |
| `how-to.html` | Hardware, setup, and the full edit → export → flash workflow |
| `sandbox.html` | Click-around mock of the editor, plus real screenshots from the app |
| `roadmap.html` | What's confirmed, what's next |
| `buy.html` | Pricing |
| `support.html` | The `.cuw` submission program, and contact |
| `terms.html` | Terms of use |
| `css/`, `js/` | Shared theme and the canvas background |
| `assets/` | Icons and screenshots |

Plain HTML/CSS/JS, no build step, served with GitHub Pages.

---

<sub>Independent reverse-engineering project. Not affiliated with, endorsed by, or
connected to Toyota Motor Corporation, Lexus, Denso, or any of their subsidiaries or
trademark holders. Off-road / closed-course use only - see
<a href="https://cuweditor.shop/terms.html">Terms</a>.</sub>
