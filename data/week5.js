window.HD_DATA = window.HD_DATA || { weeks: [] };
window.HD_DATA.weeks.push({
  id: 5,
  title: 'Windows Server و Active Directory',
  shortTitle: 'Windows Server و AD',
  description: 'إعداد مختبر VMware منزلي، تثبيت AD DS وDNS، ربط الأجهزة بالدومين (Domain Join)، وإدارة ADUC (OUs, Users, Security Groups).',
  duration: 'الأسبوع 5 • 3 دروس عملية',
  lessons: [
    {
      id: 'w5-l1',
      title: 'بناء Home Lab على VMware وتثبيت AD DS وDNS',
      duration: '60 دقيقة',
      summary: 'إنشاء بيئة دومين حقيقية على جهازك الشخصي للتدريب العملي بدون المخاطرة ببيئة إنتاج.',
      sections: [
        {
          heading: 'مكونات المختبر المنزلي المثالي (Home Lab)',
          bullets: [
            'برنامج محاكاة افتراضية: `VMware Workstation Player` (مجاني للاستخدام الشخصي) أو `VirtualBox` أو `Hyper-V`.',
            'الخادم الأول (`DC01`): `Windows Server 2022 Evaluation` بذاكرة `4GB RAM` وقرص `40GB` وعنوان `Static IP` (مثلاً `192.168.50.10`).',
            'العميل الأول (`CLIENT01`): `Windows 10/11 Pro` بذاكرة `4GB RAM` مضبوط `DNS` لديه على `192.168.50.10` (عنوان الـ `DC`!).'
          ]
        },
        {
          heading: 'تثبيت AD DS وترقية الخادم إلى Domain Controller',
          bullets: [
            'اضبط اسم الخادم (`DC01`) وعنوان `IP` ثابتاً أولاً قبل الترقية.',
            'افتح `Server Manager` ← `Add Roles and Features` ← اختر `Active Directory Domain Services` وسيضيف تلقائياً دور `DNS`.',
            'اضغط الإشعار الأصفر ثم `Promote this server to a domain controller` ← اختر `Add a new forest` باسم مثل `lab.local`.'
          ],
          code: {
            label: 'PowerShell — التحقق من خدمات AD وDNS بعد الترقية',
            content: 'Get-Service NTDS, DNS, Netlogon\nGet-ADDomain | Select-Object DNSRoot, DomainMode, PDCEmulator'
          }
        }
      ],
      mistakes: [
        'نسيان وضع `Static IP` للخادم قبل ترقيته إلى `Domain Controller`.',
        'ترك `DNS` جهاز العميل `CLIENT01` على الراوتر المنزلي بدلاً من عنوان `DC01`، مما يسبب فشل `Domain Join`.'
      ],
      userScript: 'في المقابلة الفنية، وجود مختبر منزلي `Home Lab` موثّق يثبت عملياً أنك تعرف كيف تبني بيئة `Active Directory`، وليست مجرد معرفة نظرية.',
      checklist: [
        'ثبّت `VMware` أو `VirtualBox` وحمّل `ISO` لكل من `Windows Server` و`Windows 10/11 Pro`.',
        'اضبط `Static IP` للخادم ووجّه `DNS` جهاز العميل نحو عنوان الخادم.',
        'ثبّت `AD DS` و`DNS` وتحقق من تشغيل خدمات `NTDS` و`DNS`.'
      ]
    },
    {
      id: 'w5-l2',
      title: 'ربط الأجهزة بالدومين (Domain Join) وإدارة ADUC',
      duration: '50 دقيقة',
      summary: 'إنشاء الوحدات التنظيمية (OUs)، المستخدمين، ومجموعات الأمان (Security Groups) بطريقة منظمة.',
      sections: [
        {
          heading: 'خطوات Domain Join وحل أشهر خطأين',
          bullets: [
            'على جهاز العميل (`Windows Pro` أو `Enterprise` — نسخة `Home` لا تنضم للدومين!): افتح `sysdm.cpl` ← `Change` ← اختر `Domain` واكتب `lab.local`.',
            'أدخل بيانات حساب لديه صلاحية ربط الأجهزة بالدومين ثم أعد تشغيل الجهاز.',
            'إذا ظهر خطأ `An Active Directory Domain Controller could not be contacted`: افحص إعداد `DNS` على جهاز العميل وتأكد من نجاح `ping lab.local`.'
          ]
        },
        {
          heading: 'التنظيم السليم داخل `dsa.msc` (ADUC)',
          table: {
            headers: ['العنصر', 'وظيفته العملية', 'مثال'],
            rows: [
              ['`OU` (الوحدة التنظيمية)', 'تجميع المستخدمين أو الأجهزة لتطبيق `GPO` وتفويض الصلاحيات', '`Finance`, `IT`, `Workstations`, `Disabled_Users`'],
              ['`User Object`', 'حساب الموظف لتسجيل الدخول والصلاحيات', '`ahmad.ali`'],
              ['`Security Group`', 'منح الصلاحيات للملفات والأنظمة بشكل جماعي (`RBAC`)', '`SG-Finance-RW`, `SG-VPN-Users`']
            ]
          }
        }
      ],
      mistakes: [
        'محاولة عمل `Domain Join` لنظام `Windows Home` (غير مدعوم).',
        'وضع جميع المستخدمين والأجهزة داخل المجلد الافتراضي `Users` و`Computers` (لا يمكن ربط `GPO` مباشرة على الـ `Container` الافتراضي `Users`!).'
      ],
      userScript: 'تظهر رسالة عدم الاتصال بالدومين غالباً لأن الجهاز غير متصل بشبكة الشركة أو لا يصل لخادم الأسماء الداخلي. تأكد من توصيل كابل الشبكة أو تفعيل الـ `VPN` قبل إعادة المحاولة، وسأتابع معك من جهتي.',
      checklist: [
        'اربط جهاز `CLIENT01` بدومين `lab.local` وتحقق من ظهوره في `Computers`.',
        'أنشئ الهيكل: `OU=LabUsers` وداخلها `Finance` و`IT` و`Disabled_Users`.',
        'أنشئ مجموعة أمان `SG-Finance-RW` وأضف إليها مستخدماً جديداً.'
      ]
    },
    {
      id: 'w5-l3',
      title: 'العمليات اليومية في AD: Reset Password وUnlock وDisable',
      duration: '40 دقيقة',
      summary: 'أكثر ثلاث مهام يومية لموظف الـ Help Desk وكيف تنفذها بأمان بعد التحقق من هوية المتصل.',
      sections: [
        {
          heading: 'التحقق من الهوية أولاً (Identity Verification)',
          paragraphs: [
            'قبل تنفيذ أي `Reset Password` أو `Unlock Account`، يجب التحقق من هوية المتصل وفق سياسة الشركة (سؤال أمني، رقم موظف، اتصال هاتفي على الرقم المسجل، أو تذكرة من مديره) لمنع هجمات **الهندسة الاجتماعية** (`Social Engineering`).'
          ]
        },
        {
          heading: 'العمليات الثلاث داخل ADUC',
          bullets: [
            '`Unlock Account`: افتح خصائص الحساب ← تبويب `Account` ← ضع علامة على `Unlock account` إن كان `Locked out`.',
            '`Reset Password`: اضغط بالزر الأيمن ← `Reset Password` ← أدخل كلمة مرور مؤقتة قوية ← فعّل خيار **`User must change password at next logon`**.',
            '`Disable Account` (عند الاستقالة/الإنهاء): **لا تحذف الحساب أبداً (`Delete`)** لأنه مرتبط بسجلات وملفات وصلاحيات (`SID`). بدلاً من ذلك قم بـ `Disable`، وانقله إلى `OU=Disabled_Users`، وأزل المجموعات الحساسة، وغيّر كلمة المرور.'
          ]
        }
      ],
      mistakes: [
        'إعطاء كلمة مرور مؤقتة عبر الهاتف دون التحقق من هوية المتصل.',
        'حذف حساب موظف مستقيل بدلاً من تعطيله `Disable` مما يكسر مراجعة السجلات والملكية.',
        'نسيان تفعيل `User must change password at next logon` بعد إعادة التعيين.'
      ],
      userScript: 'بالتأكيد أساعدك في فتح حسابك الآن. لأغراض الأمان فقط، هل يمكنك تأكيد رقمك الوظيفي والرقم المسجل لديك؟ بعد التحقق سأزيل القفل فوراً، وإذا استمر القفل سنراجع معاً إذا كان هناك جهاز أو هاتف قديم ما زال يحفظ كلمة المرور القديمة.',
      checklist: [
        'طبّق عملياً في مختبرك: قفل حساب تجريبي ثم فتحه عبر `ADUC`.',
        'نفّذ `Reset Password` مع تفعيل خيار تغيير كلمة المرور عند الدخول القادم.',
        'حل تذكرة الحساب المقفل رقم `T-03` في محاكي التذاكر.'
      ]
    }
  ]
});
