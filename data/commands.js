window.HD_DATA = window.HD_DATA || {};
window.HD_DATA.commands = [
  {
    id: 'cmd-1',
    category: 'Windows',
    command: 'sfc /scannow',
    title: 'فحص وإصلاح ملفات نظام Windows التالفة',
    summary: 'يفحص جميع ملفات النظام المحمية ويستبدل النسخ التالفة من المخزن المحلي Component Store.',
    flags: [
      { flag: '/scannow', desc: 'يبدأ الفحص الفوري ويحاول إصلاح أي ملفات تالفة تلقائياً.' },
      { flag: '/verifyonly', desc: 'يفحص فقط دون تنفيذ أي إصلاح.' }
    ],
    output: 'C:\\Windows\\System32> sfc /scannow\n\nBeginning system scan.  This process will take some time.\nBeginning verification phase of system scan.\nVerification 100% complete.\n\nWindows Resource Protection found corrupt files and successfully repaired them.'
  },
  {
    id: 'cmd-2',
    category: 'Windows',
    command: 'DISM /Online /Cleanup-Image /RestoreHealth',
    title: 'إصلاح صورة Windows وComponent Store',
    summary: 'يُشغّل قبل `sfc /scannow` لإصلاح المخزن الذي يعتمد عليه SFC في استعادة الملفات السليمة.',
    flags: [
      { flag: '/Online', desc: 'يستهدف نظام التشغيل العامل حالياً.' },
      { flag: '/CheckHealth', desc: 'فحص سريع للتحقق إن كان المخزن معلّماً كتالف.' },
      { flag: '/RestoreHealth', desc: 'يصلح المخزن باستخدام Windows Update أو مصدر محدد.' }
    ],
    output: 'C:\\Windows\\System32> DISM /Online /Cleanup-Image /RestoreHealth\n\nDeployment Image Servicing and Management tool\nVersion: 10.0.22621.1\n\n[==========================100.0%==========================]\nThe restore operation completed successfully.\nThe operation completed successfully.'
  },
  {
    id: 'cmd-3',
    category: 'Windows',
    command: 'chkdsk C: /f /r',
    title: 'فحص وإصلاح أخطاء القرص والقطاعات التالفة',
    summary: 'يفحص سلامة نظام الملفات والقطاعات الفيزيائية على القرص الصلب.',
    flags: [
      { flag: 'C:', desc: 'حرف القسم المراد فحصه.' },
      { flag: '/f', desc: 'إصلاح أخطاء نظام الملفات (يجدول الفحص بعد إعادة التشغيل لقرص النظام).' },
      { flag: '/r', desc: 'البحث عن القطاعات التالفة Bad Sectors ومحاولة استرداد البيانات القابلة للقراءة.' }
    ],
    output: 'C:\\Windows\\System32> chkdsk C: /f\nThe type of the file system is NTFS.\nCannot lock current drive.\n\nChkdsk cannot run because the volume is in use by another\nprocess. Would you like to schedule this volume to be\nchecked the next time the system restarts? (Y/N)'
  },
  {
    id: 'cmd-4',
    category: 'Windows',
    command: 'net stop spooler && del /Q /F /S C:\\Windows\\System32\\spool\\PRINTERS\\*.* && net start spooler',
    title: 'تنظيف طابور الطباعة العالق (Print Spooler)',
    summary: 'أسرع حل قياسي لإزالة المهام العالقة وإعادة تشغيل خدمة الطباعة في Windows.',
    flags: [
      { flag: 'net stop spooler', desc: 'يوقف خدمة Print Spooler لفك القفل عن الملفات المؤقتة.' },
      { flag: '/Q /F /S', desc: 'حذف صامت (/Q)، إجباري للملفات للقراءة فقط (/F)، شامل للمجلدات الفرعية (/S).' },
      { flag: 'net start spooler', desc: 'يعيد تشغيل الخدمة بحالة نظيفة.' }
    ],
    output: 'The Print Spooler service is stopping.\nThe Print Spooler service was stopped successfully.\n\nDeleted file - C:\\Windows\\System32\\spool\\PRINTERS\\00012.SPL\nDeleted file - C:\\Windows\\System32\\spool\\PRINTERS\\00012.SHD\n\nThe Print Spooler service is starting.\nThe Print Spooler service was started successfully.'
  },
  {
    id: 'cmd-5',
    category: 'Windows',
    command: 'gpupdate /force',
    title: 'فرض تحديث سياسات المجموعة (Group Policy)',
    summary: 'يجبر جهاز Windows على إعادة تطبيق جميع سياسات الكمبيوتر والمستخدم من Domain Controller.',
    flags: [
      { flag: '/force', desc: 'يعيد تطبيق كل السياسات وليس فقط التي تغيرت.' },
      { flag: '/target:computer', desc: 'يحدث سياسات الجهاز فقط.' },
      { flag: '/target:user', desc: 'يحدث سياسات المستخدم فقط.' }
    ],
    output: 'C:\\> gpupdate /force\nUpdating policy...\n\nComputer Policy update has completed successfully.\nUser Policy update has completed successfully.'
  },
  {
    id: 'cmd-6',
    category: 'Windows',
    command: 'gpresult /r',
    title: 'عرض تقرير Group Policy المطبقة حالياً',
    summary: 'أداة التحقق الأولى عندما لا تظهر سياسة GPO متوقعة لدى المستخدم أو الجهاز.',
    flags: [
      { flag: '/r', desc: 'يعرض ملخص السياسات المطبقة في نافذة الأوامر.' },
      { flag: '/h report.html', desc: 'يصدّر تقريراً تفصيلياً كاملاً بصيغة HTML.' },
      { flag: '/scope computer', desc: 'يعرض نطاق الكمبيوتر فقط.' }
    ],
    output: 'C:\\> gpresult /r\nUSER SETTINGS\n--------------\n    Applied Group Policy Objects\n    -----------------------------\n        GPO-Map-Shared-Drives\n        GPO-Screen-Lock-10Min\n        Default Domain Policy'
  },
  {
    id: 'cmd-7',
    category: 'Windows',
    command: 'outlook.exe /safe',
    title: 'تشغيل Outlook في الوضع الآمن',
    summary: 'يفتح Outlook مع تعطيل جميع الإضافات (Add-ins) لتشخيص أسباب التجمد أو الانهيار عند الفتح.',
    flags: [
      { flag: '/safe', desc: 'يعطّل الإضافات وفتح شاشة اختيار الملف التعريفي.' },
      { flag: '/resetnavpane', desc: 'يعيد تعيين جزء التنقل في Outlook إذا كان تالفاً.' }
    ],
    output: 'Run (Win + R): outlook.exe /safe\n-> Opens Choose Profile dialog -> Outlook starts with Add-ins disabled.'
  },
  {
    id: 'cmd-8',
    category: 'Windows',
    command: '%localappdata%\\Microsoft\\OneDrive\\onedrive.exe /reset',
    title: 'إعادة ضبط مزامنة OneDrive بأمان',
    summary: 'يحل معظم مشاكل تعليق المزامنة دون حذف أي ملفات محلية أو سحابية.',
    flags: [
      { flag: '/reset', desc: 'يوقف OneDrive ويعيد تهيئة حالة المزامنة المحلية فقط.' }
    ],
    output: 'Run (Win + R): %localappdata%\\Microsoft\\OneDrive\\onedrive.exe /reset\n-> Wait 1-2 minutes. If icon does not reappear, run onedrive.exe manually.'
  },
  {
    id: 'cmd-9',
    category: 'Windows',
    command: 'whoami /all',
    title: 'عرض هوية المستخدم الحالي ومجموعاته وصلاحياته',
    summary: 'مفيد جداً عند تشخيص أخطاء Access Denied لمعرفة المجموعات الفعلية في الجلسة الحالية.',
    flags: [
      { flag: '/all', desc: 'يعرض اسم المستخدم والـ SID والمجموعات والامتيازات Privileges.' },
      { flag: '/groups', desc: 'يعرض المجموعات الأمنية فقط.' }
    ],
    output: 'C:\\> whoami /groups\nGROUP NAME                           TYPE             SID\nLAB\\Domain Users                     Group            S-1-5-21-...-513\nLAB\\SG-Finance-RW                    Group            S-1-5-21-...-1104'
  },
  {
    id: 'cmd-10',
    category: 'Network',
    command: 'ipconfig /all',
    title: 'عرض تفاصيل إعدادات الشبكة الكاملة',
    summary: 'الأداة الأساسية الأولى لرؤية IP وSubnet Mask وGateway وDHCP وDNS وعنوان MAC.',
    flags: [
      { flag: '/all', desc: 'يعرض التفاصيل الكاملة لكل محول شبكة.' },
      { flag: '/release', desc: 'يتخلى عن عنوان IP الحالي المأخوذ من DHCP.' },
      { flag: '/renew', desc: 'يطلب عنوان IP جديداً من خادم DHCP.' },
      { flag: '/flushdns', desc: 'يمسح ذاكرة DNS المؤقتة على الجهاز.' }
    ],
    output: 'Ethernet adapter Ethernet0:\n   DHCP Enabled. . . . . . . . . . . : Yes\n   IPv4 Address. . . . . . . . . . . : 192.168.10.42(Preferred)\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : 192.168.10.1\n   DHCP Server . . . . . . . . . . . : 192.168.10.10\n   DNS Servers . . . . . . . . . . . : 192.168.10.10'
  },
  {
    id: 'cmd-11',
    category: 'Network',
    command: 'ipconfig /flushdns',
    title: 'مسح ذاكرة DNS المؤقتة',
    summary: 'يُستخدم عند تغيير عنوان IP لموقع أو خادم داخلي مع بقاء الجهاز يتصل بالعنوان القديم.',
    flags: [
      { flag: '/flushdns', desc: 'يحذف جميع السجلات المخزنة مؤقتاً في DNS Resolver Cache.' }
    ],
    output: 'C:\\> ipconfig /flushdns\n\nWindows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache.'
  },
  {
    id: 'cmd-12',
    category: 'Network',
    command: 'ping -n 4 8.8.8.8',
    title: 'اختبار الاتصال وفقدان الحزم (ICMP)',
    summary: 'يتحقق من الوصول الشبكي وزمن الاستجابة (Latency) بين جهازك ووجهة محددة.',
    flags: [
      { flag: '-n 4', desc: 'عدد الحزم المرسلة (في Windows الافتراضي 4).' },
      { flag: '-t', desc: 'إرسال مستمر حتى تضغط Ctrl + C لمراقبة التقطع.' },
      { flag: '-a', desc: 'محاولة إظهار اسم الجهاز من عنوان IP.' }
    ],
    output: 'Pinging 8.8.8.8 with 32 bytes of data:\nReply from 8.8.8.8: bytes=32 time=14ms TTL=118\nReply from 8.8.8.8: bytes=32 time=13ms TTL=118\nReply from 8.8.8.8: bytes=32 time=14ms TTL=118\nReply from 8.8.8.8: bytes=32 time=15ms TTL=118\n\nPing statistics for 8.8.8.8:\n    Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)'
  },
  {
    id: 'cmd-13',
    category: 'Network',
    command: 'tracert -d 8.8.8.8',
    title: 'تتبع مسار الحزم عبر الشبكة (Hops)',
    summary: 'يُظهر كل راوتر تمر به الحزمة لتحديد مكان الانقطاع أو البطء داخل الشركة أم لدى مزود الخدمة.',
    flags: [
      { flag: '-d', desc: 'يتجنب حل أسماء النطاقات لكل قفزة لتسريع الإخراج.' },
      { flag: '-h 15', desc: 'تحديد أقصى عدد من القفزات (الافتراضي 30).' }
    ],
    output: 'Tracing route to 8.8.8.8 over a maximum of 30 hops\n  1     1 ms     1 ms     1 ms  192.168.10.1\n  2     9 ms     8 ms     9 ms  10.20.0.1\n  3    14 ms    13 ms    14 ms  8.8.8.8\nTrace complete.'
  },
  {
    id: 'cmd-14',
    category: 'Network',
    command: 'nslookup google.com 8.8.8.8',
    title: 'اختبار حل أسماء النطاقات (DNS)',
    summary: 'يتحقق من قدرة خادم DNS محدد على ترجمة اسم النطاق إلى عنوان IP.',
    flags: [
      { flag: 'google.com', desc: 'اسم النطاق المراد الاستعلام عنه.' },
      { flag: '8.8.8.8', desc: 'خادم DNS بديل للمقارنة مع خادم الشركة الافتراضي.' }
    ],
    output: 'Server:  dns.google\nAddress:  8.8.8.8\n\nNon-authoritative answer:\nName:    google.com\nAddress:  142.250.185.46'
  },
  {
    id: 'cmd-15',
    category: 'Network',
    command: 'netstat -ano',
    title: 'عرض الاتصالات النشطة والمنافذ المفتوحة',
    summary: 'يوضح البرامج التي تستمع على منافذ محددة (مثل 443 أو 3389) مع رقم العملية PID.',
    flags: [
      { flag: '-a', desc: 'عرض جميع الاتصالات والمنافذ في حالة LISTENING.' },
      { flag: '-n', desc: 'عرض العناوين والمنافذ كأرقام دون انتظار حل الأسماء.' },
      { flag: '-o', desc: 'إظهار معرف العملية (PID) لربطه بـ Task Manager.' }
    ],
    output: 'Proto  Local Address          Foreign Address        State           PID\nTCP    0.0.0.0:3389           0.0.0.0:0              LISTENING       1412\nTCP    192.168.10.42:51234    52.96.165.130:443      ESTABLISHED     8240'
  },
  {
    id: 'cmd-16',
    category: 'Network',
    command: 'arp -a',
    title: 'عرض جدول عناوين MAC المرتبطة بـ IP محلياً',
    summary: 'مفيد للتحقق من وجود جهاز في نفس الشبكة المحلية أو اكتشاف IP Conflict.',
    flags: [
      { flag: '-a', desc: 'يعرض جميع الإدخالات المخزنة في ARP Cache.' }
    ],
    output: 'Interface: 192.168.10.42 --- 0x4\n  Internet Address      Physical Address      Type\n  192.168.10.1          00-1a-2b-3c-4d-5e     dynamic\n  192.168.10.50         a4-5e-60-c1-22-9f     dynamic'
  },
  {
    id: 'cmd-17',
    category: 'PowerShell',
    command: 'Get-ADUser -Identity ahmad.ali -Properties LockedOut, Enabled, PasswordLastSet',
    title: 'فحص حالة حساب مستخدم في Active Directory',
    summary: 'يظهر فوراً إن كان الحساب معطّلاً أو مقفلاً ومتى تغيرت كلمة مروره آخر مرة.',
    flags: [
      { flag: '-Identity', desc: 'اسم المستخدم (SamAccountName).' },
      { flag: '-Properties', desc: 'الخصائص الإضافية المطلوبة لأنها لا تظهر افتراضياً.' }
    ],
    output: 'Enabled           : True\nLockedOut         : True\nName              : Ahmad Ali\nPasswordLastSet   : 2026-10-12 09:14:22 AM\nSamAccountName    : ahmad.ali'
  },
  {
    id: 'cmd-18',
    category: 'PowerShell',
    command: 'Search-ADAccount -LockedOut | Unlock-ADAccount',
    title: 'البحث عن الحسابات المقفلة وفتحها',
    summary: 'يمكن استخدام `Search-ADAccount -LockedOut` وحده للعرض أو مع `Unlock-ADAccount` لفتح حساب محدد بعد التحقق.',
    flags: [
      { flag: '-LockedOut', desc: 'يصفّي الحسابات المقفلة حالياً فقط.' },
      { flag: '-WhatIf', desc: 'يُفضل إضافته لمعاينة ما سيتغير قبل التنفيذ الفعلي.' }
    ],
    output: 'PS C:\\> Search-ADAccount -LockedOut | Select-Object Name, SamAccountName\n\nName         SamAccountName\n----         --------------\nAhmad Ali    ahmad.ali\n\nPS C:\\> Unlock-ADAccount -Identity ahmad.ali'
  },
  {
    id: 'cmd-19',
    category: 'PowerShell',
    command: 'Get-Service -Name Spooler',
    title: 'فحص حالة خدمة Windows',
    summary: 'يعرفك بسرعة إن كانت خدمة مثل Spooler أو W32Time تعمل أم متوقفة.',
    flags: [
      { flag: '-Name', desc: 'اسم الخدمة البرمجي (يدعم * للبحث الجزئي).' },
      { flag: '-ComputerName', desc: 'فحص الخدمة على جهاز بعيد ضمن الدومين.' }
    ],
    output: 'Status   Name               DisplayName\n------   ----               -----------\nStopped  Spooler            Print Spooler'
  },
  {
    id: 'cmd-20',
    category: 'PowerShell',
    command: 'Restart-Service -Name Spooler -Force',
    title: 'إعادة تشغيل خدمة متوقفة أو متجمدة',
    summary: 'يعيد تشغيل خدمة Print Spooler أو أي خدمة أخرى حتى إن كانت لها خدمات معتمدة عليها.',
    flags: [
      { flag: '-Name', desc: 'اسم الخدمة المراد إعادة تشغيلها.' },
      { flag: '-Force', desc: 'إعادة التشغيل مع الخدمات التابعة لها دون مطالبة تأكيد.' }
    ],
    output: 'PS C:\\> Restart-Service -Name Spooler -Force\nPS C:\\> (Get-Service -Name Spooler).Status\nRunning'
  },
  {
    id: 'cmd-21',
    category: 'PowerShell',
    command: 'Test-NetConnection -ComputerName 192.168.10.20 -Port 3389',
    title: 'اختبار منفذ TCP محدد والوصول الشبكي',
    summary: 'الأداة الذهبية في PowerShell للتحقق مما إذا كان منفذ RDP (3389) أو SMB (445) أو HTTPS (443) مفتوحاً.',
    flags: [
      { flag: '-ComputerName', desc: 'اسم الخادم أو عنوان IP الهدف.' },
      { flag: '-Port', desc: 'رقم منفذ TCP المراد اختباره.' }
    ],
    output: 'ComputerName     : 192.168.10.20\nRemoteAddress    : 192.168.10.20\nRemotePort       : 3389\nInterfaceAlias   : Ethernet0\nSourceAddress    : 192.168.10.42\nTcpTestSucceeded : True'
  },
  {
    id: 'cmd-22',
    category: 'PowerShell',
    command: 'Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, Size',
    title: 'فحص نوع وحالة صحة الأقراص الصلبة',
    summary: 'يعرض سريعاً ما إذا كان القرص HDD أم SSD وحالته الصحية (Healthy / Warning).',
    flags: [
      { flag: 'Select-Object', desc: 'يحدد الأعمدة الواضحة المطلوبة فقط.' }
    ],
    output: 'FriendlyName         MediaType HealthStatus          Size\n------------         --------- ------------          ----\nSamsung SSD 980 PRO  SSD       Healthy      1000204886016'
  },
  {
    id: 'cmd-23',
    category: 'PowerShell',
    command: 'Get-NetFirewallProfile | Select-Object Name, Enabled',
    title: 'فحص حالة جدار الحماية (Domain / Private / Public)',
    summary: 'يعرفك أي ملفات Windows Defender Firewall مفعّلة على الجهاز.',
    flags: [
      { flag: 'Get-NetConnectionProfile', desc: 'أمر مكمل يوضح نوع الشبكة الحالية المتصل بها الجهاز.' }
    ],
    output: 'Name    Enabled\n----    -------\nDomain     True\nPrivate    True\nPublic     True'
  },
  {
    id: 'cmd-24',
    category: 'PowerShell',
    command: 'Get-MpComputerStatus | Select-Object AntivirusEnabled, RealTimeProtectionEnabled',
    title: 'التحقق من حالة Windows Defender والحماية الفورية',
    summary: 'يؤكد أن مضاد الفيروسات مفعّل وأن التواقيع محدثة على جهاز المستخدم.',
    flags: [
      { flag: 'Update-MpSignature', desc: 'تحديث تعريفات الفيروسات يدوياً.' },
      { flag: 'Start-MpScan -ScanType QuickScan', desc: 'بدء فحص سريع للأمان.' }
    ],
    output: 'AntivirusEnabled RealTimeProtectionEnabled\n---------------- -------------------------\n            True                      True'
  }
];
