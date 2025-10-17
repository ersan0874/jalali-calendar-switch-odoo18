odoo.define('jalali_calendar_switch.calendar_patch', function (require) {
    "use strict";
    try {
        const { session } = require('@web/session');
        const moment = require('web.moment');

        function isEnabled() {
            return !!(session.user_context && session.user_context.use_jalali_calendar);
        }

        const MONTHS_FA = [
            'فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور',
            'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'
        ];

        function safeDateFromISO(isoDate) {
            if (!isoDate) return null;
            try { return new Date(isoDate + (isoDate.length === 10 ? 'T00:00:00' : '')); } catch (e) { return null; }
        }

        function applyJalaliOnCalendar(fcRoot) {
            if (!fcRoot || (fcRoot.dataset && fcRoot.dataset.jalaliPatched === '1')) return;
            if (fcRoot.dataset) {
                fcRoot.dataset.jalaliPatched = '1';
            }

            function updateOnce() {
                if (!isEnabled()) return;
                try {
                    fcRoot.querySelectorAll('.fc-daygrid-day[data-date]').forEach((cell) => {
                        const iso = cell.getAttribute('data-date');
                        const d = safeDateFromISO(iso);
                        if (!d) return;
                        // Use jalali-moment for accurate conversion
                        const jalaliDate = moment(d).locale('fa').format('jDD');
                        const numEl = cell.querySelector('.fc-daygrid-day-number');
                        if (numEl) numEl.textContent = jalaliDate;
                    });

                    const titleEl = fcRoot.querySelector('.fc-toolbar-title');
                    if (titleEl) {
                        const anyVisibleDay = fcRoot.querySelector('.fc-daygrid-day[data-date], .fc-timegrid-slot[data-date]');
                        if (anyVisibleDay) {
                            const iso = anyVisibleDay.getAttribute('data-date') || anyVisibleDay.dataset?.date || '';
                            const d = safeDateFromISO(iso);
                            if (d && !isNaN(d)) {
                                // Use jalali-moment for accurate conversion
                                const jalaliMoment = moment(d).locale('fa');
                                const monthName = MONTHS_FA[jalaliMoment.format('jMM') - 1];
                                const year = jalaliMoment.format('jYYYY');
                                titleEl.textContent = `${monthName} ${year}`;
                            }
                        }
                    }

                    fcRoot.querySelectorAll('.fc-col-header .fc-col-header-cell .fc-col-header-cell-cushion').forEach((el) => {
                        const iso = el.getAttribute('data-navlink');
                        if (!iso) return;
                        const d = safeDateFromISO(iso);
                        if (!d || isNaN(d)) return;
                        // Use jalali-moment for accurate conversion
                        const jalaliDate = moment(d).locale('fa').format('jYYYY/jMM/jDD');
                        el.textContent = jalaliDate;
                    });
                } catch (_e) {
                    // ignore rendering errors to avoid blank screen
                }
            }

            const observer = new MutationObserver(() => {
                if (!isEnabled()) return;
                updateOnce();
            });
            observer.observe(fcRoot, { childList: true, subtree: true });
            updateOnce();
        }

        function bootstrapObserver() {
            const rootObserver = new MutationObserver(() => {
                if (!isEnabled()) return;
                document.querySelectorAll('.o_calendar_container .fc, .o_calendar_view .fc').forEach((fc) => {
                    try { applyJalaliOnCalendar(fc); } catch (_e) {}
                });
            });
            rootObserver.observe(document.body, { childList: true, subtree: true });
            document.querySelectorAll('.o_calendar_container .fc, .o_calendar_view .fc').forEach((fc) => {
                try { applyJalaliOnCalendar(fc); } catch (_e) {}
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bootstrapObserver);
        } else {
            bootstrapObserver();
        }
    } catch (_e) {
        // اگر هر خطایی رخ دهد، صرفاً پچ تقویم غیرفعال می‌شود تا صفحه سفید نشود
        (window.console && console.warn) && console.warn('Jalali calendar patch disabled');
    }
});
