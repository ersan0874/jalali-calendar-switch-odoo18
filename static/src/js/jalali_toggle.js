/**
 * Inject the user's Jalali preference into session and provide a toggle action.
 */
odoo.define('jalali_calendar_switch.jalali_toggle', function (require) {
    "use strict";

    const { registry } = require('@web/core/registry');
    const { session } = require('@web/session');
    const core = require('@web/core/core');
    const { rpc } = require('@web/core/network/rpc_service');

    function isEnabled() {
        return !!(session.user_context && session.user_context.use_jalali_calendar);
    }

    // اکشن ساده برای تغییر وضعیت جلالی
    registry.category('actions').add('jalali_calendar_switch.toggle', {
        name: "Toggle Jalali Calendar",
        description: "Switch between Gregorian and Jalali",
        async run(env) {
            try {
                await rpc({
                    model: 'res.users',
                    method: 'action_toggle_jalali_calendar',
                    args: [[]],
                });
            } catch (error) {
                console.error('Error toggling Jalali calendar:', error);
                // Fallback: فقط کانتکست محلی را تغییر بده
                session.user_context.use_jalali_calendar = !isEnabled();
            } finally {
                // ساده‌ترین راه پایدار برای اعمال تغییر، reload کامل صفحه است
                window.location.reload();
            }
        }
    });
});
