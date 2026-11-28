ملفات موقع Kareem Samy

index.html   صفحة الهبوط (اللينك اللي هتحطه في البايو)
app.html     التطبيق (بيفتح بعد زرار "ابدأ")
admin.html   لوحتك الخاصة (اللينك بتاعها: /admin.html)
privacy.html سياسة الخصوصية
fb.js        إعدادات Firebase
sw.js, manifest.webmanifest, icon-*.png  علشان التطبيق يتثبت على الموبايل ويشتغل بدون نت
firestore.rules  قواعد الأمان (تلصقها في Firebase)

لينكات الفيديوهات:
https://kareem-fit.github.io/?src=reel1
https://kareem-fit.github.io/?src=reel2   (غيّر الاسم لكل فيديو: حروف إنجليزي وأرقام وشرطة بس)

== قاعدة الرفع (مهمة لأي شات/جلسة بترفع على main) ==
قبل أي رفع: اعمل git pull الأول، وبعدين زوّد رقم النسخة في sw.js (var V="ks-vNN") على أكبر رقم موجود فعلاً بعد الـpull.
لو اتنين رفعوا بنفس الرقم، الناس مش هتتحدّث. ملفات زي programs.json بتتحمّل من غير ما تحتاج تغيير الرقم.
