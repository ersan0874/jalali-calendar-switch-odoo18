odoo.define('jalali_calendar_switch.jalaali_utils', function (require) {
    "use strict";

    // Use jalali-moment for accurate date conversion
    const moment = require('web.moment');

    function pad2(n) { return (n < 10 ? '0' : '') + n; }

    function toDate(value) {
        if (!value) return null;
        if (value instanceof Date) return value;
        // try parse ISO string
        const d = new Date(value);
        if (!isNaN(d)) return d;
        return null;
    }

    function persianDigitsToLatin(str) {
        if (typeof str !== 'string') return str;
        const map = {
            '۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'
        };
        return str.replace(/[۰-۹]/g, ch => map[ch] || ch);
    }

    function formatJalaliDate(value) {
        const d = toDate(value);
        if (!d) return '';
        // Use jalali-moment for accurate conversion
        return moment(d).locale('fa').format('jYYYY/jMM/jDD');
    }

    function formatJalaliDatetime(value) {
        const d = toDate(value);
        if (!d) return '';
        // Use jalali-moment for accurate conversion
        return moment(d).locale('fa').format('jYYYY/jMM/jDD HH:mm');
    }

    function parseJalaliDate(str) {
        if (!str) return null;
        str = persianDigitsToLatin(str).trim();
        // accept YYYY/MM/DD or YYYY-MM-DD
        const m = str.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);
        if (!m) return null;
        
        // Use jalali-moment for accurate conversion
        const jalaliStr = `${m[1]}/${m[2]}/${m[3]}`;
        const momentDate = moment.from(jalaliStr, 'fa', 'jYYYY/jMM/jDD');
        return momentDate.toDate();
    }

    function parseJalaliDatetime(str) {
        if (!str) return null;
        str = persianDigitsToLatin(str).trim();
        const m = str.match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})\s+(\d{1,2}):(\d{1,2})(?::(\d{1,2}))?$/);
        if (!m) {
            // fallback to date only
            return parseJalaliDate(str);
        }
        
        // Use jalali-moment for accurate conversion
        const jalaliStr = `${m[1]}/${m[2]}/${m[3]} ${m[4]}:${m[5]}${m[6] ? ':' + m[6] : ''}`;
        const momentDate = moment.from(jalaliStr, 'fa', 'jYYYY/jMM/jDD HH:mm:ss');
        return momentDate.toDate();
    }

    return {
        formatJalaliDate,
        formatJalaliDatetime,
        parseJalaliDate,
        parseJalaliDatetime,
        persianDigitsToLatin,
    };
});
