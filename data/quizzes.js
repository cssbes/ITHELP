window.HD_DATA = window.HD_DATA || {};
window.HD_DATA.quizzes = {
  1: [
    {
      q: 'أي من المكونات التالية يُسبب غالباً شاشة سوداء مع دوران المراوح وعدم إقلاع POST؟',
      options: ['RAM غير مثبتة جيداً أو تالفة', 'طابعة USB غير متصلة', 'امتلاء ذاكرة DNS Cache', 'نقص مساحة OneDrive'],
      answer: 0,
      explain: 'إعادة تركيب شرائح RAM (Reseat RAM) من أوائل الخطوات العملية عند دوران المراوح بدون إشارة صورة.'
    },
    {
      q: 'ما هو المسار الرسمي في Windows الذي تُخزن فيه مهام الطباعة العالقة قبل حذفها؟',
      options: ['C:\\Windows\\System32\\spool\\PRINTERS', 'C:\\Program Files\\Print\\Queue', 'C:\\Users\\Public\\Spool', 'C:\\Windows\\Temp\\DNS'],
      answer: 0,
      explain: 'مجلد `C:\\Windows\\System32\\spool\\PRINTERS` يحتوي ملفات `.SPL` و`.SHD` المؤقتة التي يجب مسحها بعد إيقاف `Spooler`.'
    },
    {
      q: 'لماذا يُفضّل إعداد طابعة الشبكة باستخدام `Standard TCP/IP Port` بدلاً من `WSD`؟',
      options: ['لأنه أكثر استقراراً ولا يفقد الاتصال عند تغير الإعدادات التلقائية', 'لأنه لا يحتاج عنوان IP أبداً', 'لأنه يزيد سرعة المعالج', 'لأنه يعمل عبر Bluetooth فقط'],
      answer: 0,
      explain: 'منفذ `WSD` يسبب انقطاعات متكررة، بينما `Standard TCP/IP Port` مع عنوان IP ثابت يضمن اتصالاً موثوقاً.'
    },
    {
      q: 'أي وسيط تخزين يوفر أعلى سرعة قراءة وكتابة عادةً في أجهزة اللابتوب الحديثة؟',
      options: ['NVMe M.2 SSD', 'HDD 5400 RPM', 'DVD-RW', 'SATA III HDD'],
      answer: 0,
      explain: 'يتصل `NVMe` مباشرة عبر ممرات `PCIe` بسرعات تتجاوز `3000 MB/s` مقارنة بـ `SATA` و`HDD`.'
    },
    {
      q: 'قبل سحب كابل `DisplayPort` من الشاشة ماذا يجب أن تفعل؟',
      options: ['الضغط على زر القفل الميكانيكي لتحرير الكابل', 'إعادة تشغيل خادم DHCP', 'حذف تعريف كرت الشاشة', 'إيقاف خدمة Print Spooler'],
      answer: 0,
      explain: 'معظم كابلات `DisplayPort` مزودة بمشابك قفل؛ سحبها بقوة قد يكسر الكابل أو المنفذ.'
    }
  ],
  2: [
    {
      q: 'موظف يملك `Full Control` في `NTFS` و`Read` فقط في `Share`، ما صلاحيته الفعلية عند الدخول عبر الشبكة؟',
      options: ['Read فقط', 'Full Control', 'Modify', 'No Access دائماً'],
      answer: 0,
      explain: 'عند الوصول عبر الشبكة، تطبق الصلاحية **الأكثر تقييداً** بين `Share` و`NTFS`.'
    },
    {
      q: 'ما هو الترتيب الصحيح لإصلاح ملفات نظام Windows التالفة؟',
      options: ['DISM /RestoreHealth أولاً ثم sfc /scannow', 'gpupdate أولاً ثم chkdsk فقط', 'sfc ثم format C:', 'Event Viewer ثم حذف System32'],
      answer: 0,
      explain: '`DISM` يصلح مخزن `Component Store` الذي يعتمد عليه `sfc /scannow` في استعادة الملفات السليمة.'
    },
    {
      q: 'لماذا قد يبقى عداد `Up time` في Task Manager مرتفعاً رغم أن المستخدم يقول إنه يطفئ جهازه كل يوم؟',
      options: ['بسبب ميزة Fast Startup مع خيار Shutdown (بعكس Restart)', 'لأن بطارية الشاشة فارغة', 'لأن الطابعة متوقفة', 'بسبب DNS Cache'],
      answer: 0,
      explain: 'خيار `Restart` هو الذي ينفذ إعادة تشغيل كاملة وتصفير الذاكرة و`Up time`.'
    },
    {
      q: 'أي أداة تُستخدم لتهيئة قرص جديد أو تغيير حرف القسم؟',
      options: ['Disk Management (diskmgmt.msc)', 'Print Spooler', 'nslookup', 'Entra ID'],
      answer: 0,
      explain: 'توفر `diskmgmt.msc` إدارة الأقراص والأقسام وحروف محركات الأقراص.'
    },
    {
      q: 'ماذا يشير `Event ID 4625` في سجل Security داخل Event Viewer؟',
      options: ['محاولة تسجيل دخول فاشلة', 'طباعة صفحة اختبار بنجاح', 'ترقية نظام التشغيل', 'إزالة تعريف طابعة'],
      answer: 0,
      explain: '`4625` يساعد في تشخيص قفل الحسابات ومحاولات الدخول الفاشلة.'
    }
  ],
  3: [
    {
      q: 'ماذا يعني ظهور عنوان `169.254.25.10` عند تنفيذ `ipconfig`؟',
      options: ['فشل الجهاز في الوصول لخادم DHCP (عنوان APIPA)', 'عنوان Public IP صالح من الإنترنت', 'مشكلة في Outlook فقط', 'الجهاز متصل بالـ VPN بنجاح'],
      answer: 0,
      explain: 'نطاق `169.254.x.x` هو `APIPA` التلقائي عند تعذر الاتصال بـ `DHCP`.'
    },
    {
      q: 'إذا نجح `ping 8.8.8.8` وفشل فتح أي موقع بالاسم مثل `google.com`، فما السبب الأرجح؟',
      options: ['مشكلة في DNS', 'انقطاع كابل الكهرباء', 'عطل في RAM', 'حساب AD مقفل'],
      answer: 0,
      explain: 'الاتصال بالإنترنت يعمل (`Layer 3`)، والخلل غالباً في ترجمة الأسماء (`DNS`).'
    },
    {
      q: 'أي أمر يعرض المنافذ المفتوحة ومعرف العملية `PID` التي تستخدمها؟',
      options: ['netstat -ano', 'ipconfig /flushdns', 'gpresult /r', 'chkdsk C:'],
      answer: 0,
      explain: 'يعرض `netstat -ano` الاتصالات والمنافذ بحالة `LISTENING` ورقم الـ `PID`.'
    },
    {
      q: 'ما الجهاز الذي يعمل في الطبقة الثالثة (`Layer 3`) لربط شبكات مختلفة؟',
      options: ['Router', 'Patch Panel', 'USB Hub', 'Monitor'],
      answer: 0,
      explain: 'يقوم `Router` بتوجيه الحزم بين شبكات مختلفة باستخدام عناوين `IP`.'
    },
    {
      q: 'أي نطاق مما يلي يُعد عنوان `Private IP`؟',
      options: ['192.168.10.25', '8.8.8.8', '1.1.1.1', '142.250.185.46'],
      answer: 0,
      explain: 'النطاقات الخاصة هي `10.0.0.0/8` و`172.16.0.0/12` و`192.168.0.0/16`.'
    }
  ],
  4: [
    {
      q: 'أي منفذ يستخدمه بروتوكول `RDP` (Remote Desktop) في Windows؟',
      options: ['3389', '22', '53', '993'],
      answer: 0,
      explain: '`RDP` يعمل افتراضياً على `TCP/UDP 3389` ويجب عدم فتحه مباشرة للإنترنت العام.'
    },
    {
      q: 'ما هو المنفذ القياسي لمشاركة ملفات Windows (`SMB`)؟',
      options: ['445', '80', '25', '110'],
      answer: 0,
      explain: 'تعمل مشاركة الملفات `\\\\Server\\Share` عبر منفذ `TCP 445`.'
    },
    {
      q: 'أي أمر `PowerShell` يختبر ما إذا كان منفذ `TCP 443` مفتوحاً على خادم بعيد؟',
      options: ['Test-NetConnection -ComputerName host -Port 443', 'Get-Service -Port 443', 'net stop firewall', 'sfc /port 443'],
      answer: 0,
      explain: '`Test-NetConnection` هو البديل الحديث لـ `telnet` لفحص المنافذ.'
    },
    {
      q: 'أي ملف تعريف شبكة في Windows Firewall هو الأكثر تقييداً؟',
      options: ['Public', 'Domain', 'Private', 'Trusted'],
      answer: 0,
      explain: 'ملف `Public` مخصص للشبكات العامة غير الموثوقة كالمقاهي والمطارات.'
    },
    {
      q: 'ما هو المنفذ المستخدم لـ `SSH` لإدارة خوادم Linux وأجهزة الشبكة بأمان؟',
      options: ['22', '443', '587', '3389'],
      answer: 0,
      explain: '`SSH` يعمل على منفذ `TCP 22`.'
    }
  ],
  5: [
    {
      q: 'لماذا نختار `Disable` لحساب موظف مستقيل بدلاً من `Delete`؟',
      options: ['للحفاظ على سجلات التدقيق وإمكانية الاسترجاع والصلاحيات المرتبطة بالـ SID', 'لتسريع كرت الشاشة', 'لأن AD لا يسمح بالحذف', 'لمسح كاش المتصفح'],
      answer: 0,
      explain: 'تعطيل الحساب ونقله إلى `Disabled_Users` يحفظ السجلات التاريخية والأمان.'
    },
    {
      q: 'ما سبب فشل `Domain Join` برسالة `Domain Controller could not be contacted` في المختبر المنزلي غالباً؟',
      options: ['عنوان DNS على جهاز العميل لا يشير إلى الـ Domain Controller', 'لون خلفية سطح المكتب', 'إيقاف Print Spooler', 'عدم تثبيت Chrome'],
      answer: 0,
      explain: 'يعتمد الانضمام للدومين كلياً على `DNS` للعثور على `DC`.'
    },
    {
      q: 'أي نسخة من Windows لا تدعم الانضمام إلى `Active Directory Domain`؟',
      options: ['Windows 10/11 Home', 'Windows 10 Pro', 'Windows 11 Enterprise', 'Windows Server 2022'],
      answer: 0,
      explain: 'إصدارات `Home` لا تدعم `Domain Join`؛ تحتاج `Pro` أو `Enterprise`.'
    },
    {
      q: 'ما الخيار الذي يجب تفعيله بعد `Reset Password` لموظف في `ADUC`؟',
      options: ['User must change password at next logon', 'Account is disabled', 'Password never expires', 'Cannot change password'],
      answer: 0,
      explain: 'حتى لا تبقى كلمة المرور المؤقتة معروفة لموظف الدعم الفني.'
    },
    {
      q: 'أي أداة رسومية تستخدمها لإدارة OUs والمستخدمين ومجموعات الأمان في Windows Server؟',
      options: ['ADUC (dsa.msc)', 'diskmgmt.msc', 'devmgmt.msc', 'taskmgr.exe'],
      answer: 0,
      explain: '`dsa.msc` يفتح `Active Directory Users and Computers`.'
    }
  ],
  6: [
    {
      q: 'ما هو الترتيب الصحيح لتطبيق سياسات `Group Policy` (`LSDOU`)؟',
      options: ['Local ← Site ← Domain ← OU', 'OU ← Domain ← Site ← Local', 'User ← Computer فقط', 'DNS ← DHCP ← GPO'],
      answer: 0,
      explain: 'السياسة الأضيق (`OU`) تُطبق أخيراً وتتفوق عند التعارض (ما لم توجد `Enforced`).'
    },
    {
      q: 'أي أمر يعرض لك السياسات التي طُبّقت فعلياً على الجهاز والمستخدم؟',
      options: ['gpresult /r', 'ipconfig /renew', 'netstat -ano', 'sfc /scannow'],
      answer: 0,
      explain: '`gpresult /r` يعطي ملخصاً سريعاً و`gpresult /h` يصدر تقريراً كاملاً.'
    },
    {
      q: 'أي أمر `PowerShell` يُستخدم لفتح حساب مستخدم مقفل في Active Directory؟',
      options: ['Unlock-ADAccount', 'Restart-Service', 'Get-PhysicalDisk', 'Test-NetConnection'],
      answer: 0,
      explain: '`Unlock-ADAccount -Identity <username>` يزيل القفل فوراً.'
    },
    {
      q: 'ما فائدة معامل `-WhatIf` في أوامر التعديل داخل PowerShell؟',
      options: ['يعاين ما سيحدث دون تنفيذ التعديل فعلياً', 'يحذف كل المستخدمين فوراً', 'يُعيد تشغيل الخادم', 'يغلق الجدار الناري'],
      answer: 0,
      explain: 'أداة أمان مهمة قبل تشغيل أوامر تعديل جماعية على بيئة إنتاج.'
    },
    {
      q: 'أي Cmdlet يُستخدم لإعادة تشغيل خدمة `Spooler`؟',
      options: ['Restart-Service -Name Spooler -Force', 'Unlock-ADAccount Spooler', 'Get-ADUser Spooler', 'gpupdate /spooler'],
      answer: 0,
      explain: 'يمكن استخدام `Restart-Service` لإعادة تشغيل أي خدمة محلياً أو عن بُعد.'
    }
  ],
  7: [
    {
      q: 'أي خيار يناسب فريق دعم يحتاج رؤية الرسائل السابقة ومعرفة ما تم الرد عليه من عنوان موحد `support@`؟',
      options: ['Shared Mailbox', 'Distribution List', 'Personal Account بدون ترخيص', 'مجلد OneDrive عام'],
      answer: 0,
      explain: '`Shared Mailbox` يوفر صندوق تخزين مشتركاً ومجانياً حتى `50GB`.'
    },
    {
      q: 'ما هو الأمر السريع لتشغيل Outlook مع تعطيل جميع الإضافات (`Add-ins`)؟',
      options: ['outlook.exe /safe', 'outlook.exe /delete', 'onedrive.exe /reset', 'gpresult /r'],
      answer: 0,
      explain: 'يساعد `outlook.exe /safe` في عزل أعطال الإضافات عند فتح التطبيق.'
    },
    {
      q: 'في إجراء `Offboarding`، لماذا نحول البريد إلى `Shared Mailbox` قبل سحب الترخيص؟',
      options: ['للحفاظ على جميع الرسائل بدون فقدان وتوفير تكلفة الترخيص', 'لتسريع الإنترنت', 'لأن Shared Mailbox تحذف الرسائل فوراً', 'لتعطيل DNS'],
      answer: 0,
      explain: 'سحب الترخيص دون التحويل يعرض صندوق البريد للحذف بعد فترة الاحتفاظ.'
    },
    {
      q: 'ما هو الخيار الصحيح في `Entra ID` لموظف فقد هاتفه القديم الخاص بتطبيق `Authenticator`؟',
      options: ['Require re-register multifactor authentication (+ Revoke sessions)', 'إيقاف MFA للأبد', 'حذف حسابه من الشركة', 'إعطاؤه كلمة مرور المدير'],
      answer: 0,
      explain: 'يُلزم الموظف بإعادة ربط هاتفه الجديد بعد التحقق الصارم من الهوية.'
    },
    {
      q: 'ما وظيفة الأمر `onedrive.exe /reset`؟',
      options: ['إعادة ضبط المزامنة دون حذف الملفات', 'حذف جميع ملفات السحابة نهائياً', 'إعادة تشغيل Windows Server', 'تغيير عنوان IP'],
      answer: 0,
      explain: 'يصلح أغلب مشاكل توقف المزامنة بأمان تام.'
    }
  ],
  8: [
    {
      q: 'ما أول خطوة فورية عند اكتشاف برنامج فدية (`Ransomware`) يشفر ملفات جهاز؟',
      options: ['عزل الجهاز عن الشبكة فوراً وإبقاء الطاقة وإبلاغ فريق الأمن', 'عمل Format سريع للقرص', 'إرسال المرفق لكل الموظفين', 'تجاهل التنبيه حتى الغد'],
      answer: 0,
      explain: 'الاحتواء الفوري يمنع انتشار الفدية عبر الشبكة ويحفظ الأدلة الجنائية.'
    },
    {
      q: 'كم رقماً يتكون منه مفتاح استرداد `BitLocker Recovery Key`؟',
      options: ['48 رقماً', '8 أرقام', '12 حرفاً', '4 أرقام'],
      answer: 0,
      explain: 'يُطابق المستخدم أول 8 خانات من `Key ID` ويستلم المفتاح المكوّن من `48` رقماً.'
    },
    {
      q: 'ماذا تعني قاعدة النسخ الاحتياطي `3-2-1`؟',
      options: ['3 نسخ، على وسيطين مختلفين، ونسخة واحدة خارج الموقع', '3 كلمات مرور، يومين، وجهاز واحد', 'نسخ كل 3 دقائق لملفين', '3 أقراص RAID فقط'],
      answer: 0,
      explain: 'تضمن حماية البيانات من تعطل الأجهزة والحرائق وهجمات الفدية.'
    },
    {
      q: 'في `Email Header`، ماذا يعني `spf=fail; dmarc=fail`؟',
      options: ['احتمال كبير أن المرسل مزيف (Spoofed/Phishing)', 'الرسالة موثوقة 100%', 'مرفق كبير الحجم فقط', 'مشكلة في طابعة الشبكة'],
      answer: 0,
      explain: 'يعني أن الخادم المرسل غير مصرح له بإرسال بريد باسم هذا النطاق.'
    },
    {
      q: 'هل يُغني `RAID` عن النسخ الاحتياطي (`Backup`)؟',
      options: ['لا، لأنه لا يحمي من الحذف العرضي أو الفدية', 'نعم، في جميع الحالات', 'نعم، إذا كان القرص SSD', 'فقط في Windows Home'],
      answer: 0,
      explain: 'يحمي `RAID` من تلف قرص واحد، لكنه ينسخ الحذف أو التشفير فوراً لجميع الأقراص.'
    }
  ],
  9: [
    {
      q: 'ما هو التصنيف الصحيح لطلب «تثبيت برنامج Adobe Reader لموظف جديد» في `ITIL 4`؟',
      options: ['Service Request', 'Incident', 'Problem', 'Major Outage'],
      answer: 0,
      explain: 'هو طلب قياسي معتمد ولا يوجد أي عطل أو انقطاع في الخدمة.'
    },
    {
      q: 'كيف تُحسب الأولوية (`Priority`) في أنظمة التذاكر؟',
      options: ['Impact × Urgency', 'عدد المكالمات فقط', 'مزاج المستخدم', 'عمر اللابتوب'],
      answer: 0,
      explain: 'تقيس الأولوية حجم الأثر (`Impact`) ومدى الاستعجال (`Urgency`).'
    },
    {
      q: 'ما الفرق بين `Resolved` و`Closed`؟',
      options: ['Resolved تعني تم تطبيق الحل بانتظار تأكيد المستخدم، وClosed إغلاق نهائي', 'لا فرق بينهما أبداً', 'Closed تعني لم يُبدأ العمل', 'Resolved تُستخدم للتصعيد فقط'],
      answer: 0,
      explain: 'يتيح `Resolved` للمستخدم إعادة فتح التذكرة إذا لم تختفِ المشكلة فعلياً.'
    },
    {
      q: 'ما القاعدة الأهم قبل تصعيد تذكرة إلى `Tier 2`؟',
      options: ['إرفاق كل خطوات التشخيص والنتائج ولقطات الشاشة', 'ترك الوصف فارغاً لتسريع الإرسال', 'لوم المستخدم داخل التذكرة', 'تغيير الأولوية إلى P1 دائماً'],
      answer: 0,
      explain: 'التصعيد الموثق يوفر وقت `Tier 2` ويجنب المستخدم إعادة نفس الأسئلة.'
    },
    {
      q: 'أين يجب وضع التفاصيل التقنية الكاملة ومخرجات الأوامر؟',
      options: ['Internal Note (ملاحظة داخلية)', 'توقيع البريد الإلكتروني', 'رسالة نصية خارجية', 'صفحة عامة على الإنترنت'],
      answer: 0,
      explain: '`Internal Note` مخصصة لفريق IT بينما `Public Reply` بلغة بسيطة ومهذبة للمستخدم.'
    }
  ],
  10: [
    {
      q: 'ما الذي يجب ألا ترفعه أبداً إلى مستودع عام على `GitHub`؟',
      options: ['كلمات المرور الحقيقية أو مفاتيح BitLocker أو بيانات شركات فعلية', 'ملف README.md', 'شرح خطوات بناء AD في مختبر منزلي', 'سكربت PowerShell عام'],
      answer: 0,
      explain: 'تُراجع مستودعات GitHub علناً، وأي أسرار أو بيانات حقيقية تشكل خطراً أمنياً.'
    },
    {
      q: 'ماذا يرمز حرف `A` في طريقة `STAR` للأسئلة السلوكية؟',
      options: ['Action (الخطوات العملية التي اتخذتها)', 'Angry (غضب المستخدم)', 'Admin (صلاحية المسؤول)', 'Answer (الإجابة النهائية)'],
      answer: 0,
      explain: 'تتكون `STAR` من: `Situation`, `Task`, `Action`, `Result`.'
    },
    {
      q: 'ما الصيغة الأقوى لكتابة نقطة إنجاز في السيرة الذاتية (`CV`) لوظيفة Help Desk؟',
      options: ['فعل إنجاز + أداة تقنية + نتيجة عملية واضحة', 'سرد قائمة برامج دون سياق', 'جملة عامة مثل: أجيد الحاسوب', 'إضافة مهارات لا تعرف عنها شيئاً'],
      answer: 0,
      explain: 'النقاط المحددة بالأدوات والنتائج تجتاز فحص ATS وتقنع مدير التوظيف.'
    },
    {
      q: 'ما أفضل تصرف في المقابلة إذا سُئلت عن أمر أو تقنية لم تجربها من قبل؟',
      options: ['الاعتراف بصدق مع شرح منهجية البحث والتحقق والتصعيد المنظم', 'اختراع إجابة عشوائية', 'تغيير الموضوع فوراً', 'إنهاء المقابلة'],
      answer: 0,
      explain: 'المصداقية ومنهجية حل المشكلات أهم من حفظ كل تفصيل تقني.'
    },
    {
      q: 'أي عنصر يزيد مصداقية معرفتك بـ `Active Directory` دون خبرة وظيفية سابقة؟',
      options: ['Home Lab موثّق بلقطات شاشة وخطوات عملية على GitHub', 'كتابة «خبير» فقط في السيرة الذاتية', 'عدم ذكر أي مشاريع', 'استخدام قالب سيرة ذاتية ملون'],
      answer: 0,
      explain: 'توثيق المختبر المنزلي يثبت قدرتك الفعلية على التطبيق العملي.'
    }
  ]
};
