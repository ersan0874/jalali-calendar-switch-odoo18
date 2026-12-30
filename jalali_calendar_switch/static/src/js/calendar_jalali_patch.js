/** @odoo-module **/

import { session } from "@web/session";
import { patch } from "@web/core/utils/patch";
import { CalendarCommonRenderer } from "@web/views/calendar/calendar_common/calendar_common_renderer";
import { CalendarController } from "@web/views/calendar/calendar_controller";
import {
    dateTimeToJalaali,
    dateToJalaali,
    formatJalaaliFull,
    formatJalaaliMonthYear,
    JALALI_MONTHS,
    toFaDigits,
} from "./jalali";

const enabled = () => Boolean(session.use_jalali_calendar);

// Day numbers inside the FullCalendar grid + weekday header day numbers.
patch(CalendarCommonRenderer.prototype, {
    get options() {
        const options = super.options;
        if (!enabled()) {
            return options;
        }
        return {
            ...options,
            dayCellContent: (arg) => ({
                html: `<span class="o_jalali_day">${toFaDigits(dateToJalaali(arg.date).jd)}</span>`,
            }),
        };
    },

    headerTemplateProps(date) {
        const props = super.headerTemplateProps(date);
        if (!enabled()) {
            return props;
        }
        // Mirror the original timezone handling for month scale.
        const options = this.props.model.scale === "month" ? { zone: "UTC" } : {};
        const dt = luxon.DateTime.fromJSDate(date, options).plus({ hour: 1 });
        return { ...props, day: toFaDigits(dateTimeToJalaali(dt).jd) };
    },
});

// Month / week / day / year titles above the calendar.
patch(CalendarController.prototype, {
    get currentYear() {
        if (!enabled()) {
            return super.currentYear;
        }
        return toFaDigits(dateTimeToJalaali(this.date).jy);
    },

    get currentMonth() {
        if (!enabled()) {
            return super.currentMonth;
        }
        return formatJalaaliMonthYear(this.date);
    },

    get dayHeader() {
        if (!enabled()) {
            return super.dayHeader;
        }
        return formatJalaaliFull(this.date);
    },

    get weekHeader() {
        if (!enabled()) {
            return super.weekHeader;
        }
        const { rangeStart, rangeEnd } = this.model;
        const start = dateTimeToJalaali(rangeStart);
        const end = dateTimeToJalaali(rangeEnd);
        if (start.jy !== end.jy) {
            return `${JALALI_MONTHS[start.jm - 1]} ${toFaDigits(start.jy)} - ${JALALI_MONTHS[end.jm - 1]} ${toFaDigits(end.jy)}`;
        }
        if (start.jm !== end.jm) {
            return `${JALALI_MONTHS[start.jm - 1]} - ${JALALI_MONTHS[end.jm - 1]} ${toFaDigits(start.jy)}`;
        }
        return formatJalaaliMonthYear(rangeStart);
    },

    get today() {
        if (!enabled()) {
            return super.today;
        }
        return toFaDigits(dateTimeToJalaali(luxon.DateTime.now()).jd);
    },
});
