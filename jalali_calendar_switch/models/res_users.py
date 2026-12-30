from odoo import fields, models


class ResUsers(models.Model):
    _inherit = "res.users"

    use_jalali_calendar = fields.Boolean(
        string="Use Jalali Calendar",
        default=False,
        help="When enabled, the Calendar view shows Jalali (Persian) dates. "
        "Stored dates stay Gregorian; only the display changes.",
        groups="base.group_user",
    )
