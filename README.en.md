<h1 align="center">Jalali Calendar for Odoo 18</h1>

<p align="center"><b>See Odoo's calendar view in Persian and Jalali — without touching the stored dates.</b></p>

<p align="center"><b>English</b> · <a href="README.md">فارسی</a></p>

<p align="center">
  <img alt="Status: beta, testing" src="https://img.shields.io/badge/status-beta%20%C2%B7%20testing-orange">
  <img alt="Odoo 18" src="https://img.shields.io/badge/Odoo-18-714B67?logo=odoo&logoColor=white">
  <img alt="License LGPL-3" src="https://img.shields.io/badge/license-LGPL--3-blue">
  <img alt="By Toraj Mohseni" src="https://img.shields.io/badge/by-Toraj%20Mohseni-blue">
</p>

> 📷 There is no screenshot from a real installation yet; one will be added after the real install test on Odoo and PostgreSQL (scheduled for 2027-01-16). Until then, this page shows no made-up images.

Iranian teams work with Jalali dates, but Odoo's calendar shows Gregorian ones, so you convert in your head every time. This module adds one simple toggle to each user's preferences: turn it on and the calendar view — day numbers, weekday names and month titles — becomes Persian and Jalali, for example "۲۹ آذر ۱۴۰۵" (29 Azar 1405). Dates stay Gregorian in the database, so no data is corrupted and the rest of the system keeps working untouched.

Built by [Toraj Mohseni](https://torajmohseni.ir) — an open-source module for Odoo 18, under the LGPL-3 license.

## Table of Contents

- [Features](#features)
- [Quick Start](#quick-start)
- [How to Use](#how-to-use)
- [Gallery](#gallery)
- [Technology and Architecture](#technology-and-architecture)
- [Status and Roadmap](#status-and-roadmap)
- [FAQ](#faq)
- [Contributing and License](#contributing-and-license)

## Features

- **Per-user "Use Jalali Calendar" toggle** — in the Preferences section of your profile; each person chooses Jalali or Gregorian for themselves, with no effect on other users.
- **Fully Persian calendar view** — day numbers, weekday names and month titles are shown in Persian and Jalali, for example "۲۹ آذر ۱۴۰۵" (29 Azar 1405).
- **Your data is untouched** — dates stay stored as Gregorian in the database; only the display changes, so reports and other modules keep working.
- **No external library** — date conversion happens inside the module itself, written in Odoo 18 style, with no dependency on moment.

## Quick Start

Copy the `jalali_calendar_switch` folder into your Odoo addons path, restart the server, then in Developer Mode click **Update Apps List** and install the module from the Apps list.

You can also install it from the command line:

```bash
odoo-bin -d <db> -i jalali_calendar_switch --stop-after-init
```

Replace `<db>` with your own database name.

## How to Use

1. **Open your profile** — from the user menu, go to **My Profile** and then the **Preferences** section.

2. **Turn the toggle on** — enable **Use Jalali Calendar** and save.

3. **Refresh the page** — after refreshing, the calendar view shows Jalali dates in Persian. Turn the toggle off any time to go back to Gregorian.

## Gallery

We don't have a screenshot from a real installation yet. The date-conversion tests pass, but the real install test on Odoo and PostgreSQL is scheduled for 2027-01-16; real screenshots from that installation will be added here then.

## Technology and Architecture

A standard Odoo 18 module (`jalali_calendar_switch`) with no external library and no moment; Jalali conversion happens only in the calendar view's display layer, while the stored value in the database stays Gregorian.

```mermaid
flowchart LR
    A[(Gregorian date in database)] --> B{Use Jalali Calendar toggle}
    B -- on --> C[Jalali, Persian calendar view]
    B -- off --> D[Gregorian calendar view]
```

## Status and Roadmap

- **Status:** Beta, currently testing. The date-conversion tests pass.
- **Next:** A real install test on Odoo and PostgreSQL on 2027-01-16, with real screenshots added afterwards.
- **Current limitations:**
  - Only the calendar view becomes Jalali; date fields in forms are not converted.
  - Odoo 18 only.

## FAQ

**Do my stored dates become Jalali?**
No. Dates stay Gregorian in the database; only the calendar view's display changes.

**Does it apply to all users?**
No, the toggle is per user. Each person turns it on or off in their own Preferences.

**Do date fields inside forms become Persian too?**
Not yet; in the current version only the calendar view is converted.

**Does it work on other Odoo versions?**
No, this module is built for Odoo 18.

**Do I need to install any extra library?**
No, it has no external dependencies.

## Contributing and License

If you find a bug or have a suggestion, open an Issue in this repository or send a Pull Request. The module is licensed under **LGPL-3**; use and modify it freely under the terms of that license.

Built by [Toraj Mohseni](https://torajmohseni.ir) — if you want a similar module for Odoo or a system for your company, message me through my personal site: [torajmohseni.ir](https://torajmohseni.ir)
