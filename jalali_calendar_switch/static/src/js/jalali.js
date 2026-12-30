/** @odoo-module **/

// Gregorian <-> Jalali conversion, standard arithmetic algorithm
// (33-year cycle breaks, as in jalaali-js, MIT). No external dependency.

const BREAKS = [
    -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097,
    2192, 2262, 2324, 2394, 2456, 3178,
];

export const JALALI_MONTHS = [
    "فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور",
    "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند",
];

function div(a, b) {
    return Math.trunc(a / b);
}
function mod(a, b) {
    return a - div(a, b) * b;
}

function jalCal(jy) {
    const bl = BREAKS.length;
    const gy = jy + 621;
    let leapJ = -14;
    let jp = BREAKS[0];
    let jump = 0;
    for (let i = 1; i < bl; i++) {
        const jm = BREAKS[i];
        jump = jm - jp;
        if (jy < jm) {
            break;
        }
        leapJ += div(jump, 33) * 8 + div(mod(jump, 33), 4);
        jp = jm;
    }
    let n = jy - jp;
    leapJ += div(n, 33) * 8 + div(mod(n, 33) + 3, 4);
    if (mod(jump, 33) === 4 && jump - n === 4) {
        leapJ += 1;
    }
    const leapG = div(gy, 4) - div((div(gy, 100) + 1) * 3, 4) - 150;
    const march = 20 + leapJ - leapG;
    if (jump - n < 6) {
        n = n - jump + div(jump + 4, 33) * 33;
    }
    let leap = mod(mod(n + 1, 33) - 1, 4);
    if (leap === -1) {
        leap = 4;
    }
    return { leap, gy, march };
}

function g2d(gy, gm, gd) {
    let d =
        div((gy + div(gm - 8, 6) + 100100) * 1461, 4) +
        div(153 * mod(gm + 9, 12) + 2, 5) +
        gd -
        34840408;
    d = d - div(div(gy + 100100 + div(gm - 8, 6), 100) * 3, 4) + 752;
    return d;
}

function d2g(jdn) {
    let j = 4 * jdn + 139361631;
    j += div(div(4 * jdn + 183187720, 146097) * 3, 4) * 4 - 3908;
    const i = div(mod(j, 1461), 4) * 5 + 308;
    const gd = div(mod(i, 153), 5) + 1;
    const gm = mod(div(i, 153), 12) + 1;
    const gy = div(j, 1461) - 100100 + div(8 - gm, 6);
    return { gy, gm, gd };
}

function j2d(jy, jm, jd) {
    const r = jalCal(jy);
    return g2d(r.gy, 3, r.march) + (jm - 1) * 31 - div(jm, 7) * (jm - 7) + jd - 1;
}

function d2j(jdn) {
    const gy = d2g(jdn).gy;
    let jy = gy - 621;
    const r = jalCal(jy);
    const jdn1f = g2d(gy, 3, r.march);
    let jd, jm;
    let k = jdn - jdn1f;
    if (k >= 0) {
        if (k <= 185) {
            jm = 1 + div(k, 31);
            jd = mod(k, 31) + 1;
            return { jy, jm, jd };
        }
        k -= 186;
    } else {
        jy -= 1;
        k += 179;
        if (r.leap === 1) {
            k += 1;
        }
    }
    jm = 7 + div(k, 30);
    jd = mod(k, 30) + 1;
    return { jy, jm, jd };
}

/** Gregorian (gy, gm 1-12, gd) -> {jy, jm, jd} */
export function toJalaali(gy, gm, gd) {
    return d2j(g2d(gy, gm, gd));
}

/** Jalali -> {gy, gm, gd} */
export function toGregorian(jy, jm, jd) {
    return d2g(j2d(jy, jm, jd));
}

/** JS Date -> {jy, jm, jd} using local calendar fields. */
export function dateToJalaali(date) {
    return toJalaali(date.getFullYear(), date.getMonth() + 1, date.getDate());
}

/** luxon DateTime -> {jy, jm, jd} */
export function dateTimeToJalaali(dt) {
    return toJalaali(dt.year, dt.month, dt.day);
}

const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
export function toFaDigits(value) {
    return String(value).replace(/[0-9]/g, (d) => FA_DIGITS[Number(d)]);
}

export function formatJalaaliDay(date) {
    return toFaDigits(dateToJalaali(date).jd);
}

export function formatJalaaliMonthYear(dt) {
    const j = dateTimeToJalaali(dt);
    return `${JALALI_MONTHS[j.jm - 1]} ${toFaDigits(j.jy)}`;
}

export function formatJalaaliFull(dt) {
    const j = dateTimeToJalaali(dt);
    return `${toFaDigits(j.jd)} ${JALALI_MONTHS[j.jm - 1]} ${toFaDigits(j.jy)}`;
}
