# Jalali Calendar Switch for Odoo 18

Per-user switch that shows the Odoo **Calendar view** in Jalali (Persian)
dates: day numbers, weekday headers and month/year titles. Stored dates stay
Gregorian — only the display changes. Date fields in forms are not converted.

## Install

1. Copy the `jalali_calendar_switch` folder from this repository into your
   Odoo addons path (the folder name must stay exactly
   `jalali_calendar_switch`).
2. Restart Odoo and update the apps list
   (Apps → Update Apps List, developer mode on).
3. Install **Jalali Calendar Switch**.

Or from the command line:

```bash
odoo-bin -d <your-db> -i jalali_calendar_switch --stop-after-init
```

## Usage

1. Open **My Profile → Preferences**.
2. Turn on **Use Jalali Calendar** and save.
3. Reload the page. Open any Calendar view (e.g. Calendar app): day numbers
   and titles are now Jalali, e.g. «۲۹ آذر ۱۴۰۵».

Each user controls their own switch; other users keep Gregorian dates.

## Screenshots

<!-- TODO: add screenshots of the toggle and the Jalali calendar view -->

## How it works

- `use_jalali_calendar` boolean on `res.users`, editable in Preferences.
- The flag reaches the browser through `ir.http.session_info()`.
- The calendar renderer and controller are patched with Odoo 18
  `@odoo-module` JS (no moment); conversion uses a small built-in
  Gregorian↔Jalali algorithm.

## License

LGPL-3. Made by [Toraj Mohseni](https://torajmohseni.ir).
