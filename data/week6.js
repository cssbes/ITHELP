window.HD_DATA = window.HD_DATA || { weeks: [] };
window.HD_DATA.weeks.push({
  id: 6,
  title: 'Group Policy (GPO) و PowerShell',
  shortTitle: 'GPO و PowerShell',
  description: 'إدارة GPMC وتطبيق 3 سياسات عملية، إتقان أوامر PowerShell اليومية (Get-ADUser, Unlock-ADAccount, Get-Service, Restart-Service, Test-NetConnection)، وأمر gpresult /r.',
  duration: 'الأسبوع 6 • 3 دروس عملية',
  lessons: [
    {
      id: 'w6-l1',
      title: 'Group Policy Management Console (GPMC) وتطبيق 3 سياسات عملية',
      duration: '50 دقيقة',
      summary: 'كيف تنشئ GPO وتفهم ترتيب التطبيق LSDOU وتتحقق من تطبيقها بأمر gpresult /r.',
      sections: [
        {
          heading: 'ترتيب تطبيق السياسات (LSDOU)',
          paragraphs: [
            'تُطبق السياسات من الأوسع إلى الأضيق، والسياسة **الأخيرة** هي التي تفوز عند التعارض (ما لم توجد `Enforced`): `Local` ← `Site` ← `Domain` ← `OU`. كما تنقسم كل سياسة إلى `Computer Configuration` (تطبق على أجهزة الحاسوب) و`User Configuration` (تطبق على حسابات المستخدمين).'
          ]
        },
        {
          heading: '3 سياسات عملية طبّقها في مختبرك اليوم',
          bullets: [
            'السياسة 1 — **قفل الشاشة التلقائي بعد الخمول**: `Computer Config` ← `Policies` ← `Windows Settings` ← `Security Settings` ← `Local Policies` ← `Security Options` ← `Interactive logon: Machine inactivity limit` (مثلاً `600` ثانية = 10 دقائق).',
            'السياسة 2 — **ربط مجلد مشترك كقرص شبكي (`Mapped Drive`)**: `User Config` ← `Preferences` ← `Windows Settings` ← `Drive Maps` ← أنشئ قرصاً مثل `Z:` يشير إلى `\\\\DC01\\Shared`.',
            'السياسة 3 — **تعيين خلفية مكتب موحدة أو منع لوحة التحكم**: `User Config` ← `Administrative Templates` ← `Control Panel` ← `Prohibit access to Control Panel and PC settings` (مفيدة لأجهزة الاستقبال والكيوسك).'
          ]
        },
        {
          heading: 'التحقق من السياسات المطبقة (`gpresult`)',
          code: {
            label: 'CMD — فرض التحديث وقراءة التقرير',
            content: 'gpupdate /force\ngpresult /r\ngpresult /h C:\\Temp\\gporeport.html'
          },
          paragraphs: [
            'الأمر `gpresult /r` يعطيك ملخصاً سريعاً في الطرفية (`Applied Group Policy Objects`)، بينما `gpresult /h` يصدّر تقريراً كاملاً بصيغة `HTML` يوضح سبب عدم تطبيق سياسة معينة.'
          ]
        }
      ],
      mistakes: [
        'تعديل `Default Domain Policy` مباشرة لإضافة سياسات الأقسام بدلاً من إنشاء `GPO` منفصلة وربطها بالـ `OU` المناسبة.',
        'إنشاء `User Configuration` وربطها على `OU` لا تحتوي إلا على `Computers` (لن تطبق إلا مع `Loopback Processing`!).'
      ],
      userScript: 'أضفت جهازك إلى الوحدة التنظيمية الخاصة بقسمك. يرجى حفظ عملك ثم إعادة تشغيل الجهاز (أو تنفيذ `gpupdate /force`) لتظهر لك الأقراص الشبكية وإعدادات الشركة تلقائياً.',
      checklist: [
        'افتح `gpmc.msc` في مختبرك وأنشئ السياسات العملية الثلاث واربطها بـ `OU` تجريبية.',
        'سجّل الدخول من `CLIENT01` ونفّذ `gpupdate /force` ثم `gpresult /r`.',
        'تحقق أن السياسات الثلاث ظهرت تحت `Applied Group Policy Objects`.'
      ]
    },
    {
      id: 'w6-l2',
      title: 'PowerShell اليومي للـ Help Desk (Active Directory & Services)',
      duration: '50 دقيقة',
      summary: 'اختصر وقت إدارة الحسابات والخدمات بأوامر PowerShell عملية قابلة للتكرار.',
      sections: [
        {
          heading: 'بنية الأوامر (Verb-Noun) وأهم 5 أوامر يومية',
          table: {
            headers: ['الأمر (`Cmdlet`)', 'الوظيفة اليومية'],
            rows: [
              ['`Get-ADUser`', 'البحث عن مستخدم وفحص حالة حسابه (`Enabled`, `LockedOut`, `PasswordLastSet`)'],
              ['`Unlock-ADAccount`', 'فتح حساب مقفل فوراً من الطرفية دون فتح واجهة `ADUC`'],
              ['`Get-Service`', 'معرفة حالة أي خدمة (`Running` / `Stopped`) محلياً أو على جهاز بعيد'],
              ['`Restart-Service`', 'إعادة تشغيل خدمة عالقة مثل `Spooler`'],
              ['`Test-NetConnection`', 'بديل حديث يجمع `ping` وفحص منفذ `TCP` وتتبع المسار']
            ]
          },
          code: {
            label: 'PowerShell — أمثلة يومية جاهزة',
            content: 'Get-ADUser -Identity ahmad.ali -Properties LockedOut, Enabled, PasswordLastSet\nSearch-ADAccount -LockedOut | Select-Object Name, SamAccountName\nUnlock-ADAccount -Identity ahmad.ali\nGet-Service -Name Spooler\nRestart-Service -Name Spooler -Force\nTest-NetConnection -ComputerName dc01.lab.local -Port 389'
          }
        }
      ],
      mistakes: [
        'تشغيل أوامر تعديل جماعي على `AD` بدون إضافة معامل `-WhatIf` أولاً لمعاينة التأثير قبل التنفيذ.',
        'الخلط بين `CMD` و`PowerShell` وتجربة `Get-ADUser` داخل `CMD`.'
      ],
      userScript: 'استخدمت أمراً سريعاً للتحقق من جميع الحسابات المقفلة حالياً وتم فتح حسابك فوراً. يمكنك الآن تسجيل الدخول بكلمة مرورك الحالية.',
      checklist: [
        'افتح `PowerShell` وجرّب `Get-Service Spooler` و`Get-Command *ADUser*`.',
        'نفّذ `Search-ADAccount -LockedOut` داخل مختبرك المنزلي.',
        'تدرّب على استخدام `| Select-Object` لتصفية الأعمدة المهمة فقط.'
      ]
    },
    {
      id: 'w6-l3',
      title: 'استكشاف أخطاء PowerShell والـ Pipeline وExport-Csv',
      duration: '35 دقيقة',
      summary: 'تصحيح الأخطاء الشائعة في PowerShell وتصدير تقارير سريعة بصيغة CSV لفريقك.',
      sections: [
        {
          heading: 'الربط بالأنبوب (`|`) وتصدير التقارير',
          paragraphs: [
            'قوة `PowerShell` الحقيقية تكمن في تمرير **كائنات** (`Objects`) من أمر إلى آخر باستخدام رمز الأنبوب `|`. يمكنك في سطر واحد تصدير قائمة كل الحسابات المعطلة أو المقفلة إلى ملف `CSV` يُفتح في `Excel`:'
          ],
          code: {
            label: 'PowerShell — تصدير تقرير إلى CSV',
            content: 'Get-ADUser -Filter "Enabled -eq $false" -Properties LastLogonDate |\n  Select-Object Name, SamAccountName, LastLogonDate |\n  Export-Csv -Path C:\\Temp\\DisabledUsers.csv -NoTypeInformation -Encoding UTF8'
          }
        },
        {
          heading: 'حل أخطاء ExecutionPolicy وصلاحية الوصول',
          bullets: [
            'إذا ظهر `running scripts is disabled on this system`: تحقق عبر `Get-ExecutionPolicy` أو غيّرها مؤقتاً لنفسك بـ `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`.',
            'إذا ظهر `The term Get-ADUser is not recognized`: تحتاج إلى تثبيت حزمة `RSAT: Active Directory Domain Services Tools` على جهاز الدعم الفني.'
          ]
        }
      ],
      mistakes: [
        'تعيين `ExecutionPolicy` إلى `Bypass` بشكل دائم على أجهزة الإنتاج بدلاً من `RemoteSigned`.',
        'نسيان `-NoTypeInformation` مع `Export-Csv` مما يضيف سطراً مزعجاً أعلى ملف `CSV`.'
      ],
      userScript: 'جهزت لك تقريراً محدثاً بصيغة `Excel/CSV` يضم جميع الحسابات غير النشطة مع تاريخ آخر تسجيل دخول حتى تتمكن من مراجعتها بسهولة.',
      checklist: [
        'جرّب تصدير قائمة الخدمات المتوقفة إلى ملف `CSV` باستخدام `Get-Service | Where-Object {$_.Status -eq "Stopped"} | Export-Csv`.',
        'تعرف على كيفية استخدام `Get-Help Get-ADUser -Examples` لقراءة أمثلة مايكروسوفت الرسمية.'
      ]
    }
  ]
});
