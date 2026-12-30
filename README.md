<div dir="rtl" align="right">

# تقویم جلالی برای اودو ۱۸

**کلید تقویم جلالی (Jalali Calendar Switch)** یک افزونهٔ کوچک برای اودو ۱۸ است که نمای تقویم را برای هر کاربر، جداگانه، جلالی می‌کند.

در شرکت‌های ایرانی معمولاً یک نفر با تاریخ شمسی راحت است و نفر بعدی با میلادی. این افزونه هر دو را راضی نگه می‌دارد: هر کاربر از تنظیمات خودش انتخاب می‌کند تقویم را جلالی ببیند یا میلادی، بدون اینکه روی بقیه اثری بگذارد.

تاریخ‌ها در دیتابیس همان میلادی می‌مانند؛ فقط چیزی که کاربر روی صفحه می‌بیند عوض می‌شود. پس هیچ داده‌ای جابه‌جا یا خراب نمی‌شود.

## امکانات

- کلید «Use Jalali Calendar» در تنظیمات هر کاربر (Preferences)
- شمارهٔ روزها در نمای تقویم به تاریخ جلالی
- نام روزهای هفته و عنوان ماه، هفته، روز و سال به فارسی؛ مثلاً «۲۹ آذر ۱۴۰۵»
- انتخاب شخصی است: روشن‌کردن آن برای یک کاربر، تقویم بقیه را تغییر نمی‌دهد
- تبدیل تاریخ با الگوریتم داخلی انجام می‌شود؛ به کتابخانهٔ بیرونی نیازی نیست
- نوشته‌شده با سبک اودو ۱۸ (بدون moment)

## اسکرین‌شات

<!-- اسکرین‌شات کلید تنظیمات و نمای تقویم جلالی به‌زودی اینجا اضافه می‌شود. -->

## نصب

۱. پوشهٔ `jalali_calendar_switch` را از این مخزن بردارید و در مسیر افزونه‌های اودو (addons path) کپی کنید. نام پوشه باید دقیقاً همین بماند: `jalali_calendar_switch`

۲. اودو را ری‌استارت کنید.

۳. حالت توسعه‌دهنده (Developer Mode) را روشن کنید و از بخش Apps گزینهٔ **Update Apps List** را بزنید تا افزونهٔ جدید دیده شود.

۴. افزونهٔ **Jalali Calendar Switch** را نصب کنید.

اگر ترجیح می‌دهید از خط فرمان نصب کنید:

</div>

```bash
odoo-bin -d <your-db> -i jalali_calendar_switch --stop-after-init
```

<div dir="rtl" align="right">

## استفاده

۱. از منوی کاربری، **My Profile** و بعد **Preferences** را باز کنید.

۲. گزینهٔ **Use Jalali Calendar** را روشن کنید و ذخیره کنید.

۳. صفحه را یک بار تازه کنید (Refresh) و نمای تقویم را باز کنید؛ مثلاً اپ Calendar. شمارهٔ روزها و عنوان‌ها حالا جلالی و فارسی‌اند.

هر وقت خواستید به میلادی برگردید، همان کلید را خاموش کنید.

## محدودیت‌ها

- فقط **نمای تقویم** جلالی می‌شود؛ فیلدهای تاریخ در فرم‌ها (مثل تاریخ سفارش یا سررسید) فعلاً تبدیل نمی‌شوند و میلادی می‌مانند.
- برای اودو ۱۸ ساخته شده است؛ روی نسخه‌های قدیمی‌تر کار نمی‌کند.

## سازنده

ساختهٔ [تورج محسنی](https://torajmohseni.ir) — مدیر تکنولوژی و سازندهٔ محصول.

مجوز: LGPL-3

</div>

---

## English summary

**Jalali Calendar Switch** is a small Odoo 18 addon that adds a per-user
"Use Jalali Calendar" toggle in Preferences. When enabled, the Calendar view
shows Jalali (Persian) day numbers, weekday headers and month/year titles,
while stored dates stay Gregorian. Date fields in forms are not converted.
Install by copying `jalali_calendar_switch` into your addons path, updating
the apps list and installing the module. LGPL-3, by
[Toraj Mohseni](https://torajmohseni.ir).
