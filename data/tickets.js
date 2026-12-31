window.HD_DATA = window.HD_DATA || {};
window.HD_DATA.tickets = [
  {
    id: 'T-01',
    title: 'الطابعة لا تطبع ومستند عالق في الطابور',
    level: 'مبتدئ',
    priority: 'P3 - متوسطة',
    sla: '4 ساعات',
    category: 'الطابعات',
    user: 'سارة المنصور — قسم المحاسبة',
    message: 'أرسلت فاتورة للطباعة على `HP-LaserJet-Office` منذ 30 دقيقة، وكل المستندات الجديدة متوقفة بعدها بحالة `Deleting` ولا تخرج أي ورقة.',
    diagnosisOptions: [
      'عطل كهربائي في مزود الطاقة PSU للطابعة',
      'ملف طباعة عالق داخل خدمة Print Spooler ومجلد PRINTERS',
      'تعطل خادم DNS في الشركة بالكامل',
      'انتهاء ترخيص Microsoft 365 للمستخدمة'
    ],
    correctDiagnosis: 1,
    steps: [
      { text: 'التأكد أن الطابعة Online ولا توجد أخطاء ورق/حبر، والتحقق من ping لـ 192.168.10.50', correct: true, why: 'يعزل المشاكل الفيزيائية والشبكية قبل تعديل النظام.' },
      { text: 'إيقاف خدمة Print Spooler عبر `net stop spooler`', correct: true, why: 'ضروري لفك القفل عن الملفات العالقة قبل حذفها.' },
      { text: 'حذف الملفات المؤقتة في `C:\\Windows\\System32\\spool\\PRINTERS` ثم تشغيل `net start spooler`', correct: true, why: 'يمسح المهمة التالفة ويعيد الخدمة نظيفة فوراً.' },
      { text: 'حذف نظام Windows وإعادة تثبيته', correct: false, why: 'حل مبالغ فيه وغير منطقي لمشكلة طابور طباعة.' },
      { text: 'طلب إرسال صفحة اختبار للتأكد من عودة الطباعة', correct: true, why: 'التحقق من الحل مع المستخدم شرط قبل إغلاق التذكرة.' }
    ],
    modelNote: 'Issue: توقف الطباعة مع وجود مهام عالقة. Resolution: تم التحقق من حالة الطابعة Online ثم إيقاف Spooler وتفريغ مجلد PRINTERS وإعادة تشغيل الخدمة. Verification: تمت طباعة صفحة اختبار بنجاح.'
  },
  {
    id: 'T-02',
    title: 'لا يوجد إنترنت وعنوان IP هو 169.254.14.92',
    level: 'مبتدئ',
    priority: 'P2 - عالية',
    sla: 'ساعتان',
    category: 'الشبكات',
    user: 'خالد السعيد — المبيعات',
    message: 'جهازي المكتبي يعطي علامة لا يوجد إنترنت بعد نقله إلى مكتب جديد. شغّلت `ipconfig` وظهر لي `IPv4 Address: 169.254.14.92`.',
    diagnosisOptions: [
      'الجهاز لم يحصل على عنوان من خادم DHCP وحصل على عنوان APIPA تلقائي',
      'المتصفح يحتاج مسح سجل التصفح فقط',
      'كلمة مرور Windows انتهت صلاحيتها',
      'خطأ في إعدادات Outlook Add-ins'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'فحص كابل Ethernet ولمبة المنفذ على الجهاز ومقبس الحائط', correct: true, why: 'التحقق من الطبقة الفيزيائية L1 أولاً عند نقل مكتب.' },
      { text: 'تشغيل `ipconfig /release` ثم `ipconfig /renew` لاختبار الوصول إلى DHCP', correct: true, why: 'يعيد إرسال طلب DHCP للحصول على عنوان صالح.' },
      { text: 'التحقق من إعدادات منفذ Switch وVLAN للمكتب الجديد إذا فشل renew', correct: true, why: 'قد يكون المنفذ غير مفعّل أو على VLAN لا تملك DHCP.' },
      { text: 'وضع Static IP عشوائي مثل 192.168.10.5 بدون تنسيق', correct: false, why: 'يسبب تعارض عناوين IP Conflict ويعطل أجهزة أخرى.' }
    ],
    modelNote: 'Issue: ظهور عنوان APIPA 169.254.14.92 بعد نقل المكتب. Troubleshooting: تم فحص الكابل وتجربة release/renew وتبين أن منفذ المكتب الجديد على VLAN خاطئة. Escalated/Resolved: تم التصحيح وحصل الجهاز على IP سليم.'
  },
  {
    id: 'T-03',
    title: 'حساب الموظف مقفل (Account Locked Out) بشكل متكرر',
    level: 'مبتدئ',
    priority: 'P3 - متوسطة',
    sla: 'ساعتان',
    category: 'Active Directory',
    user: 'عمر الحربي — العمليات',
    message: 'غيّرت كلمة مروري أمس، واليوم يُقفل حسابي كل 20 دقيقة حتى عندما لا أكتب كلمة المرور!',
    diagnosisOptions: [
      'عطل في بطاقة الشبكة NIC',
      'جهاز أو تطبيق (مثل هاتف ذكي أو بريد أو محرك أقراص) ما زال يرسل كلمة المرور القديمة',
      'امتلاء مجلد Print Spooler',
      'تعطل BitLocker TPM'
    ],
    correctDiagnosis: 1,
    steps: [
      { text: 'التحقق من هوية المتصل وفق سياسة الأمان قبل أي إجراء', correct: true, why: 'إلزامي لمنع الهندسة الاجتماعية.' },
      { text: 'فتح الحساب في ADUC أو بأمر `Unlock-ADAccount -Identity omar.alharbi`', correct: true, why: 'يعيد تمكين المستخدم من الدخول فوراً.' },
      { text: 'سؤال المستخدم عن الأجهزة الأخرى (هاتف/لابتوب/تابلت) المتصلة ببريد العمل أو Wi-Fi لتحديث كلمة المرور فيها', correct: true, why: 'يمنع تكرار القفل بعد 20 دقيقة من الجلسات القديمة المحفوظة.' },
      { text: 'حذف حساب المستخدم وإنشاء حساب جديد باسم مختلف', correct: false, why: 'يفقد المستخدم صلاحياته وسجلاته وSID الخاص به.' }
    ],
    modelNote: 'Issue: قفل متكرر للحساب بعد تغيير كلمة المرور. Resolution: تم التحقق من الهوية وفتح القفل عبر ADUC، وتم تحديث كلمة المرور القديمة المحفوظة في تطبيق البريد على هاتف الموظف.'
  },
  {
    id: 'T-04',
    title: 'رسالة بريد مشبوهة (Phishing) تطلب تحديث كلمة المرور',
    level: 'مبتدئ',
    priority: 'P2 - عالية',
    sla: 'ساعة واحدة',
    category: 'الأمن السيبراني',
    user: 'ندى العتيبي — الموارد البشرية',
    message: 'وصلتني رسالة باسم `IT Support <alert@company-reset-now.xyz>` تطلب الضغط على رابط خلال ساعة وإلا سيُغلق حسابي. لم أضغط بعد.',
    diagnosisOptions: [
      'رسالة تصيد إلكتروني (Phishing) تنتحل صفة الدعم الفني',
      'تنبيه رسمي صحيح من Microsoft 365',
      'مشكلة في مزامنة OneDrive',
      'تلف ملفات Windows النظامية'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'توجيه المستخدمة لعدم الضغط على أي رابط أو مرفق والتأكد إن كانت أدخلت بياناتها أم لا', correct: true, why: 'الخطوة الأولى لتحديد ما إذا كان الحساب مخترقاً.' },
      { text: 'فحص Email Headers (`Return-Path`, `SPF`, `DKIM`, `DMARC`) لتأكيد الانتحال', correct: true, why: 'يوثق الأدلة الفنية قبل الحظر أو التصعيد.' },
      { text: 'الإبلاغ عن الرسالة لفريق الأمن/SOC لحظر النطاق المرسل وسحبها من بقية الصناديق', correct: true, why: 'يحمي بقية الموظفين الذين قد تكون وصلتهم نفس الرسالة.' },
      { text: 'إعادة توجيه الرابط إلى جميع الموظفين لتحذيرهم مع الرابط القابل للنقر', correct: false, why: 'قد يضغط شخص على الرابط بالخطأ ويقع في التصيد.' }
    ],
    modelNote: 'Issue: بلاغ عن رسالة تصيد تنتحل اسم IT Support. Action: لم تنقر المستخدمة على الرابط. تم فحص Header (spf=fail, dmarc=fail) وإبلاغ فريق SOC لحظر النطاق.'
  },
  {
    id: 'T-05',
    title: 'موظف فقد هاتفه ولا يستطيع تجاوز شاشة MFA',
    level: 'متوسط',
    priority: 'P2 - عالية',
    sla: 'ساعتان',
    category: 'Microsoft 365',
    user: 'يوسف القحطاني — المالية',
    message: 'فُقد هاتفي القديم أمس واشتريت هاتفاً جديداً، لكن عند الدخول إلى Microsoft 365 يطلب رمزاً من تطبيق Authenticator القديم.',
    diagnosisOptions: [
      'عطل في خادم DHCP بالمكتب',
      'يحتاج إعادة تعيين MFA من Entra ID بعد تحقق صارم من الهوية',
      'القرص الصلب في جهازه ممتلئ',
      'تحتاج خدمة Print Spooler لإعادة تشغيل'
    ],
    correctDiagnosis: 1,
    steps: [
      { text: 'التحقق القوي من هوية الموظف (تأكيد المدير أو مكالمة مرئية أو سياسة HR المعتمدة)', correct: true, why: 'إعادة تعيين MFA هدف رئيسي للمخترقين.' },
      { text: 'في Entra ID تنفيذ `Revoke multifactor authentication sessions` لحماية الحساب من الهاتف المفقود', correct: true, why: 'يُسقط أي جلسات مفتوحة على الجهاز المفقود.' },
      { text: 'اختيار `Require re-register multifactor authentication` لمسح الطريقة القديمة وإعداد الهاتف الجديد', correct: true, why: 'يسمح للموظف بربط تطبيق Authenticator الجديد فوراً.' },
      { text: 'تعطيل MFA بشكل دائم على حساب الموظف لتسهيل دخوله', correct: false, why: 'مخاطرة أمنية كبيرة خصوصاً لقسم المالية.' }
    ],
    modelNote: 'Issue: فقدان هاتف MFA. Resolution: بعد التحقق من الهوية بموافقة المدير، تم تنفيذ Revoke sessions وRequire re-register MFA في Entra ID. نجح الموظف بتسجيل الهاتف الجديد.'
  },
  {
    id: 'T-06',
    title: 'تطبيق Outlook يعلق عند شاشة Starting ولا يفتح',
    level: 'متوسط',
    priority: 'P3 - متوسطة',
    sla: '4 ساعات',
    category: 'Microsoft 365',
    user: 'ريم الشمري — القانونية',
    message: 'منذ الصباح كلما فتحت Outlook يتوقف عند شاشة التحميل `Loading profile` ثم يُغلق وحده.',
    diagnosisOptions: [
      'عطل في الشاشة أو كابل HDMI',
      'إضافة (Add-in) متعارضة أو ملف تعريف بريد (Mail Profile) تالف',
      'نسيان كلمة مرور Wi-Fi',
      'مشكلة في رخصة Windows Server'
    ],
    correctDiagnosis: 1,
    steps: [
      { text: 'التحقق من فتح البريد عبر `Outlook on the Web (OWA)` لعزل المشكلة محلياً', correct: true, why: 'إذا عمل على الويب فالحساب والخادم سليمان.' },
      { text: 'تشغيل الأمر `outlook.exe /safe` لاختبار التطبيق بدون إضافات Add-ins', correct: true, why: 'أسرع طريقة لاكتشاف الإضافات المسببة للتجمد.' },
      { text: 'تعطيل الإضافة المسببة أو إنشاء `Mail Profile` جديد من Control Panel → Mail', correct: true, why: 'يعالج التلف المحلي في الإعدادات دون فقدان البريد السحابي.' },
      { text: 'حذف ملفات `.PST` المحلية بدون نسخ احتياطي', correct: false, why: 'ملفات PST تحتوي أرشيفاً محلياً لا يوجد على الخادم!' }
    ],
    modelNote: 'Issue: تعليق Outlook عند Loading profile. Troubleshooting: يعمل OWA بشكل طبيعي. فتح Outlook عبر /safe بنجاح وتم تعطيل إضافة PDF قديمة تسببت بالتجمد.'
  },
  {
    id: 'T-07',
    title: 'موظف يعمل عن بُعد ويفشل اتصال VPN',
    level: 'متوسط',
    priority: 'P2 - عالية',
    sla: 'ساعتان',
    category: 'الشبكات',
    user: 'فيصل الدوسري — الهندسة',
    message: 'أحاول العمل من المنزل اليوم لكن عميل الـ `VPN` يعطي `Connection timed out` ولا يقبل الاتصال.',
    diagnosisOptions: [
      'مشكلة في إنترنت المنزل أو وقت الجهاز أو مصادقة/بوابة VPN على منفذ 443',
      'طابور الطباعة ممتلئ على طابعة المكتب',
      'تلف ملفات الصوت في Windows',
      'الحاجة لتغيير حجم خط Outlook'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'التأكد أن المستخدم يستطيع تصفح مواقع إنترنت عادية من المنزل أولاً', correct: true, why: 'لا يعمل VPN بدون اتصال إنترنت سليم.' },
      { text: 'التحقق من صحة الوقت والتاريخ ومن عدم انتهاء كلمة المرور أو إشعار MFA', correct: true, why: 'انحراف الساعة أو انتهاء كلمة المرور يفشلان المصادقة.' },
      { text: 'اختبار الوصول لبوابة VPN عبر `Test-NetConnection -ComputerName vpn.company.com -Port 443`', correct: true, why: 'يتأكد أن المنفذ غير محجوب في شبكة المستخدم أو مزود الخدمة.' },
      { text: 'طلب إيقاف Windows Firewall نهائياً وجدار حماية الراوتر', correct: false, why: 'يُعرّض جهاز الموظف للخطر دون حل جذري.' }
    ],
    modelNote: 'Issue: فشل اتصال VPN من المنزل. Troubleshooting: تم التأكد من الإنترنت ومنفذ 443. وُجد أن ساعة اللابتوب متأخرة ساعتين بسبب إيقاف المزامنة التلقائية، وتم تصحيحها ونجح الاتصال.'
  },
  {
    id: 'T-08',
    title: 'بطء شديد في الحاسوب واستهلاك Disk 100%',
    level: 'متوسط',
    priority: 'P3 - متوسطة',
    sla: '4 ساعات',
    category: 'Windows',
    user: 'مها الزهراني — خدمة العملاء',
    message: 'الجهاز يأخذ أكثر من 5 دقائق ليفتح البرامج وكل شيء يتجمد باستمرار، خصوصاً الصباح.',
    diagnosisOptions: [
      'تعارض في إعدادات Shared Mailbox',
      'استهلاك مرتفع للقرص/الذاكرة بسبب Up time طويل أو برامج Startup أو ضعف HDD',
      'عطل في كابل الشاشة DisplayPort',
      'مشكلة في Email Headers'
    ],
    correctDiagnosis: 1,
    steps: [
      { text: 'فتح Task Manager وفحص استهلاك CPU/Memory/Disk وقيمة `Up time`', correct: true, why: 'يكشف فوراً العملية المستهلكة أو غياب Restart لأسابيع.' },
      { text: 'مراجعة تبويب Startup وتعطيل البرامج غير الضرورية ثم إجراء Restart كامل', correct: true, why: 'يقلل الحمل على القرص والذاكرة ويصفّر الجلسة.' },
      { text: 'فحص نوع وحالة القرص عبر `Get-PhysicalDisk` والمساحة الفارغة في `C:`', correct: true, why: 'امتلاء القرص أو استخدام HDD قديم يسبب بطئاً شديداً.' },
      { text: 'تعطيل Windows Defender بشكل دائم لتسريع الجهاز', correct: false, why: 'انتهاك أمني خطير يعرض الشركة للبرمجيات الخبيثة.' }
    ],
    modelNote: 'Issue: بطء شديد مع Disk 100%. Findings: Up time بلغ 24 يوماً وقرص C ممتلئ بنسبة 96%. Resolution: تم تنظيف الملفات المؤقتة وتعطيل 5 برامج Startup وإجراء Restart؛ انخفض الاستهلاك إلى طبيعي.'
  },
  {
    id: 'T-09',
    title: 'شاشة زرقاء تطلب BitLocker Recovery Key بعد تحديث BIOS',
    level: 'متوسط',
    priority: 'P2 - عالية',
    sla: 'ساعة واحدة',
    category: 'الأمن السيبراني',
    user: 'طارق المالكي — التنفيذية',
    message: 'بعد إعادة التشغيل للتحديث، ظهرت شاشة زرقاء تطلب مفتاحاً مكوّناً من 48 رقماً ولا أستطيع الدخول لويندوز!',
    diagnosisOptions: [
      'فقدان كابل Ethernet',
      'تغيير حالة TPM/BIOS أثار حماية BitLocker ويحتاج استرجاع المفتاح من AD/Entra ID',
      'خطأ في Print Spooler',
      'عدم وجود ترخيص Microsoft 365'
    ],
    correctDiagnosis: 1,
    steps: [
      { text: 'التحقق من هوية المستخدم وطلب أول 8 أحرف من `Recovery key ID` الظاهر على الشاشة', correct: true, why: 'يضمن استخراج المفتاح الصحيح للمستخدم الصحيح بأمان.' },
      { text: 'استرجاع مفتاح الـ 48 رقماً من `Entra ID / Intune` أو تبويب `BitLocker Recovery` في `ADUC`', correct: true, why: 'الطريقة الرسمية والآمنة لاستعادة الوصول للقرص المشفر.' },
      { text: 'التأكد من إتمام تحديث BIOS بشكل سليم وعدم تكرار الشاشة بعد إعادة التشغيل', correct: true, why: 'يتأكد أن TPM عاد لحالته المتوقعة.' },
      { text: 'عمل Format للقرص فوراً وتجاهل البيانات الموجودة عليه', correct: false, why: 'يتسبب بفقدان كامل لملفات الموظف دون داعٍ.' }
    ],
    modelNote: 'Issue: مطالبة BitLocker Recovery Key بعد تحديث BIOS. Resolution: تم التحقق من الهوية ومطابقة Key ID واسترجاع المفتاح من Entra ID، وأقلع الجهاز بنجاح مع توثيق السبب.'
  },
  {
    id: 'T-10',
    title: 'مستخدم يفتح مجلد Finance لكنه لا يستطيع حفظ أي ملف',
    level: 'متوسط',
    priority: 'P3 - متوسطة',
    sla: '4 ساعات',
    category: 'Windows',
    user: 'وليد النجار — المالية',
    message: 'أستطيع فتح `\\\\FileServer\\Finance` وقراءة الملفات، لكن عند محاولة حفظ تعديل تظهر رسالة `Access Denied`.',
    diagnosisOptions: [
      'تعارض بين Share Permissions (Read) وNTFS Permissions (Modify) — الأكثر تقييداً يطبّق',
      'كابل الشاشة غير مثبت جيداً',
      'مشكلة في DNS Cache',
      'تلف ملف .OST في Outlook'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'فحص عضوية المستخدم في المجموعات الأمنية عبر `whoami /groups` أو ADUC', correct: true, why: 'قد يكون خارج مجموعة `SG-Finance-RW`.' },
      { text: 'مراجعة كل من `Share Permissions` و`NTFS Permissions` للمجلد والتأكد من عدم وجود Explicit Deny', correct: true, why: 'القاعدة الذهبية: عند الوصول عبر الشبكة تطبق الصلاحية الأكثر تقييداً.' },
      { text: 'ضبط Share على Change/Full Control للمستخدمين المصرح لهم وإدارة التقييد من NTFS', correct: true, why: 'أفضل ممارسة لإدارة صلاحيات مشاركة الملفات.' },
      { text: 'منح مجموعة `Everyone` صلاحية `Full Control` في NTFS وShare معاً', correct: false, why: 'كارثة أمنية تكشف ملفات المالية لجميع موظفي الشركة!' }
    ],
    modelNote: 'Issue: Access Denied عند الحفظ في \\\\FileServer\\Finance. Root Cause: كانت صلاحية NTFS Modify لكن Share مقيدة على Read. Resolution: تعديل Share إلى Change وتوثيق الصلاحية وتأكيد الحفظ مع المستخدم.'
  },
  {
    id: 'T-11',
    title: 'ping 8.8.8.8 ينجح لكن لا يفتح أي موقع في المتصفح',
    level: 'متوسط',
    priority: 'P2 - عالية',
    sla: 'ساعتان',
    category: 'الشبكات',
    user: 'لينا فهد — التسويق',
    message: 'المتصفح يعطي `DNS_PROBE_FINISHED_NXDOMAIN` على جميع المواقع، لكن زميلي أكد لي أن الشبكة تعمل.',
    diagnosisOptions: [
      'تعطل خادم أو إعداد DNS على جهاز المستخدم',
      'عطل في معالج الحاسوب CPU',
      'امتلاء طابور الطباعة',
      'انتهاء صلاحية شاشة العرض'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'تشغيل `ipconfig /all` لمراجعة عنوان `DNS Servers` المضبوط', correct: true, why: 'قد يكون عنواناً خاطئاً أو قديماً.' },
      { text: 'تشغيل `nslookup google.com` ومقارنته بـ `nslookup google.com 8.8.8.8`', correct: true, why: 'يثبت ما إذا كان الخلل في خادم DNS المحدد أم في الشبكة.' },
      { text: 'تنفيذ `ipconfig /flushdns` وتصحيح عنوان DNS عبر DHCP أو إعداد الشركة', correct: true, why: 'يزيل الذاكرة المخبأة التالفة ويعيد ترجمة الأسماء.' },
      { text: 'تغيير كابل الطاقة PSU في جهاز المستخدمة', correct: false, why: 'لا علاقة للكهرباء بمشكلة DNS.' }
    ],
    modelNote: 'Issue: فشل فتح المواقع مع نجاح ping 8.8.8.8. Resolution: تبين وجود عنوان DNS يدوي خاطئ. تمت إعادته إلى التلقائي وتنفيذ ipconfig /flushdns واختبار فتح المواقع.'
  },
  {
    id: 'T-12',
    title: 'طلب Offboarding عاجل لموظف يغادر اليوم',
    level: 'متقدم',
    priority: 'P1 - حرجة',
    sla: 'ساعة واحدة',
    category: 'Microsoft 365',
    user: 'إدارة الموارد البشرية (HR)',
    message: 'الموظف سامي الغامدي ينهي عمله الساعة 5:00 مساءً اليوم. يرجى تأمين حسابه وإتاحة بريده لمديره وتوفير الترخيص.',
    diagnosisOptions: [
      'طلب خدمة Offboarding أمني يتطلب Block Sign-in وRevoke Sessions وتحويل Shared Mailbox',
      'حذف حساب AD ومحو البريد الإلكتروني فوراً دون حفظ',
      'مشكلة APIPA على جهاز الموظف',
      'تعطل كرت الشاشة GPU'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'التأكد من وجود موافقة HR الكتابية وتحديد وقت التنفيذ الدقيق', correct: true, why: 'يمنع تعطيل حساب بالخطأ أو قبل الوقت المطلوب.' },
      { text: 'تنفيذ `Block sign-in` و`Revoke sessions` و`Disable` في AD ونقله إلى `OU=Disabled_Users`', correct: true, why: 'يوقف الوصول الفوري مع الحفاظ على سجل SID والتدقيق.' },
      { text: 'تحويل صندوق البريد إلى `Shared Mailbox` ومنح المدير صلاحية الوصول ثم إزالة الترخيص', correct: true, why: 'يحفظ جميع الرسائل مجاناً تحت 50GB ويوفر تكلفة الترخيص.' },
      { text: 'إزالة الترخيص وحذف المستخدم نهائياً قبل تحويل البريد', correct: false, why: 'يعرض بريد العمل المهم للفقدان النهائي.' }
    ],
    modelNote: 'Issue: Offboarding للموظف سامي الغامدي. Action: تم تعطيل الدخول وسحب الجلسات في Entra/AD وتحويل البريد إلى Shared Mailbox ومنح المدير صلاحية Read and manage ثم تحرير الترخيص.'
  },
  {
    id: 'T-13',
    title: 'ملفات OneDrive لا تتزامن وTeams لا يظهر الرسائل الجديدة',
    level: 'متوسط',
    priority: 'P3 - متوسطة',
    sla: '4 ساعات',
    category: 'Microsoft 365',
    user: 'هدى السالم — المشاريع',
    message: 'ملفاتي على سطح المكتب لا تظهر بجانبها علامة صح خضراء، وTeams يظهر إشعارات متأخرة جداً.',
    diagnosisOptions: [
      'خلل محلي في ذاكرة الكاش الخاصة بـ Teams وحالة مزامنة عميل OneDrive',
      'انقطاع كابل طابعة المكتب',
      'تغيير رقم المنفذ SSH 22',
      'عطل في شرائح RAM'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'التأكد من الاتصال بالإنترنت وعدم امتلاء مساحة تخزين OneDrive ومن سلامة أسماء الملفات', correct: true, why: 'الأسماء غير المدعومة أو المساحة الممتلئة توقف المزامنة.' },
      { text: 'تنفيذ `%localappdata%\\Microsoft\\OneDrive\\onedrive.exe /reset` لإعادة ضبط المزامنة بأمان', correct: true, why: 'يعيد تشغيل المزامنة دون حذف أي ملف.' },
      { text: 'إغلاق Teams كلياً (Quit) ومسح مجلد الكاش المحلي أو اختبار نسخة الويب مؤقتاً', correct: true, why: 'يحل تجمد الإشعارات والرسائل العالقة.' },
      { text: 'حذف جميع ملفات المستخدمة داخل مجلد OneDrive يدوياً', correct: false, why: 'قد يمحي ملفات لم ترفع للسحابة بعد!' }
    ],
    modelNote: 'Issue: توقف مزامنة OneDrive وتأخر رسائل Teams. Resolution: تم تنفيذ onedrive.exe /reset ومسح كاش Teams بعد إغلاقه بالكامل. عادت المزامنة والإشعارات للعمل طبيعياً.'
  },
  {
    id: 'T-14',
    title: 'فشل الاتصال بخادم داخلي عبر RDP (منفذ 3389)',
    level: 'متقدم',
    priority: 'P2 - عالية',
    sla: 'ساعتان',
    category: 'الشبكات',
    user: 'أحمد العلي — فريق التطبيقات',
    message: 'لا أستطيع الدخول عبر `Remote Desktop` إلى الخادم `192.168.10.20` من داخل الشبكة رغم أنه يرد على `ping`.',
    diagnosisOptions: [
      'خدمة RDP معطّلة أو منفذ TCP 3389 محجوب بواسطة Windows Firewall أو نقص صلاحية المجموعة',
      'فشل تعريف طابعة USB',
      'تلف ملف .PST في البريد',
      'مشكلة في إضاءة الشاشة'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'اختبار المنفذ عبر `Test-NetConnection -ComputerName 192.168.10.20 -Port 3389`', correct: true, why: 'يؤكد إن كان المنفذ مفتوحاً أم محجوباً (TcpTestSucceeded).' },
      { text: 'التحقق من تفعيل Remote Desktop ومن قواعد `Get-NetFirewallRule -DisplayGroup "Remote Desktop"`', correct: true, why: 'يحدد إن كان جدار الحماية أو نوع الشبكة Public يحجب المنفذ.' },
      { text: 'التأكد أن المستخدم عضو في مجموعة `Remote Desktop Users`', correct: true, why: 'بدون هذه العضوية يرفض الخادم الدخول حتى لو المنفذ مفتوح.' },
      { text: 'فتح منفذ 3389 للإنترنت العام وإيقاف Firewall بالكامل', correct: false, why: 'ثغرة أمنية خطيرة جداً تفتح الباب لهجمات الاختراق.' }
    ],
    modelNote: 'Issue: فشل RDP إلى 192.168.10.20. Troubleshooting: أظهر Test-NetConnection أن منفذ 3389 مغلق. تم التحقق من قاعدة Firewall وتفعيل Remote Desktop للـ Domain profile فقط وتأكيد الاتصال.'
  },
  {
    id: 'T-15',
    title: 'انهيار متكرر لتطبيقات Windows وظهور شاشات أخطاء ملفات نظام',
    level: 'متقدم',
    priority: 'P3 - متوسطة',
    sla: '4 ساعات',
    category: 'Windows',
    user: 'سعيد باوزير — الإمداد',
    message: 'بعد انقطاع مفاجئ للكهرباء أمس، قائمة Start لا تفتح أحياناً وتنهار تطبيقات Windows الأساسية.',
    diagnosisOptions: [
      'تلف في ملفات نظام Windows أو مخزن Component Store يتطلب DISM وSFC',
      'مشكلة في Shared Mailbox فقط',
      'العميل خارج مجموعة VPN Users',
      'اختلاف في عنوان Return-Path للبريد'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'فحص سجل `Event Viewer` (Critical/Error) لمعرفة إن كان هناك Kernel-Power أو Disk error', correct: true, why: 'يرصد ما إذا كان الضرر بالملفات أم بالقرص الفيزيائي.' },
      { text: 'تشغيل `DISM /Online /Cleanup-Image /RestoreHealth` كمسؤول أولاً', correct: true, why: 'يصلح مخزن Component Store الذي يعتمد عليه SFC.' },
      { text: 'تشغيل `sfc /scannow` لإصلاح ملفات النظام التالفة ثم إعادة التشغيل', correct: true, why: 'يستبدل الملفات المتضررة بنسخ سليمة.' },
      { text: 'الاستغناء عن DISM وتشغيل `sfc` بدون صلاحيات مسؤول', correct: false, why: 'لن يعمل SFC بدون صلاحيات Administrator.' }
    ],
    modelNote: 'Issue: انهيار تطبيقات Windows بعد انقطاع كهرباء. Resolution: تم فحص Event Viewer ثم تشغيل DISM /RestoreHealth يليه sfc /scannow الذي أصلح عدة ملفات تالفة. عاد النظام للاستقرار.'
  },
  {
    id: 'T-16',
    title: 'سياسة Group Policy لربط القرص Z: لا تظهر لجهاز موظف جديد',
    level: 'متقدم',
    priority: 'P3 - متوسطة',
    sla: '4 ساعات',
    category: 'Active Directory',
    user: 'مريم الخالد — المحاسبة',
    message: 'كل زملائي في المحاسبة يظهر لهم القرص الشبكي `Z:` تلقائياً إلا أنا بعد أن سجّلت دخولي على اللابتوب الجديد.',
    diagnosisOptions: [
      'حساب المستخدمة أو الجهاز ليس داخل الـ OU الصحيحة أو لم تُطبق الـ GPO بعد',
      'مشكلة في كابل HDMI للشاشة الثانية',
      'توقف خدمة Print Spooler',
      'انخفاض حرارة المعالج CPU'
    ],
    correctDiagnosis: 0,
    steps: [
      { text: 'التحقق في `ADUC` أن حساب المستخدمة والجهاز داخل الـ `OU` المرتبط بها الـ GPO', correct: true, why: 'أكثر سبب شائع لعدم تطبيق سياسة لموظف جديد.' },
      { text: 'تنفيذ `gpupdate /force` ثم مراجعة `gpresult /r` تحت Applied Group Policy Objects', correct: true, why: 'يتأكد هل طُبّقت السياسة أم رُفضت بسبب فلترة.' },
      { text: 'التأكد من اتصال الجهاز بـ Domain Controller وسلامة إعداد `DNS` الداخلي', correct: true, why: 'لا تُسحب السياسات بدون وصول سليم إلى الـ DC.' },
      { text: 'تعديل `Default Domain Policy` لتطبيق القرص Z على كل أقسام الشركة', correct: false, why: 'يخالف أقل صلاحية لازمة ويفسد بنية GPO.' }
    ],
    modelNote: 'Issue: عدم ظهور القرص Z للموظفة الجديدة. Root Cause: كان الحساب في المجلد الافتراضي Users ولم يُنقل إلى OU=Finance. Resolution: تم نقله وتنفيذ gpupdate /force وتأكيد ظهور القرص Z.'
  }
];
