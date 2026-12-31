window.HD_DATA = window.HD_DATA || { weeks: [] };
window.HD_DATA.weeks.push({
  id: 7,
  title: 'Microsoft 365 و Exchange Online',
  shortTitle: 'Microsoft 365 و Exchange',
  description: 'إدارة Admin Center، التراخيص، إجراءات Offboarding، Shared Mailbox مقابل Distribution List، أعطال Outlook، ومشاكل Teams وOneDrive وEntra ID MFA.',
  duration: 'الأسبوع 7 • 3 دروس عملية',
  lessons: [
    {
      id: 'w7-l1',
      title: 'Microsoft 365 Admin Center والتراخيص وخطوات Offboarding',
      duration: '50 دقيقة',
      summary: 'التمييز بين التراخيص الأساسية وتنفيذ إجراء إغلاق حساب موظف مستقيل بدون فقدان أي بيانات.',
      sections: [
        {
          heading: 'أهم بوابات الإدارة اليومية',
          bullets: [
            '`Microsoft 365 Admin Center` (`admin.microsoft.com`): إضافة/تعطيل المستخدمين، تعيين التراخيص (`Business Basic`, `Business Standard`, `E3`, `E5`)، وإعادة تعيين كلمات المرور.',
            '`Exchange Admin Center (EAC)`: إدارة صناديق البريد المشتركة، قواعد تدفق البريد، وتتبع الرسائل (`Message Trace`).',
            '`Microsoft Entra ID` (`entra.microsoft.com`): إدارة الهويات، `MFA`، سجلات تسجيل الدخول (`Sign-in logs`)، والوصول المشروط.'
          ]
        },
        {
          heading: 'إجراء Offboarding القياسي (قائمة تحقق لا يُتهاون فيها)',
          bullets: [
            '1. تحقق من موافقة `HR` أو مدير القسم الكتابية في التذكرة.',
            '2. نفّذ **`Block sign-in`** وأعد تعيين كلمة المرور + اضغط **`Revoke sessions`** لإخراج الموظف من كل الأجهزة والتطبيقات فوراً.',
            '3. حوّل صندوق بريده إلى **`Shared Mailbox`** (يحفظ الرسائل مجاناً دون الحاجة لترخيص مدفوع تحت `50GB`!).',
            '4. امنح مديره صلاحية `Read and manage` أو فعّل `Auto-reply` حسب طلب التذكرة.',
            '5. انقل ملفات `OneDrive` المهمة (أو امنح المدير رابط وصول مؤقت قبل انتهاء فترة الاحتفاظ).',
            '6. أزل جميع مجموعات الأمان والصلاحيات ثم اسحب الترخيص **`Remove License`** لتوفير التكلفة على الشركة.'
          ]
        }
      ],
      mistakes: [
        'حذف الترخيص فوراً قبل تحويل صندوق البريد إلى `Shared Mailbox` مما يعرّض البريد للحذف بعد `30` يوماً.',
        'نسيان الضغط على `Revoke sessions` (إبقاء جلسة `Outlook` أو `Teams` مفتوحة على هاتف الموظف السابق).'
      ],
      userScript: 'أكملنا إجراءات إغلاق حساب الموظف بنجاح: تم إيقاف الدخول وسحب الجلسات النشطة وتحويل البريد إلى صندوق مشترك وإتاحة الوصول لك، كما تم تحرير الترخيص. يمكنك الآن مراجعة رسائله وملفات `OneDrive` بأمان.',
      checklist: [
        'احفظ الفرق بين ترخيص `Business Basic` (تطبيقات ويب فقط) و`Business Standard` (يشمل تثبيت تطبيقات `Office` على الجهاز).',
        'راجع خطوات `Offboarding` الست بالترتيب الصحيح.',
        'حل تذكرة `Offboarding` رقم `T-12` في محاكي التذاكر.'
      ]
    },
    {
      id: 'w7-l2',
      title: 'Shared Mailbox مقابل Distribution List وحل مشاكل Outlook',
      duration: '45 دقيقة',
      summary: 'متى تختار صندوقاً مشتركاً ومتى قائمة توزيع؟ وكيف تحل Outlook المتجمد باستخدام outlook.exe /safe.',
      sections: [
        {
          heading: 'مقارنة Shared Mailbox وDistribution List',
          table: {
            headers: ['المعيار', '`Shared Mailbox`', '`Distribution List (DL)`'],
            rows: [
              ['التخزين المشترك', 'يوجد صندوق بريد حقيقي يحفظ الرسائل والمرسلات', 'لا يوجد صندوق! مجرد عنوان يعيد توجيه الرسائل لأعضاء القائمة'],
              ['التعاون', 'ممتاز لـ `support@` أو `info@` ليرى الفريق ما تم الرد عليه', 'كل موظف يرى نسخة في بريده فقط ولا يعرف إذا رد زميله'],
              ['الترخيص', 'مجاني حتى `50GB` (يتطلب لكل عضو ترخيصاً شخصياً)', 'مجاني تماماً'],
              ['الإرسال باسمه', 'يدعم `Send As` و`Send on Behalf`', 'عادة للاستقبال والتوزيع الداخلي/الخارجي']
            ]
          }
        },
        {
          heading: 'خطوات إصلاح Outlook الذي لا يفتح أو يتجمد',
          bullets: [
            '1. تحقق من حالة الخدمة في `M365 Service Health` وجرّب `Outlook on the Web (OWA)` — إذا عمل على الويب فالمشكلة محلية في جهاز المستخدم.',
            '2. شغّل `Outlook` في الوضع الآمن لتعطيل الإضافات (`Add-ins`): اضغط `Win + R` واكتب `outlook.exe /safe`.',
            '3. إذا فتح بشكل سليم، اذهب إلى `File` ← `Options` ← `Add-ins` وعطّل الإضافات المشتبه بها.',
            '4. إذا استمرت المشكلة، أنشئ ملف تعريف بريد جديد (`Control Panel` ← `Mail` ← `Show Profiles` ← `Add`) أو افحص تلف ملف `.OST`.'
          ],
          code: {
            label: 'Run (Win + R) — أوامر إصلاح Outlook',
            content: 'outlook.exe /safe\noutlook.exe /resetnavpane'
          }
        }
      ],
      mistakes: [
        'إنشاء `Distribution List` لقسم خدمة العملاء عندما يحتاجون رؤية الرسائل السابقة والرد من عنوان موحد (`Shared Mailbox` هو الصحيح).',
        'حذف ملف `.PST` (أرشيف محلي لا نسخة له على الخادم!) ظناً أنه ملف `.OST` مؤقت.'
      ],
      userScript: 'جرّبنا فتح بريدك على المتصفح وهو يعمل بشكل طبيعي، مما يعني أن المشكلة في تطبيق `Outlook` على جهازك فقط. سأفتحه الآن في الوضع الآمن `Safe Mode` لفحص أي إضافة تسبب التجمّد.',
      checklist: [
        'ميّز متى تنصح المدير بـ `Shared Mailbox` مقابل `Distribution List`.',
        'احفظ أمر `outlook.exe /safe` والفرق الجوهري بين `.OST` (مزامنة) و`.PST` (محلي).',
        'حل تذكرة `Outlook` رقم `T-06` في محاكي التذاكر.'
      ]
    },
    {
      id: 'w7-l3',
      title: 'أعطال Teams وOneDrive وإعادة تعيين MFA في Entra ID',
      duration: '45 دقيقة',
      summary: 'مسح كاش Teams، إعادة ضبط مزامنة OneDrive، والتعامل الآمن مع موظف فقد هاتفه الخاص بـ MFA.',
      sections: [
        {
          heading: 'أعطال Teams وOneDrive الشائعة',
          bullets: [
            '**`Microsoft Teams`**: تأكد من تحديث التطبيق، وجرّب نسخة الويب، وإذا تجمّد أو علقت الإشعارات أغلق التطبيق كلياً (`Quit` من شريط المهام) وامسح ذاكرة الكاش الخاصة به (في `Teams` الجديد داخل `%LOCALAPPDATA%\\Packages\\MSTeams_8wekyb3d8bbwe\\LocalCache\\Microsoft\\MSTeams`).',
            '**`OneDrive`**: تأكد من عدم امتلاء المساحة وعدم وجود ملفات بأسماء غير مدعومة (أو مسارات تتجاوز حد الطول). يمكنك إعادة ضبط المزامنة بأمر آمن لا يحذف ملفاتك:'
          ],
          code: {
            label: 'Run (Win + R) — إعادة ضبط OneDrive بدون حذف الملفات',
            content: '%localappdata%\\Microsoft\\OneDrive\\onedrive.exe /reset'
          }
        },
        {
          heading: 'Entra ID — إعادة تعيين MFA (موظف غيّر أو فقد هاتفه)',
          bullets: [
            '1. تحقق أولاً من هوية الموظف بصرامة! (اتصال مرئي مع المدير أو تذكرة موثقة من `HR`). هذا الإجراء هدف مفضل للمخترقين.',
            '2. ادخل إلى `Microsoft Entra Admin Center` ← `Users` ← اختر الموظف ← `Authentication methods`.',
            '3. اضغط **`Require re-register multifactor authentication`** (يحذف الطرق القديمة ويُلزم الموظف بإعادة إعداد `Microsoft Authenticator` عند الدخول القادم).',
            '4. إن كان قد فقد الهاتف بالكامل، اضغط أيضاً **`Revoke multifactor authentication sessions`**.'
          ]
        }
      ],
      mistakes: [
        'إعادة تعيين `MFA` بناءً على رسالة بريد أو اتصال صوتي دون تحقق قوي من الهوية.',
        'إزالة مجلد `OneDrive` يدوياً أو حذف الملفات المعلقة قبل التحقق من مزامنتها على الويب.'
      ],
      userScript: 'بعد التحقق من هويتك، أعدت ضبط إعدادات التحقق بخطوتين (`MFA`) وألغيت الجلسات القديمة. عند تسجيل دخولك القادم إلى `Microsoft 365` سيُطلب منك مسح رمز `QR` الجديد بتطبيق `Microsoft Authenticator` على هاتفك.',
      checklist: [
        'تعرّف على أمر إعادة ضبط `OneDrive` وتأكد أنه لا يحذف الملفات المحلية.',
        'راجع خطوات `Require re-register MFA` في `Entra ID`.',
        'حل تذكرة فقدان هاتف `MFA` رقم `T-05` وتذكرة `OneDrive/Teams` رقم `T-13`.'
      ]
    }
  ]
});
