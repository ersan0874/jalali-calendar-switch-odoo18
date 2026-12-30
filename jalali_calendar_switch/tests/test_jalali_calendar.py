from odoo.tests.common import TransactionCase, tagged


@tagged("post_install", "-at_install")
class TestJalaliCalendar(TransactionCase):
    def test_flag_default_off(self):
        user = self.env["res.users"].create(
            {"name": "Jalali Test", "login": "jalali_test_user"}
        )
        self.assertFalse(user.use_jalali_calendar)

    def test_session_info_flag(self):
        self.env.user.use_jalali_calendar = True
        info = self.env["ir.http"].session_info()
        self.assertTrue(info["use_jalali_calendar"])
        self.env.user.use_jalali_calendar = False
        info = self.env["ir.http"].session_info()
        self.assertFalse(info["use_jalali_calendar"])
