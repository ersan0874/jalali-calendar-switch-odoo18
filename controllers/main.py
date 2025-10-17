try:
    # Odoo 18
    from odoo.addons.web.controllers.main import Home as WebHome
except ImportError:
    try:
        # Odoo 16-17
        from odoo.addons.web.controllers.home import Home as WebHome
    except ImportError:
        # Fallback
        from odoo.addons.web.controllers.main import Home as WebHome
from odoo import http
from odoo.http import request


class Home(WebHome):
    @http.route('/web/session/get_session_info', type='json', auth='user')
    def get_session_info(self):
        res = super().get_session_info()
        user = request.env.user
        use_jalali = bool(user.use_jalali_calendar) if user and not user._is_public() else False
        # ensure the flag is exposed predictably
        res.setdefault('user_context', {})['use_jalali_calendar'] = use_jalali
        res['use_jalali_calendar'] = use_jalali
        return res
