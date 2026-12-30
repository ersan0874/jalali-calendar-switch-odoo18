from odoo import models
from odoo.http import request


class IrHttp(models.AbstractModel):
    _inherit = "ir.http"

    def session_info(self):
        result = super().session_info()
        user = request.env.user
        result["use_jalali_calendar"] = bool(
            user.has_group("base.group_user") and user.use_jalali_calendar
        )
        return result
