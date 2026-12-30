{
    "name": "Jalali Calendar Switch",
    "version": "18.0.1.0.0",
    "category": "Tools",
    "summary": "Per-user switch to show the Odoo calendar view in Jalali (Persian) dates",
    "description": """
Jalali Calendar Switch for Odoo 18
==================================

Adds a per-user "Use Jalali Calendar" switch in Preferences. When a user
turns it on, the Calendar view shows Jalali day numbers, weekday headers and
month/year titles in Persian. Stored dates stay Gregorian; only the display
changes. Date fields in forms are not converted.
""",
    "author": "Toraj Mohseni",
    "website": "https://torajmohseni.ir",
    "license": "LGPL-3",
    "depends": ["web"],
    "data": [
        "views/res_users_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "jalali_calendar_switch/static/src/js/jalali.js",
            "jalali_calendar_switch/static/src/js/calendar_jalali_patch.js",
        ],
    },
    "installable": True,
    "application": False,
}
