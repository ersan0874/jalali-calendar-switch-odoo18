{
    "name": "Jalali Calendar Switch",
    "summary": "Add user toggle to switch between Gregorian and Jalali calendars",
    "version": "1.0.0",
    "category": "Tools",
    "author": "Your Company",
    "license": "LGPL-3",
    "website": "https://example.com",
    "depends": [
        "base",
        "web",
        "calendar"
    ],
    "data": [
        "views/res_users_views.xml",
    ],
    "demo": [],
    "assets": {
        "web.assets_backend": [
            "jalali_calendar_switch/static/src/js/moment.min.js",
            "jalali_calendar_switch/static/src/js/jalali-moment.min.js",
            "jalali_calendar_switch/static/src/js/jalaali_utils.js",
            "jalali_calendar_switch/static/src/js/jalali_toggle.js",
            "jalali_calendar_switch/static/src/js/jalali_date_patch.js",
            "jalali_calendar_switch/static/src/js/calendar_jalali_patch.js",
            "jalali_calendar_switch/static/src/xml/jalali_templates.xml"
        ]
    },
    "installable": True,
    "application": False,
}
