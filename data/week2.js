window.HD_DATA = window.HD_DATA || { weeks: [] };
window.HD_DATA.weeks.push({
  id: 2,
  title: 'إتقان Windows 10/11 للدعم الفني',
  shortTitle: 'إتقان Windows 10/11',
  description: 'أدوات الإدارة اليومية (Task Manager, Event Viewer, Disk Management, Device Manager)، صلاحيات NTFS وShare، وأوامر الإصلاح الأساسية.',
  duration: 'الأسبوع 2 • 3 دروس عملية',
  lessons: [
    {
      id: 'w2-l1',
      title: 'أدوات التشخيص المدمجة: Task Manager وDevice Manager وDisk Management',
      duration: '45 دقيقة',
      summary: 'استخراج سبب البطء، إصلاح التعريفات ذات المثلث الأصفر، وتوسيع أو تهيئة الأقراص بأمان.',
      sections: [
        {
          heading: '1. Task Manager — أول أداة عند شكوى «الجهاز بطيء»',
          bullets: [
            'تبويب `Processes`: رتب الأعمدة حسب `CPU` أو `Memory` أو `Disk` لمعرفة العملية المستهلكة للموارد.',
            'إذا كان `Disk 100%` لفترة طويلة، افحص خدمات مثل `SysMain` و`Windows Search` وتحديثات `Windows Update` أو احتمال ضعف قرص `HDD`.',
            'تبويب `Startup apps`: عطّل البرامج غير الضرورية التي تُقلع مع النظام وتبطئ التشغيل.',
            'تبويب `Performance`: راقب `Up time`؛ كثير من المستخدمين لا يفعلون `Restart` لأسابيع (مع ميزة `Fast Startup` قد لا يُصفّر `Shutdown` وقت التشغيل!).'
          ]
        },
        {
          heading: '2. Device Manager (`devmgmt.msc`)',
          bullets: [
            'المثلث الأصفر `Code 43` أو `Code 10`: يعني غالباً مشكلة في التعريف أو العتاد. جرب `Update driver` أو `Uninstall device` (بدون حذف البرنامج إن لم تكن واثقاً) ثم `Scan for hardware changes`.',
            'السهم المتجه للأسفل يعني أن الجهاز معطّل يدوياً (`Disabled`) — اضغط بالزر الأيمن واختر `Enable device`.',
            'إذا بدأ العطل بعد تحديث تلقائي، ادخل على `Properties` ← `Driver` ← `Roll Back Driver`.'
          ]
        },
        {
          heading: '3. Disk Management (`diskmgmt.msc`)',
          bullets: [
            'تُستخدم لتهيئة الأقراص الجديدة (`Initialize Disk` مع `GPT` للأجهزة الحديثة)، إنشاء وحدة تخزين (`New Simple Volume`)، تغيير حرف القرص (`Change Drive Letter`)، أو توسيع القسم (`Extend Volume`).',
            'تحذير عملي: لا يمكنك عمل `Extend Volume` إلا إذا كانت المساحة غير المخصصة `Unallocated` مجاورة مباشرة ليمين القسم المراد توسيعه.'
          ]
        }
      ],
      mistakes: [
        'الاعتماد على `Shutdown` بدلاً من `Restart` لحل مشاكل الذاكرة والتحديثات المعلقة بسبب ميزة `Fast Startup`.',
        'حذف قسم من `Disk Management` بالخطأ دون التحقق من حرف القرص ومساحة التخزين المستخدمة.',
        'تحميل تعريفات الأجهزة من مواقع خارجية عشوائية بدلاً من موقع الشركة المصنعة (`Dell Command`, `Lenovo Vantage`, `HP Support`).'
      ],
      userScript: 'لاحظت في `Task Manager` أن الجهاز لم يُعد تشغيله بشكل كامل منذ 18 يوماً، لأن خيار إيقاف التشغيل يبقي بعض الملفات في الذاكرة لتسريع الفتح. سأقوم الآن بإعادة تشغيل `Restart` حقيقية بعد حفظ ملفاتك، وسأراقب بعدها استهلاك المعالج والقرص.',
      checklist: [
        'افتح `Task Manager` وتحقق من قيمة `Up time` في تبويب `Performance`.',
        'افتح `devmgmt.msc` وتفحص قسم `Network adapters` و`Display adapters` للتأكد من خلوها من علامات تحذير.',
        'افتح `diskmgmt.msc` وتعرف على أقسام القرص الأساسي (`EFI`, `OS`, `Recovery`).'
      ]
    },
    {
      id: 'w2-l2',
      title: 'Event Viewer وصلاحيات NTFS مقابل Share Permissions',
      duration: '50 دقيقة',
      summary: 'قراءة سجلات الأخطاء الحقيقية وفهم قاعدة الصلاحيات الأكثر تقييداً عند مشاركة المجلدات.',
      sections: [
        {
          heading: 'قراءة Event Viewer (`eventvwr.msc`) دون ضياع',
          paragraphs: [
            'يحتوي `Event Viewer` على آلاف الرسائل، لذلك ركّز على `Windows Logs` ← `Application` و`System` فقط، واستخدم ميزة `Filter Current Log` لاختيار `Critical` و`Error` في آخر 24 ساعة.'
          ],
          bullets: [
            '`Event ID 41 (Kernel-Power)`: انقطاع كهرباء مفاجئ أو شاشة زرقاء أو ضغط طويل على زر التشغيل.',
            '`Event ID 1000 (Application Error)`: انهيار برنامج معيّن؛ اقرأ اسم `Faulting module name`.',
            '`Event ID 4625 (Security)`: محاولة تسجيل دخول فاشلة (مفيد جداً لتشخيص قفل الحسابات).'
          ]
        },
        {
          heading: 'صلاحيات Share مقابل NTFS (القاعدة الذهبية)',
          paragraphs: [
            'عندما يصل موظف إلى مجلد مشارك عبر الشبكة (مثل `\\\\FileServer\\Finance`)، يطبّق `Windows` طبقتين من الصلاحيات:'
          ],
          table: {
            headers: ['النوع', 'أين تُطبق؟', 'مستويات الصلاحية', 'أفضل ممارسة'],
            rows: [
              ['`Share Permissions`', 'عند الوصول عبر الشبكة فقط', '`Read`, `Change`, `Full Control`', 'امنح `Authenticated Users` صلاحية `Change` أو `Full Control` (لا تستخدم `Everyone` في بيانات حساسة)'],
              ['`NTFS Permissions`', 'محلياً وعبر الشبكة معاً', '`Read`, `Modify`, `Full Control` وغيرها', 'طبّق أقل صلاحية لازمة (`Least Privilege`) باستخدام مجموعات `Security Groups`']
            ]
          },
          paragraphs: [
            '**القاعدة الذهبية:** الصلاحية الفعلية عبر الشبكة هي **الأكثر تقييداً** بين الطبقتين. فإذا كان لدى الموظف `Full Control` في `NTFS` ولكن `Read` فقط في `Share`، فسيستطيع القراءة فقط ولن يتمكن من حفظ الملفات! كما أن `Explicit Deny` يتغلب دائماً على أي `Allow`.'
          ]
        }
      ],
      mistakes: [
        'إعطاء المستخدم صلاحية فردية على `NTFS` بدلاً من إضافته لمجموعة أمان (`Security Group`) مما يسبب فوضى عند نقله أو مغادرته.',
        'نسيان فحص `Share Permissions` عندما يشتكي مستخدم من `Access Denied` رغم أن اسمه موجود بصلاحية `Modify` في `NTFS`.',
        'تجاهل التوقيت الدقيق للخطأ عند فتح `Event Viewer` مما يجعل البحث في السجلات مستحيلاً.'
      ],
      userScript: 'بإمكانك الآن فتح المجلد لكن لا تستطيع حفظ التعديلات لأن صلاحيات المشاركة `Share` مقيدة على القراءة فقط أو لأنك خارج مجموعة القسم. سأتحقق من إعدادات `Share` و`NTFS` لمجموعتك الآن ثم أطلب منك تسجيل الخروج وإعادة الدخول لتتحدث الصلاحيات.',
      checklist: [
        'افتح `eventvwr.msc` وطبّق فلتر `Critical` و`Error` على سجل `System` لآخر 7 أيام.',
        'تأكد من فهمك لمثال: `Share = Read` + `NTFS = Full Control` = النتيجة الفعلية `Read`.',
        'حل تذكرة صلاحيات المجلد المشترك `T-10` في محاكي التذاكر.'
      ]
    },
    {
      id: 'w2-l3',
      title: 'أوامر الإصلاح الأساسية: SFC وDISM وchkdsk وgpupdate',
      duration: '45 دقيقة',
      summary: 'تسلسل الإصلاح الصحيح لملفات النظام التالفة، أخطاء القرص، وتحديث سياسات المجموعة.',
      sections: [
        {
          heading: 'الترتيب الصحيح لإصلاح ملفات Windows التالفة',
          paragraphs: [
            'يستخدم `SFC` نسخة مخبأة محلياً داخل `Component Store` لإصلاح الملفات. لذا في بيئة العمل يفضّل تشغيل `DISM` أولاً لإصلاح المخزن نفسه، ثم تشغيل `sfc /scannow`:'
          ],
          code: {
            label: 'CMD (كمسؤول Administrator)',
            content: 'DISM /Online /Cleanup-Image /CheckHealth\nDISM /Online /Cleanup-Image /RestoreHealth\nsfc /scannow'
          }
        },
        {
          heading: 'فحص وإصلاح أخطاء القرص (`chkdsk`)',
          bullets: [
            '`chkdsk C:`: فحص فقط (`Read-Only`) بدون تعديل.',
            '`chkdsk C: /f`: إصلاح أخطاء نظام الملفات (يطلب جدولة الفحص عند إعادة التشغيل لقرص النظام).',
            '`chkdsk C: /f /r`: إصلاح أخطاء نظام الملفات + البحث عن القطاعات التالفة `Bad Sectors` ومحاولة استرداد البيانات (قد يستغرق ساعات).'
          ],
          code: {
            label: 'CMD — تحديث سياسة المجموعة فوراً',
            content: 'gpupdate /force\ngpresult /r'
          },
          paragraphs: [
            'الأمر `gpupdate /force` يجبر الجهاز على سحب كل سياسات `Group Policy` المطبقة (وليس فقط المتغيرة). استخدمه بعد نقل جهاز إلى `OU` جديدة أو تعديل سياسة في `AD`.'
          ]
        }
      ],
      mistakes: [
        'تشغيل `sfc /scannow` من موجه أوامر عادي بدون `Run as administrator`.',
        'تشغيل `chkdsk /r` على جهاز موظف في منتصف الدوام دون إبلاغه بأنه قد يتوقف لعدة ساعات.',
        'إعادة تشغيل الجهاز فوراً قبل قراءة نتيجة `sfc /scannow` لمعرفة إن كان وجد أخطاء لم يستطع إصلاحها.'
      ],
      userScript: 'تظهر بعض ملفات نظام التشغيل علامات تلف قد تكون سبباً في تجمّد التطبيقات. سأشغّل أداتي فحص وإصلاح رسميتين من مايكروسوفت (`DISM` و`SFC`) في الخلفية؛ قد تستغرق العملية من 10 إلى 15 دقيقة ويمكنك متابعة عملك أثناء ذلك وسأخبرك عند الانتهاء.',
      checklist: [
        'افتح `CMD` كمسؤول وجرّب `DISM /Online /Cleanup-Image /CheckHealth` (آمن وسريع).',
        'نفّذ `sfc /scannow` واقرأ السطر الأخير من النتيجة بدقة.',
        'نفّذ `gpupdate /force` وتأكد من نجاح تحديث سياستي `Computer` و`User`.'
      ]
    }
  ]
});
