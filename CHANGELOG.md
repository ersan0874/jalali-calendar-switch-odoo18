# Changelog

## 18.0.1.0.0

- Rewritten for Odoo 18: proper module folder `jalali_calendar_switch`,
  manifest version `18.0.1.0.0`.
- Removed moment / jalali-moment (Node build broke in the browser);
  conversion is now a small built-in algorithm.
- JS rewritten as `@odoo-module` patches on the calendar renderer and
  controller (day numbers, headers, month/week/day titles).
- Jalali flag is delivered via `ir.http.session_info()` instead of the
  old controller override, so the browser actually receives it.
- Views fixed for Odoo 18 (no `attrs`); toggle added to My Profile →
  Preferences and to the Users form.
- Real tests added (the old test import pointed to a missing file).
