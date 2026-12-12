
(function(){
S.cfg=S.cfg||{lang:"ar"};S.photos=S.photos||{};
var EN={"سمات التطبيق":"App themes","خلفية التطبيق":"App background","أبيض":"White","أسود":"Black","أخضر":"Green","لون خلفية مخصص":"Custom background color","كشف الرواتب":"Payroll","إدخال":"Data Entry","الأرشيف":"Archive","الموظفين":"Employees","الإعدادات":"Settings","اسم العامل":"Worker name","التاريخ":"Date","الراتب الأساسي (درهم)":"Base salary (AED)","السلف (درهم)":"Advance (AED)","تاريخ السلفة":"Advance date","الغياب (أيام)":"Absence (days)","استلمت الراتب؟":"Salary received?","نعم":"Yes","لا":"No","المجموع بعد خصم السلف والغياب":"Total after advance & absence deductions","📥 حفظ في الأرشيف":"📥 Save to archive","عدد القيود":"Entries","إجمالي الراتب الأساسي":"Total base salary","مجموع السلف":"Total advances","مجموع الراتب بعد الخصم":"Total net salary","تم استلامه":"Received","المتبقي (لم يُستلم)":"Remaining (not received)","📊 حفظ إكسل":"📊 Save Excel","📄 حفظ PDF":"📄 Save PDF","العامل":"Worker","الراتب الأساسي":"Base salary","السلف":"Advance","الغياب":"Absence","المجموع بعد الخصم":"Net total","الحالة":"Status","الإجمالي":"Total","لا توجد قيود":"No entries","قيد":"Entry","تم الاستلام":"Received","لم يُستلم":"Not received","حذف":"Delete","إضافة موظف جديد":"Add new employee","إضافة":"Add","لا يوجد موظفين، أضف أول موظف":"No employees yet, add the first one","اسم الشركة":"Company name","البيانات بتتحفظ في المتصفح اللي بتستخدمه.":"Data is saved in the browser you use.","— اختار —":"— Select —","— بدون سلف —":"— No advance —","— بدون غياب —":"— No absence —","اكتب اسم العامل أو اختاره":"Type or pick a worker name","🔍 ابحث باسم العامل":"🔍 Search by worker name","اكتب اسم الموظف":"Enter employee name","اكتب اسم العامل":"Enter the worker name","اختار الراتب الأساسي":"Select the base salary","الأرشيف امتلأ":"Archive is full","تم الحفظ في الأرشيف ✓":"Saved to archive ✓","الموظف موجود بالفعل":"Employee already exists","تمت إضافة الموظف ✓":"Employee added ✓","الأرشيف فاضي":"Archive is empty","تم الحفظ ✓":"Saved ✓","تم الإلغاء":"Cancelled","تعذر الحفظ":"Could not save","الحفظ غير متاح هنا":"Saving is not available here","اللغة":"Language","شعار التطبيق":"App logo","رفع شعار":"Upload logo","إعادة ضبط":"Reset","ألوان التطبيق":"App colors","اللون الأساسي":"Primary color","لون الهامش (الخلفية)":"Margin (background) color","الخط":"Font","النظام":"System","📷 صورة":"📷 Photo","الشعار بيظهر جوه التطبيق، وأيقونة الشاشة الرئيسية بتتغير من إعدادات الجهاز.":"The logo shows inside the app. The home-screen icon is set by your device.","صورة العامل بتتحفظ في المتصفح، وبتظهر في تبويب الموظفين والأرشيف.":"Worker photos are saved in the browser and show in Employees and Archive."};
EN["📤 مشاركة"]="📤 Share";EN["مشاركة الأرشيف"]="Share archive";EN["📊 حفظ ملف الإكسل أو مشاركته"]="📊 Share Excel file";EN["📄 حفظ ملف PDF أو مشاركته"]="📄 Share PDF file";EN["💬 مشاركة ملخص نصي (واتساب / ماسنجر)"]="💬 Share text summary (WhatsApp / Messenger)";EN["إلغاء"]="Cancel";EN["تمت المشاركة ✓"]="Shared ✓";EN["افتح الملف من التنزيلات وانقله إلى مجلد الرواتب في تطبيق الملفات"]="Direct sharing is not available here. The file will be saved and you can share it from your device's share menu.";EN["تم نسخ الملخص، الصقه في المحادثة"]="Summary copied, paste it into the chat";
EN["خصم اليوم (درهم)"]="Daily deduction (AED)";EN["خصم اليوم (د.إ)"]="Daily deduction (AED)";EN["خصم اليوم (AED)"]="Daily deduction (AED)";EN["— افتراضي (الراتب ÷ 30) —"]="— Default (salary ÷ 30) —";
EN["نص يوم"]="Half a day";EN["يوم"]="One day";
EN["الآلة الحاسبة"]="Calculator";EN["خطأ"]="Error";
EN["معاينة ملف الإكسل"]="Excel preview";EN["أرشيف الرواتب"]="Payroll archive";EN["تفاصيل القيود"]="Entry details";EN["خصم الغياب (درهم)"]="Absence deduction (AED)";EN["المجموع بعد الخصم (درهم)"]="Net total (AED)";EN["💾 حفظ"]="💾 Save";EN["إغلاق"]="Close";EN["مجموع الراتب بعد خصم السلف والغياب"]="Total salary after advance & absence deductions";EN["مجموع الراتب المستلم"]="Total salary received";EN["مجموع الراتب المتبقي (لم يُستلم)"]="Total salary remaining (not received)";
EN["🔍 ابحث (اسم، تاريخ، مبلغ، مستلم…)"]="🔍 Search (name, date, amount, received…)";EN["لا توجد نتائج"]="No results";
EN["لا توجد نتائج للبحث"]="No results for this search";
Object.assign(EN,{
"ملخص الموظف":"Employee summary","عدد الكشوف":"Number of records","أيام الغياب":"Absence days","ملخص الراتب":"Salary summary","إجمالي السلف":"Total advances","خصم الغياب":"Absence deduction","المستلم":"Received","المتبقي غير المستلم":"Unpaid balance","سجل الكشوف":"Payroll records","كشف بتاريخ ":"Statement dated ","لم يتم الاستلام":"Not received","السلفة":"Advance","تاريخ السلفة":"Advance date","الغياب":"Absence","المجموع":"Total","حذف الموظف من القائمة":"Remove employee from list","هل تريد حذف الموظف من القائمة؟ لن يتم حذف كشوفه المحفوظة.":"Do you want to remove this employee from the list? Their saved statements will not be deleted.","▦ QR العامل":"▦ Employee QR","📄 كشوف PDF":"📄 PDF statements","تعذر تشغيل ميزة QR في هذه الصفحة. أغلق التطبيق وافتح الرابط من جديد، وإذا استمرت المشكلة أرسل لي هذه الرسالة.":"The QR feature could not start on this page. Close the app and reopen the link. If the issue continues, send me this message.","أرشيف PDF لم يجهز بعد. حدّث الصفحة وحاول مرة أخرى.":"The PDF archive is not ready yet. Refresh the page and try again.","تم إلغاء الحفظ":"Save cancelled","تعذر تجهيز الملف. جرّب «مشاركة الأرشيف» ثم «حفظ في الملفات».":"Could not prepare the file. Try Share archive, then Save to Files.","تم تجهيز ملف متوافق للتنزيل. افتح «الملفات» ثم «التنزيلات».":"A compatible file is ready to download. Open Files, then Downloads.","تعذر تنزيل الملف من المتصفح. استخدم «مشاركة الأرشيف».":"Could not download the file from the browser. Use Share archive.","تم حفظ الملف ✓":"File saved ✓","الأرشيف فاضي":"Archive is empty","مكتبة الإكسل لم تُحمّل":"The Excel library did not load","أرشيف الرواتب —":"Payroll archive —","تاريخ التقرير:":"Report date:","بحث:":"Search:","صفحة":"Page","القيود":"Entries","عدد العمال:":"Number of employees:","عدد القيود:":"Number of entries:","إجمالي الراتب الأساسي:":"Total base salary:","مجموع السلف:":"Total advances:","مجموع الراتب بعد خصم السلف والغياب:":"Total salary after advance and absence deductions:","مجموع الراتب المستلم:":"Total salary received:","مجموع الراتب المتبقي (لم يُستلم):":"Total remaining salary (not received):","مكتبة الـPDF لم تُحمّل":"The PDF library did not load","جاري تجهيز الـPDF…":"Preparing PDF…","تعذر تجهيز الـPDF":"Could not prepare PDF","الأرشيف امتلأ":"The archive is full","تم الحفظ في الأرشيف ✓":"Saved to archive ✓","الموظف موجود بالفعل":"Employee already exists","تمت إضافة الموظف ✓":"Employee added ✓","اكتب اسم العامل":"Enter worker name","اختار —":"— Select —","بدون سلف —":"— No advance —","بدون غياب —":"— No absence —","نص يوم":"Half day","افتراضي (الراتب ÷ 30) —":"Default (salary ÷ 30) —","ابحث باسم العامل":"Search by worker name","تم الحفظ ✓":"Saved ✓","تعذر الحفظ":"Could not save","الحفظ غير متاح هنا":"Saving is not available here","اللغة والخط":"Language & font","العربية":"Arabic","English":"English","الإعدادات":"Settings","مشاركة الأرشيف":"Share archive","حفظ ملف الإكسل أو مشاركته":"Save or share Excel file","حفظ ملف PDF أو مشاركته":"Save or share PDF file","مشاركة ملخص نصي (واتساب / ماسنجر)":"Share text summary (WhatsApp / Messenger)","إلغاء":"Cancel","تمت المشاركة ✓":"Shared ✓","افتح الملف من التنزيلات وانقله إلى مجلد الرواتب في تطبيق الملفات":"Open the file from Downloads and move it to the Payroll folder in Files.","تم نسخ الملخص، الصقه في المحادثة":"Summary copied. Paste it into the conversation.","الآلة الحاسبة":"Calculator","خطأ":"Error","حرّك رمز القفل":"Move the lock icon","كلمة المرور":"Password","كلمة المرور غير صحيحة.":"Incorrect password.","تعذر التحقق من كلمة المرور على هذا المتصفح.":"Could not verify the password in this browser.","تعذر تسجيل Service Worker":"Could not register the service worker","مكتبة QR غير مكتملة":"The QR library is incomplete","تعذر تحميل مكتبة QR":"Could not load the QR library","تعذر تحميل أداة إنشاء الباركود. تأكد من اتصال الإنترنت ثم اضغط QR العامل مرة أخرى.":"Could not load the QR generator. Check your internet connection and tap Employee QR again.","أدخل كلمة مرور التطبيق لعرض بيانات العامل.":"Enter the app password to view the employee's data.","لا توجد كلمة مرور محفوظة بعد. أنشئ كلمة مرور من ٦ أحرف على الأقل لحماية عرض كشوف العامل.":"No password is set yet. Create a password of at least 6 characters to protect employee statements.","عرض البيانات":"View data","حفظ كلمة المرور وفتح الحساب":"Save password and open account","حماية حساب ":"Protect account ","كلمة المرور لازم تكون ٦ أحرف على الأقل.":"Password must be at least 6 characters.","تعذر التحقق من كلمة المرور.":"Could not verify the password.","تأكيد كلمة المرور غير مطابق.":"Password confirmation does not match.","تعذر إعداد كلمة المرور.":"Could not set the password.","مستلم":"Received","غير مستلم":"Not received","كشف حساب العامل: ":"Employee statement: ","مكتبة PDF لم تُحمّل. اتصل بالإنترنت ثم حاول مرة أخرى.":"The PDF library did not load. Connect to the internet and try again.","تاريخ إصدار الكشف: ":"Statement issue date: ","الراتب الأساسي: ":"Base salary: ","يوم | خصم الغياب: ":"days | Absence deduction: ","المتبقي:":"Remaining:","الراتب":"Salary","الصافي":"Net","تم إنشاء هذا الكشف من تطبيق كشف الرواتب.":"This statement was generated by the Payroll app.","كشف-":"Statement-","تم إنشاء كشف PDF جديد وحفظه في أرشيف العامل على هذا الجهاز ✓":"A new PDF statement was created and saved in this employee's archive on this device ✓","تعذر إنشاء ملف PDF.":"Could not create the PDF file.","جاري تحميل الكشوف المحفوظة…":"Loading saved statements…","لا توجد كشوف PDF محفوظة لهذا العامل حتى الآن.":"There are no saved PDF statements for this employee yet.","حفظ / فتح PDF":"Save / open PDF","تعذر قراءة أرشيف PDF.":"Could not read the PDF archive.","حجم بيانات العامل أكبر من سعة باركود واحد. قلّل عدد القيود أو استخدم كشفًا مختصرًا.":"The employee data is too large for one QR code. Reduce the number of entries or use a shorter statement.","تعذر تجهيز الباركود. تحقق من اتصال الإنترنت.":"Could not create the QR code. Check your internet connection.","المتصفح لا يدعم فك ضغط بيانات الباركود. افتح الرابط في إصدار حديث من Safari أو Chrome.":"This browser cannot decompress QR data. Open the link in a recent version of Safari or Chrome.","صيغة الباركود غير معروفة.":"Unknown QR code format.","بيانات الباركود غير مكتملة.":"QR code data is incomplete.","تعذر قراءة بيانات الباركود.":"Could not read the QR code data.","يمكنك إغلاق علامة تبويب المتصفح للعودة.":"You can close this browser tab to return.","لم يتم العثور على العامل في بيانات هذا المتصفح. افتح التطبيق من نفس الموبايل الذي يحتوي على بيانات الرواتب.":"This employee was not found in this browser's data. Open the app on the same phone that contains the payroll data.","نسخة احتياطية من كشف الرواتب":"Payroll app backup","اختر Google Drive أو حفظ في الملفات.":"Choose Google Drive or Save to Files.","تم فتح قائمة المشاركة. اختر Google Drive لحفظ النسخة، أو «حفظ في الملفات».":"The share menu is open. Choose Google Drive to save the backup, or Save to Files.","تم إلغاء المشاركة.":"Sharing cancelled.","تم تجهيز ملف النسخة الاحتياطية. اختر Google Drive من قائمة المشاركة، أو احفظه في «الملفات».":"The backup file is ready. Choose Google Drive from the share menu, or save it to Files.","جاري تجهيز بيانات التطبيق وكشوف PDF…":"Preparing app data and PDF statements…","تعذر إنشاء النسخة الاحتياطية: ":"Could not create the backup: ","خطأ غير معروف":"Unknown error","تعذرت استعادة كشوف PDF":"Could not restore PDF statements","جاري فحص ملف النسخة الاحتياطية…":"Checking the backup file…","الملف غير صالح أو تالف.":"The file is invalid or corrupted.","هذا الملف ليس نسخة احتياطية صالحة من التطبيق.":"This file is not a valid app backup.","استعادة النسخة ستستبدل بيانات الرواتب والأرشيف الحالية على هذا الجهاز. هل تريد المتابعة؟":"Restoring this backup will replace the current payroll data and archive on this device. Do you want to continue?","تم إلغاء الاستعادة.":"Restore cancelled.","تعذر حفظ البيانات. قد تكون مساحة التخزين غير كافية.":"Could not save the data. Storage space may be insufficient.","تمت استعادة النسخة الاحتياطية بنجاح ✓":"Backup restored successfully ✓","تمت استعادة بيانات الرواتب، لكن تعذرت استعادة بعض كشوف PDF: ":"Payroll data was restored, but some PDF statements could not be restored: ","تعذر قراءة الملف.":"Could not read the file.","هل لديك نسخة احتياطية؟":"Do you have a backup?","يبدو أن التطبيق لا يحتوي على بيانات محفوظة على هذا الجهاز. لو عندك نسخة سابقة في Google Drive أو «الملفات»، اختارها علشان نستعيد بيانات العمال والرواتب والأرشيف.":"It looks like this app has no saved data on this device. If you have a previous backup in Google Drive or Files, choose it to restore employees, payroll data, and the archive.","اختيار النسخة واستعادتها":"Choose and restore backup","ليس الآن":"Not now","لن يتم استبدال أي بيانات إلا بعد موافقتك.":"No data will be replaced without your confirmation.","معلومات التطبيق":"App information","حرحش — إدارة الرواتب":"HARHASH — Payroll Management","اسم التطبيق:":"App name:","رقم النسخة:":"Version:","تاريخ التحديث:":"Last updated:","27 نوفمبر 2026":"27 November 2026","نوع التطبيق:":"App type:","تطبيق ويب قابل للتثبيت على الهاتف":"Installable web app","اللغة:":"Language:","العربية، مع دعم الإنجليزية":"Arabic and English supported","العملة:":"Currency:","الدرهم الإماراتي":"UAE dirham",
"أحمد حرحش":"Ahmed Harhash","اسم المطوّر:":"Developer:","المنصات:":"Platforms:","iPhone وAndroid عبر المتصفحات الحديثة":"iPhone and Android through modern browsers","إنشاء باركود QR مشفّر ومحمي بكلمة مرور لبيانات العامل وقت إنشائه.":"Create an encrypted, password-protected QR code for the employee data as it exists at creation time.","بعد تعديل بيانات العامل، أنشئ باركودًا جديدًا ليعكس البيانات المحدّثة.":"After changing employee data, create a new QR code to reflect the updated information.","صورة العامل تظل محفوظة داخل التطبيق، ولا يتم تضمينها في بيانات الباركود.":"The employee photo remains saved in the app and is not included in QR data.","التوافق والعمل دون إنترنت":"Compatibility and offline use","يمكن فتح التطبيق على iPhone وAndroid باستخدام متصفح حديث يدعم تقنيات الويب المطلوبة.":"The app can be opened on iPhone and Android using a modern browser that supports the required web technologies.","يمكن استخدام التطبيق دون إنترنت بعد تحميله ونجاح حفظ ملفاته مؤقتًا على الجهاز؛ وقد تحتاج بعض الوظائف إلى اتصال بالإنترنت.":"The app can be used offline after it has loaded and its files have been cached successfully; some features may require an internet connection.","توافق Android مذكور كدعم تقني، ولم يُسجّل اختبار فعلي على جهاز Android حتى الآن.":"Android compatibility is based on technical support; no physical Android-device test has been recorded yet.","وظائف التطبيق":"App features","إدارة بيانات الموظفين وإضافة صورهم.":"Manage employee records and add photos.","تسجيل الراتب الأساسي والسلف وتاريخ السلفة.":"Record base salary, advances, and advance dates.","تسجيل أيام الغياب وخصمها حسب قيمة خصم اليوم.":"Record absence days and calculate deductions using the daily rate.","حساب المجموع بعد خصم السلف والغياب.":"Calculate net salary after advances and absence deductions.","تسجيل استلام الراتب ومتابعة المبالغ المتبقية.":"Record salary payments and track remaining balances.","حفظ سجلات الرواتب في الأرشيف والرجوع إليها.":"Save payroll records in the archive and review them later.","عرض ملخصات وإجماليات الرواتب والسلف.":"View payroll and advance summaries and totals.","تصدير الأرشيف إلى Excel وPDF ومشاركة الملفات.":"Export the archive to Excel and PDF and share files.","عرض كشوف PDF ورمز QR الخاص بالعامل عند توفره.":"View employee PDF statements and QR codes when available.","حفظ بيانات التطبيق على الجهاز واستخدام خيارات النسخ الاحتياطي والاستعادة المتاحة.":"Save app data on the device and use the available backup and restore options.","ملاحظة: احتفظ بنسخة احتياطية من بياناتك بشكل دوري، خاصة قبل تغيير الجهاز أو مسح بيانات المتصفح.":"Note: Back up your data regularly, especially before changing devices or clearing browser data.","مجموع الراتب بعد الخصم:":"Total net salary:","المستلم:":"Received:","المتبقي (لم يُستلم):":"Remaining (not received):","ملخص الرواتب":"Payroll summary","تم نسخ الملخص، الصقه في المحادثة":"Summary copied. Paste it into the chat.","تم فتح المشاركة. اختار «حفظ في الملفات» لحفظ نسخة Excel أو PDF.":"The share sheet opened. Choose Save to Files to save the Excel or PDF copy.","لو عايز تحفظه في مجلد الرواتب، اختار «حفظ في الملفات» ثم اختار المجلد":"To save it in the Payroll folder, choose Save to Files, then select the folder.","المشاركة المباشرة غير متاحة هنا، هنحفظ الملف وتقدر تشاركه من قايمة المشاركة في جهازك":"Direct sharing is unavailable here. The file will be saved, and you can share it from your device's share menu.","مكتبة PDF لم تُحمّل. اتصل بالإنترنت ثم حاول مرة أخرى.":"The PDF library did not load. Connect to the internet and try again.","لا توجد كشوف PDF محفوظة لهذا العامل حتى الآن.":"There are no saved PDF statements for this employee yet."
});
Object.assign(EN,{
"حماية التطبيق بكلمة مرور":"App password protection","أدخل كلمة المرور لفتح التطبيق":"Enter your password to unlock the app","دخول":"Unlock","إغلاق الصفحة":"Close page","حفظ / طباعة PDF":"Save / print PDF","حفظ صورة QR":"Save QR image","جاري تجهيز بيانات الباركود…":"Preparing QR data…","الباركود يحتوي على بيانات العامل وقت إنشائه. بعد أي تعديل، أنشئ باركودًا جديدًا وأرسل صورته للعامل.":"The QR code contains the employee data as it was when created. After any changes, create a new QR code and send its image to the employee.","كل من يمتلك صورة الباركود يستطيع قراءة البيانات الموجودة بداخله. لا تضعه في مكان عام.":"Anyone with the QR code image can read the data it contains. Do not post it publicly.","حجم بيانات العامل أكبر من سعة باركود واحد. قلّل عدد القيود أو استخدم كشفًا مختصرًا.":"Employee data exceeds the capacity of one QR code. Reduce the number of entries or use a shorter statement.","تعذر تجهيز الباركود. تحقق من اتصال الإنترنت.":"Could not generate the QR code. Check your internet connection.","المتصفح لا يدعم فك ضغط بيانات الباركود. افتح الرابط في إصدار حديث من Safari أو Chrome.":"This browser cannot decompress QR data. Open the link in a recent version of Safari or Chrome.","صيغة الباركود غير معروفة.":"Unknown QR code format.","بيانات الباركود غير مكتملة.":"QR code data is incomplete.","تعذر قراءة بيانات الباركود.":"Could not read QR code data.","يمكنك إغلاق علامة تبويب المتصفح للعودة.":"You can close this browser tab to return.","كشف حساب العامل":"Employee statement","كشف حساب الموظف":"Employee statement","اسم الموظف":"Employee name","الشركة:":"Company:","تاريخ إصدار الكشف:":"Statement date:","تاريخ إصدار الباركود:":"QR code date:","عدد القيود:":"Number of entries:","الراتب الأساسي:":"Base salary:","الراتب:":"Salary:","السلف:":"Advances:","تاريخ السلفة:":"Advance date:","الغياب:":"Absence:","خصم الغياب:":"Absence deduction:","المجموع بعد الخصم:":"Net total:","المستلم:":"Received:","المتبقي:":"Remaining:","تفاصيل القيود":"Entry details","إغلاق":"Close","أعد كتابة كلمة المرور":"Re-enter password","تأكيد كلمة المرور":"Confirm password","كلمة المرور غير متطابقة. حاول التأكيد مرة ثانية.":"Passwords do not match. Please confirm again.","تم تأكيد كلمة المرور وحفظها بنجاح.":"Password confirmed and saved successfully.","تعذر إعداد الحماية على هذا المتصفح.":"Could not enable protection in this browser.","كلمة المرور القديمة غير صحيحة.":"The old password is incorrect.","تم إلغاء كلمة المرور بنجاح.":"Password removed successfully.","تعذر إلغاء الحماية.":"Could not disable protection.","الحماية غير مفعّلة حاليًا.":"Protection is not currently enabled.","كلمة المرور القديمة":"Old password","أدخل كلمة المرور القديمة":"Enter the old password","تأكيد إلغاء كلمة المرور":"Confirm password removal","أدخل كلمة المرور القديمة في نفس المربع، ثم اضغط تأكيد إلغاء كلمة المرور.":"Enter the old password in the same field, then tap Confirm password removal.","مكتبة PDF لم تُحمّل. اتصل بالإنترنت ثم حاول مرة أخرى.":"The PDF library did not load. Connect to the internet and try again.","تعذر إنشاء ملف PDF.":"Could not create the PDF file.","جاري تحميل الكشوف المحفوظة…":"Loading saved statements…","لا توجد كشوف PDF محفوظة لهذا العامل حتى الآن.":"No PDF statements have been saved for this employee yet.","تعذر قراءة أرشيف PDF.":"Could not read the PDF archive.","جاري تجهيز الـPDF…":"Preparing PDF…","تعذر تجهيز الـPDF":"Could not prepare PDF","الملف غير صالح أو تالف.":"The file is invalid or corrupted.","هذا الملف ليس نسخة احتياطية صالحة من التطبيق.":"This is not a valid app backup file.","تعذر حفظ البيانات. قد تكون مساحة التخزين غير كافية.":"Could not save data. There may not be enough storage space.","تمت استعادة النسخة الاحتياطية بنجاح ✓":"Backup restored successfully ✓","تم إلغاء الاستعادة.":"Restore cancelled.","تعذر قراءة الملف.":"Could not read the file.","هل لديك نسخة احتياطية؟":"Do you have a backup?","اختيار النسخة واستعادتها":"Select and restore backup","ليس الآن":"Not now","لن يتم استبدال أي بيانات إلا بعد موافقتك.":"No data will be replaced without your confirmation."
});
Object.assign(EN,{
"🔍 ابحث (اسم، تاريخ، مبلغ، مستلم…)":"🔍 Search (name, date, amount, received…)",
"لم يستلم المتبقي":"Unpaid balance",
"مستلم تم استلام":"Received",
"النتائج:":"Results:",
"لا توجد نتائج":"No results",
"لا توجد كشوف مسجلة لهذا الموظف حتى الآن.":"There are no payroll records for this employee yet.",
"يوم":"Day(s)",
"كشف بتاريخ":"Statement dated",
"الرواتب - الراتب":"Payroll - Salary",
"اكتب كلمة مرور من ٦ أحرف على الأقل":"Enter a password of at least 6 characters",
"درهم":"AED",
"(خصم الغياب)":"(absence deduction)",
"تم استلام الراتب — السلف:":"Salary received — Advance:",
"— المبلغ:":"— Amount:",
"لم يتم استلام الراتب — السلف:":"Salary not received — Advance:",
"— المبلغ المتبقي:":"— Remaining amount:",
"تم استلام:":"Received:",
"درهم — لم يُستلم (المتبقي):":"AED — Not received (remaining):",
"درهم — السلف:":"AED — Advance:",
"الإجمالي":"Total",
"لا يوجد موظفين، أضف أول موظف":"No employees yet. Add the first employee.",
"لا توجد نتائج للبحث":"No results for this search",
"إدارة الرواتب":"Payroll Management"
});
Object.assign(EN,{
"لا توجد كشوف مسجلة لهذا الموظف حتى الآن.":"No payroll records have been saved for this employee yet.","الرواتب - الراتب":"Payroll - Salary","اكتب كلمة مرور من ٦ أحرف على الأقل":"Enter a password of at least 6 characters","حفظ":"Save","إلغاء كلمة المرور":"Remove password","اكتب كلمة المرور مرة ثانية للتأكيد":"Re-enter the password to confirm","اكتب كلمة المرور مرة ثانية في نفس المربع، ثم اضغط حفظ التأكيد.":"Re-enter the password in the same field, then tap Save confirmation.","المتبقي":"Remaining","مستلم":"Received","غير مستلم":"Not received","الراتب الأساسي:":"Base salary:","عدد القيود:":"Number of entries:","السلف:":"Advances:","تاريخ إصدار الكشف:":"Statement issue date:","تاريخ إصدار الباركود:":"QR issue date:","خصم الغياب:":"Absence deduction:","المجموع بعد الخصم:":"Net total:","درهم":"AED","الموظفين":"Employees","الإعدادات":"Settings","اللغة":"Language","اسم العامل":"Worker name","اسم الموظف":"Employee name","التاريخ":"Date","الغياب":"Absence","السلفة":"Advance","الحالة":"Status","مجموع السلف":"Total advances","الراتب الأساسي":"Base salary","مجموع الراتب بعد الخصم":"Total net salary","تم استلامه":"Received","المتبقي (لم يُستلم)":"Remaining (not received)"
});

Object.assign(EN,{
"أرشيف الرواتب":"Payroll archive",
"مجموع الراتب بعد خصم السلف والغياب":"Total salary after advances and absence deductions",
"مجموع الراتب المستلم":"Total salary received",
"مجموع الراتب المتبقي (لم يُستلم)":"Total remaining salary (not received)",
"الشركة":"Company",
"تاريخ إصدار الكشف":"Statement issue date",
"تاريخ التقرير":"Report date",
"بحث":"Search",
"صفحة":"Page",
"من":"of",
"عدد العمال":"Employee count",
"إجمالي الراتب الأساسي":"Total base salary",
"النسخ اليدوي: اختر Google Drive بعد فتح قائمة المشاركة، أو اختر «حفظ في الملفات».":"Manual backup: choose Google Drive from the share menu, or choose “Save to Files”.",
"نص يوم":"Half day"
,
"مشاركة ملف الإكسل":"Share Excel file",
"مشاركة ملف PDF":"Share PDF file",
"💾 حفظ":"💾 Save",
"شعار حرحش HARHASH":"HARHASH logo",
"جاري تحميل الكشوف المحفوظة…":"Loading saved statements…",
"لا توجد كشوف PDF محفوظة لهذا العامل حتى الآن.":"No saved PDF statements for this employee yet.",
"تعذر قراءة أرشيف PDF.":"Could not read the PDF archive.",
"عرض PDF":"Preview PDF",
"إنشاء كشف PDF جديد":"Create new PDF statement",
"الكشوف السابقة":"Previous statements",
"تفاصيل القيود":"Entry details",
"اسم الموظف":"Employee name",
"كشف حساب العامل":"Worker statement",
"بيانات التطبيق":"App data",
"استعادة نسخة من Drive أو الملفات":"Restore backup from Drive or Files",
"النسخ الاحتياطي اليدوي على Google Drive":"Manual backup to Google Drive",
"حفظ نسخة على Google Drive":"Save backup to Google Drive",
"اختيار النسخة واستعادتها":"Choose and restore backup",
"هل لديك نسخة احتياطية؟":"Do you have a backup?",
"ليس الآن":"Not now",
"معلومات التطبيق":"App information",
"وظائف التطبيق":"App features",
"نوع التطبيق":"App type",
"رقم النسخة":"Version",
"تاريخ التحديث":"Last updated",
"العملة":"Currency",
"إغلاق الصفحة":"Close page",
"جاري فتح كشف العامل…":"Opening worker statement…"
});


Object.assign(EN,{
"خصم الغياب (درهم)":"Absence deduction (AED)",
"المجموع بعد الخصم (درهم)":"Total after deductions (AED)",
"📤 مشاركة":"📤 Share",
"📊 حفظ ملف الإكسل أو مشاركته":"📊 Save or share Excel file",
"📄 حفظ ملف PDF أو مشاركته":"📄 Save or share PDF file",
"💬 مشاركة ملخص نصي (واتساب / ماسنجر)":"💬 Share text summary (WhatsApp / Messenger)",
"📊 مشاركة ملف الإكسل":"📊 Share Excel file",
"📄 مشاركة ملف PDF":"📄 Share PDF file",
"المتبقي ":"Remaining ",
"مجموع السلف: ":"Sum of advances: ",
"مجموع الراتب بعد الخصم: ":"Total after deductions: ",
"المستلم: ":"Received amount: ",
"المستلم:":"Received total:",
"تم استلام:":"Received:",
"المتبقي (لم يُستلم): ":"Remaining (not received): ",
"عدد القيود":"Entries",
"القيود":"Records",
"مجموع السلف":"Sum of advances",
"إجمالي السلف":"Total advances",
"تم استلامه":"Received",
"تم الاستلام":"Receipt confirmed",
"المستلم":"Received amount",
"مستلم":"Paid",
"مستلم تم استلام":"Marked as received",
"السلف":"Advances",
"السلفة":"Advance",
"الإجمالي":"Grand total",
"المجموع":"Total",
"لم يُستلم":"Not received",
"لم يتم الاستلام":"Not yet received",
"غير مستلم":"Unpaid",
"— اختار —":"— Choose —",
"اختار —":"Choose —",
"— بدون سلف —":"— No advances —",
"بدون سلف —":"No advances —",
"— بدون غياب —":"— No absence —",
"بدون غياب —":"No absence —",
"المتبقي غير المستلم":"Outstanding balance",
"لم يستلم المتبقي":"Remaining unpaid",
"تم استلام:":"Received:",
"مجموع الراتب المستلم":"Total salary received",
"مجموع الراتب المتبقي (لم يُستلم)":"Total remaining salary (not received)"
});

Object.assign(EN,{
"إدخال بيانات الراتب":"Enter payroll details","سجّل بيانات الموظف والراتب في خطوات واضحة":"Enter employee and salary details in clear steps","بيانات الموظف":"Employee details","تاريخ الحساب":"Statement date","بيانات الراتب":"Salary details","حفظ في الأرشيف":"Save to archive","إجمالي الموظفين":"Total employees","مستحقات الموظفين":"Employee dues","حذف الأرشيف كله":"Delete entire archive","إثبات تسليم مبلغ":"Payment delivery receipt","تعذر إنشاء الصورة":"Could not create the image","إثبات تسليم المبلغ":"Payment delivery receipt","تم تجهيز صورة الإثبات. إذا لم تُحفظ تلقائيًا، افتح الصورة واختر مشاركة ثم حفظ في الملفات.":"The receipt image is ready. If it was not saved automatically, open the image, tap Share, then Save to Files.","تعذر حفظ الصورة. جرّب مرة أخرى أو استخدم مشاركة ثم حفظ في الملفات.":"Could not save the image. Try again or use Share, then Save to Files.","حفظ الصورة في الملفات":"Save image to Files","حذف بيانات الراتب":"Delete payroll data","الاحتفاظ بالبيانات":"Keep data","تم التسليم":"Delivered","لم يتم التسليم":"Not delivered","الشركة: ":"Company: ","إجمالي المستحقات بعد الخصم (درهم)":"Total due after deductions (AED)","المبلغ المستلم (درهم)":"Amount received (AED)","المتبقي غير المستلم (درهم)":"Unpaid balance (AED)","إجمالي المستحقات بعد الخصم":"Total due after deductions","جاري تجهيز معاينة الـPDF…":"Preparing PDF preview…","تم تجهيز معاينة PDF. راجع الملف في النافذة الجديدة، ثم استخدم زر المشاركة أو الحفظ في المتصفح لحفظه.":"The PDF preview is ready. Review it in the new window, then use the browser's Share or Save option.","هل أنت متأكد من حذف الأرشيف كله؟ لا يمكن التراجع عن هذا الحذف.":"Are you sure you want to delete the entire archive? This action cannot be undone.","تم حذف جميع سجلات الأرشيف. بيانات الموظفين والإعدادات محفوظة.":"All archive records have been deleted. Employee data and settings are preserved.","تعذر قراءة الصورة. جرّب صورة أخرى.":"Could not read the image. Try another image.","تصغير الآلة الحاسبة":"Minimize calculator","تكبير الآلة الحاسبة":"Maximize calculator","تصغير":"Minimize","تكبير":"Maximize","تعذر حفظ إلغاء كلمة المرور. لم يتم إلغاء الحماية؛ حاول مرة أخرى.":"Could not save password removal. Protection is still enabled; try again.","تعذر تحميل أداة إنشاء الباركود. افتح التطبيق بالإنترنت مرة واحدة لتحديث ملفاته، ثم حاول مرة أخرى.":"Could not load the QR generator. Open the app online once to update its files, then try again.","تم الاستلام بعد الخصم":"Received after deductions","تعذر فتح ملف PDF.":"Could not open the PDF file.","تأكيد كلمة المرور وإنشاء الباركود":"Confirm password and create QR code","اكتب كلمة المرور مرة ثانية للتأكيد.":"Re-enter the password to confirm.","هذا المتصفح لا يدعم التشفير الآمن. افتح التطبيق من رابط HTTPS حديث.":"This browser does not support secure encryption. Open the app using a modern HTTPS link.","جاري تشفير البيانات…":"Encrypting data…","أُغلقت نافذة الباركود.":"The QR window was closed.","تعذر إنشاء الباركود المحمي.":"Could not create the protected QR code.","إنشاء باركود محمي":"Create protected QR code","هذا باركود قديم غير محمي. اطلب من صاحب العمل إنشاء باركود محمي جديد.":"This is an old, unprotected QR code. Ask the employer to create a new protected QR code.","المتصفح لا يدعم فك ضغط البيانات. افتح الرابط في إصدار حديث من Safari أو Chrome.":"This browser cannot decompress the data. Open the link in a recent version of Safari or Chrome.","تاريخ إصدار الباركود":"QR issue date","صورة العامل":"Employee photo","اكتب كلمة المرور أولًا.":"Enter the password first.","جاري التحقق…":"Verifying…","كلمة المرور غير صحيحة. حاول مرة أخرى.":"Incorrect password. Try again.","تعذر فك تشفير الباركود.":"Could not decrypt the QR code.","فتح كشف الحساب":"Open statement","الدولار الأمريكي":"US dollar","الجنيه المصري":"Egyptian pound","اليوان الصيني":"Chinese yuan","الدرهم الإماراتي":"UAE dirham"
});
Object.assign(EN,{
"اكتب اسم الموظف أو اختاره":"Enter or select an employee","إدخال بيانات الراتب":"Enter salary details","سجّل بيانات الموظف والراتب في خطوات واضحة":"Record employee and salary details in clear steps","بيانات الموظف":"Employee details","اسم الموظف":"Employee name","تاريخ الحساب":"Statement date","بيانات الراتب":"Salary details","تصدير الأرشيف":"Export archive","حفظ إكسل":"Save Excel","تعذر تجهيز ملف Excel للحفظ":"Could not prepare the Excel file for saving","حفظ PDF":"Save PDF","ابحث باسم الموظف...":"Search employees...","إجمالي الموظفين":"Total employees","مستحقات الموظفين":"Employee dues","حذف الأرشيف كله":"Delete entire archive","هل تريد حذف بيانات الرواتب الخاصة به؟":"Do you want to delete this employee's payroll data?","حفظ الصورة في الملفات":"Save image to Files","جاري تجهيز الصورة...":"Preparing image...","إثبات تسليم مبلغ":"Payment delivery receipt","حذف بيانات الراتب":"Delete salary data","الاحتفاظ بالبيانات":"Keep data","تم تجهيز صورة الإثبات. إذا لم تُحفظ تلقائيًا، افتح الصورة واختر مشاركة ثم حفظ في الملفات.":"The receipt image is ready. If it was not saved automatically, open it, choose Share, then Save to Files.","تعذر حفظ الصورة. جرّب مرة أخرى أو استخدم مشاركة ثم حفظ في الملفات.":"Could not save the image. Try again, or use Share then Save to Files.","إنشاء كشف PDF جديد":"Create new PDF statement","الكشوف السابقة":"Previous statements","لا توجد كشوف PDF محفوظة لهذا العامل حتى الآن.":"No PDF statements have been saved for this employee yet.","جاري تحميل الكشوف المحفوظة…":"Loading saved statements…","عرض PDF":"View PDF","تعذر قراءة أرشيف PDF.":"Could not read the PDF archive.","كشف حساب العامل":"Worker statement","تاريخ إصدار الكشف":"Statement issue date","الراتب":"Salary","الصافي":"Net","تم إنشاء هذا الكشف من تطبيق كشف الرواتب.":"This statement was created using the Payroll app.","مكتبة PDF لم تُحمّل. اتصل بالإنترنت ثم حاول مرة أخرى.":"The PDF library did not load. Connect to the internet and try again.","تعذر إنشاء ملف PDF.":"Could not create the PDF file.","تم إنشاء كشف PDF جديد وحفظه في أرشيف العامل على هذا الجهاز ✓":"A new PDF statement was created and saved in this employee's archive on this device ✓","كلمة المرور لازم تكون ٦ أحرف على الأقل.":"Password must contain at least 6 characters.","أعد كتابة كلمة المرور":"Re-enter the password","تأكيد كلمة المرور":"Confirm password","كلمة المرور غير متطابقة. حاول التأكيد مرة ثانية.":"Passwords do not match. Please try again.","كلمة مرور الباركود":"QR code password","أنشئ كلمة مرور لهذا الباركود. أعطِ كلمة المرور للعامل بطريقة منفصلة عن صورة الباركود.":"Create a password for this QR code. Give the password to the employee separately from the QR image.","البيانات داخل الباركود مشفّرة. بعد أي تعديل على بيانات العامل، أنشئ باركودًا جديدًا.":"The data in this QR code is encrypted. Create a new QR code after changing the employee's data.","احتفظ بكلمة المرور وأرسلها للعامل بشكل منفصل عن صورة الباركود.":"Keep the password and send it to the employee separately from the QR image.","التالي: تأكيد كلمة المرور":"Next: confirm password","تأكيد كلمة المرور وإنشاء الباركود":"Confirm password and create QR code","حفظ صورة QR":"Save QR image","تم استلام الراتب بعد الخصم":"Salary received after deductions","درهم":"AED","يوم":"day(s)","معلومات التطبيق":"App information","اللغة والخط":"Language and font","حماية التطبيق بكلمة مرور":"Protect the app with a password","اطلب كلمة المرور عند كل فتح للتطبيق على هذا الجهاز.":"Require a password each time the app is opened on this device.","إلغاء كلمة المرور":"Remove password","أدخل كلمة المرور لفتح التطبيق":"Enter your password to open the app"
});
Object.assign(EN,{
"قائمة الموظفين":"Employee list","الكتابات التوضيحية":"Helper text","إظهار الكتابات التوضيحية أسفل الخانات":"Show helper text below fields","قيد":"Record","لم يتم الاستلام":"Not yet received","إثبات تسليم المبلغ":"Payment receipt","تعذر قراءة الصورة. جرّب صورة أخرى.":"Could not read the image. Try another image.",
"هل لديك نسخة احتياطية؟":"Do you have a backup?","يبدو أن التطبيق لا يحتوي على بيانات محفوظة على هذا الجهاز. لو عندك نسخة سابقة في Google Drive أو «الملفات»، اختارها علشان نستعيد بيانات العمال والرواتب والأرشيف.":"This app has no saved data on this device. If you have a previous backup in Google Drive or Files, select it to restore employee, payroll, and archive data.","اختيار النسخة واستعادتها":"Choose and restore backup","ليس الآن":"Not now","لن يتم استبدال أي بيانات إلا بعد موافقتك.":"No data will be replaced without your approval.",
"حرحش — إدارة الرواتب":"Harhash — Payroll Management","اسم التطبيق:":"App name:","اسم المطوّر:":"Developer:","أحمد حرحش":"Ahmed Harhash","رقم النسخة:":"Version:","تاريخ التحديث:":"Last updated:","نوع التطبيق:":"App type:","تطبيق ويب قابل للتثبيت على الهاتف":"Installable web app","المنصات:":"Platforms:","iPhone وAndroid عبر المتصفحات الحديثة":"iPhone and Android using modern browsers","اللغة:":"Language:","العربية، مع دعم الإنجليزية":"Arabic, with English support","العملة:":"Currency:","وظائف التطبيق":"App features",
"إدارة بيانات الموظفين وإضافة صورهم.":"Manage employee details and add photos.","تسجيل الراتب الأساسي والسلف وتاريخ السلفة.":"Record base salary, advances, and advance dates.","تسجيل أيام الغياب وخصمها حسب قيمة خصم اليوم.":"Record absence days and deduct them using the daily deduction amount.","حساب المجموع بعد خصم السلف والغياب.":"Calculate the total after advances and absence deductions.","تسجيل استلام الراتب ومتابعة المبالغ المتبقية.":"Record salary payments and track remaining amounts.","حفظ سجلات الرواتب في الأرشيف والرجوع إليها.":"Save payroll records in the archive and review them later.","عرض ملخصات وإجماليات الرواتب والسلف.":"View salary and advance summaries and totals.","تصدير الأرشيف إلى Excel وPDF ومشاركة الملفات.":"Export the archive to Excel and PDF, and share files.","إنشاء باركود QR مشفّر ومحمي بكلمة مرور لبيانات العامل وقت إنشائه.":"Create an encrypted, password-protected QR code containing the employee's data at the time it is created.","بعد تعديل بيانات العامل، أنشئ باركودًا جديدًا ليعكس البيانات المحدّثة.":"After changing an employee's data, create a new QR code to reflect the updates.","صورة العامل تظل محفوظة داخل التطبيق، ولا يتم تضمينها في بيانات الباركود.":"The employee photo remains stored in the app and is not included in the QR code data.","حفظ بيانات التطبيق على الجهاز واستخدام خيارات النسخ الاحتياطي والاستعادة المتاحة.":"Save app data on the device and use the available backup and restore options.",
"التوافق والعمل دون إنترنت":"Compatibility and offline use","يمكن فتح التطبيق على iPhone وAndroid باستخدام متصفح حديث يدعم تقنيات الويب المطلوبة.":"The app can be opened on iPhone and Android using a modern browser that supports the required web technologies.","يمكن استخدام التطبيق دون إنترنت بعد تحميله ونجاح حفظ ملفاته مؤقتًا على الجهاز؛ وقد تحتاج بعض الوظائف إلى اتصال بالإنترنت.":"The app can be used offline after its files have been downloaded and cached successfully on the device; some features may require an internet connection.","ملاحظة: احتفظ بنسخة احتياطية من بياناتك بشكل دوري، خاصة قبل تغيير الجهاز أو مسح بيانات المتصفح. توافق Android مذكور كدعم تقني، ولم يُسجّل اختبار فعلي على جهاز Android حتى الآن.":"Note: Back up your data regularly, especially before changing devices or clearing browser data. Android compatibility is based on technical support; no hands-on Android device test has been recorded yet."
});
Object.assign(EN,{"السلف والغياب":"Advances and absence","٦ أحرف على الأقل":"At least 6 characters","27 نوفمبر 2026":"27 November 2026"});
Object.assign(EN,{
 "اختار العملة":"Select currency",
 "تغيير رمز واسم العملة فقط، بدون تحويل أو تغيير أي مبلغ.":"Changes only the currency symbol and name; no amounts are converted or changed.",
 "لإنشاء نسخة، اضغط الزر واختر Google Drive من قائمة المشاركة. وللاستعادة، نزّل النسخة من Google Drive إلى «الملفات» ثم اخترها هنا. لا يتم رفع أو تنزيل أي ملف دون اختيارك.":"To create a backup, tap the button and choose Google Drive from the share menu. To restore, download the backup from Google Drive to Files, then select it here. No files are uploaded or downloaded without your permission.",
 "تم فتح قائمة المشاركة. اختر Google Drive لحفظ النسخة، أو «حفظ في الملفات».":"The share menu is open. Choose Google Drive to save the backup, or choose “Save to Files”.",
 "تم تجهيز ملف النسخة الاحتياطية. اختر Google Drive من قائمة المشاركة، أو احفظه في «الملفات».":"The backup file is ready. Choose Google Drive from the share menu, or save it to Files.",
 "النسخ اليدوي: اختر Google Drive بعد فتح قائمة المشاركة، أو اختر «حفظ في الملفات».":"Manual backup: choose Google Drive from the share menu, or choose “Save to Files”.",
 "الراتب الأساسي":"Base salary",
 "السلف":"Advances",
 "السلفة":"Advance",
 "قيد":"Payroll record",
 "عدد القيود":"Number of records",
 "المجموع بعد الخصم":"Net pay",
 "المجموع بعد الخصم (درهم)":"Net pay (AED)",
 "المجموع بعد خصم السلف والغياب":"Net pay after advances and absence deductions",
 "المستلم":"Amount received",
 "المستلم:":"Amount received:",
 "المتبقي غير المستلم":"Outstanding balance",
 "المتبقي غير المستلم (درهم)":"Outstanding balance (AED)"
});
var PAT=[[/^كشف حساب الموظف · (.+)$/,"Employee statement · $1"],[/^كشف حساب العامل: (.+)$/,"Employee statement: $1"],[/^حماية حساب (.+)$/,"Protect account $1"],[/^مصفّى حسب البحث: (.+)$/,"Filtered by search: $1"],[/^النتائج: (\d+) من (\d+)$/,"Results: $1 of $2"],[/^(\d+) قيد$/,"$1 entries"],[/^تم استلام الراتب — السلف: (.+) — المبلغ: (.+) درهم$/,"Salary received — Advance: $1 — Amount: $2 AED"],[/^لم يتم استلام الراتب — السلف: (.+) — المبلغ المتبقي: (.+) درهم$/,"Salary not received — Advance: $1 — Remaining amount: $2 AED"],[/^تم استلام: (.+) درهم — لم يُستلم \(المتبقي\): (.+) درهم — السلف: (.+)$/,"Received: $1 AED — Not received (remaining): $2 AED — Advance: $3"],[/^(\d+) قيد \| المجموع (.+) \| غير مستلم (.+)$/,"$1 entries | Total $2 | Unreceived $3"],[/^تمت الإضافة على نفس الاسم: (.+) ✓$/,"Added to the existing name: $1 ✓"],[/^(.+) \(خصم الغياب\)$/,"$1 (absence deduction)"],[/^([\d,.-]+) درهم$/,"$1 AED"]];
function tr(s){
  if(EN[s]!==undefined)return EN[s];
  for(var i=0;i<PAT.length;i++)if(PAT[i][0].test(s))return s.replace(PAT[i][0],PAT[i][1]);
  var out=s,keys=Object.keys(EN).filter(function(k){return k.length>=4&&/[\u0600-\u06FF]/.test(k)}).sort(function(a,b){return b.length-a.length});
  keys.forEach(function(k){if(out.indexOf(k)>-1)out=out.split(k).join(EN[k])});
  Object.keys(EN).filter(function(k){return k.length>0&&k.length<4&&/[\u0600-\u06FF]/.test(k)}).forEach(function(k){var re=new RegExp("(^|[^\\u0600-\\u06FF])"+k+"(?=$|[^\\u0600-\\u06FF])","g");out=out.replace(re,function(_,before){return before+EN[k]})});
  return out;
}
var mo,timer;
function toArabic(s){
  if(EN_AR[s]!==undefined)return EN_AR[s];
  var employeeCount=s.match(/^(\d+) employees$/);
  if(employeeCount)return employeeCount[1]+" "+(Number(employeeCount[1])===1?"موظف":"موظفين");
  var entryCount=s.match(/^(\d+) entries$/);
  if(entryCount)return entryCount[1]+" "+(Number(entryCount[1])===1?"قيد":"قيود");
  for(var i=0;i<PAT_AR.length;i++)if(PAT_AR[i][0].test(s))return s.replace(PAT_AR[i][0],PAT_AR[i][1]);
  var out=s,keys=Object.keys(EN_AR).filter(function(k){return k.length>=4||k==="AED"}).sort(function(a,b){return b.length-a.length});
  keys.forEach(function(k){if(out.indexOf(k)>-1)out=out.split(k).join(EN_AR[k])});
  Object.keys(EN_AR).filter(function(k){return k.length>0&&k.length<4&&/^[A-Za-z]+$/.test(k)}).forEach(function(k){var re=new RegExp("(^|[^A-Za-z0-9_])"+k+"(?=$|[^A-Za-z0-9_])","g");out=out.replace(re,function(_,before){return before+EN_AR[k]})});
  return out;
}

Object.assign(EN,{
"تعذر حفظ البيانات على هذا الجهاز. تأكد من وجود مساحة تخزين متاحة ثم حاول مرة أخرى.":"Could not save data on this device. Make sure enough storage space is available, then try again.",
"تم تسليم المبلغ":"Amount delivered",
"إثبات تسليم مبلغ":"Payment delivery receipt",
"إثبات تسليم المبلغ":"Payment delivery receipt",
"حفظ الصورة في الملفات":"Save image to Files",
"جاري تجهيز الصورة...":"Preparing image...",
"تعذر إنشاء الصورة":"Could not create image",
"تم تجهيز صورة الإثبات. إذا لم تُحفظ تلقائيًا، افتح الصورة واختر مشاركة ثم حفظ في الملفات.":"The receipt image is ready. If it was not saved automatically, open it, tap Share, then Save to Files.",
"تعذر حفظ الصورة. جرّب مرة أخرى أو استخدم مشاركة ثم حفظ في الملفات.":"Could not save the image. Try again, or use Share and then Save to Files.",
"حذف بيانات الراتب":"Delete salary data",
"الاحتفاظ بالبيانات":"Keep data",
"لم يستلم المتبقي":"Remaining amount not received",
"مستلم":"Received",
"غير مستلم":"Not received",
"تم التسليم":"Delivered",
"تم استلام جزء":"Partially received",
"لم يتم التسليم":"Not delivered",
"استلام جزء":"Partial payment",
"اكتب المبلغ الذي تم استلامه (":"Enter the amount received (",
"اكتب مبلغًا أكبر من صفر ولا يتجاوز المستحق: ":"Enter an amount greater than zero and no more than the amount due: ",
"المبلغ المستلم":"Amount received",
"لا توجد نتائج":"No results",
"الشركة:":"Company:",
"السلف والغياب":"Advances and absence",
"لا توجد كشوف مسجلة لهذا الموظف حتى الآن.":"No payroll records have been saved for this employee yet.",
"كشف حساب العامل":"Employee statement",
"كشف حساب الموظف":"Employee statement",
"اسم الموظف":"Employee name",
"تاريخ إصدار الكشف":"Statement issue date",
"تاريخ إصدار الباركود:":"QR code issue date:",
"الراتب المحتسب":"Calculated salary",
"الصافي المحتسب":"Calculated net pay",
"خصم الغياب":"Absence deduction",
"المتبقي":"Remaining",
"المستلم":"Received",
"عدد العمال":"Number of employees",
"إجمالي الموظفين":"Total employees",
"مستحقات الموظفين":"Employee dues",
"العملة":"Currency",
"اختار العملة":"Select currency",
"تغيير رمز واسم العملة فقط، بدون تحويل أو تغيير أي مبلغ.":"Changes only the currency symbol and name; no amounts are converted or changed.",
"الدرهم الإماراتي":"UAE dirham",
"الدولار الأمريكي":"US dollar",
"الجنيه المصري":"Egyptian pound",
"اليوان الصيني":"Chinese yuan",
"د.إ":"AED",
"ج.م":"EGP",
"نسخة احتياطية من كشف الرواتب":"Payroll app backup",
"اختر Google Drive أو حفظ في الملفات.":"Choose Google Drive or Save to Files.",
"تعذر إنشاء النسخة الاحتياطية:":"Could not create the backup:",
"تمت استعادة بيانات الرواتب، لكن تعذرت استعادة بعض كشوف PDF:":"Payroll data was restored, but some PDF statements could not be restored:",
"حذف الموظف":"Delete employee",
"اسحب الركن الأيمن العلوي لتكبير أو تصغير الآلة الحاسبة":"Drag the top-right corner to resize the calculator",
"اسحب الركن لتغيير الحجم":"Drag the corner to resize",
"جزئي:":"Partial:",
"QR Code محمي —":"Protected QR code —",
"باركود محمي —":"Protected QR code —",
"كشف حساب العامل محمي":"Protected employee statement",
"أدخل كلمة المرور التي استلمتها من صاحب العمل لعرض بياناتك.":"Enter the password provided by your employer to view your details.",
"تعذر فتح الكشف":"Could not open the statement",
"تعذر تحميل الباركود. تأكد من اتصال الإنترنت.":"Could not load the QR code. Check your internet connection.",
"باركود التطبيق":"App QR code",
"تعذر إنشاء الباركود.":"Could not create the QR code.",
"معلومات التطبيق":"App information",
"حرحش — إدارة الرواتب":"Harhash — Payroll Management",
"اسم التطبيق:":"App name:",
"رقم النسخة:":"Version:",
"تاريخ التحديث:":"Last updated:",
"نوع التطبيق:":"App type:",
"تطبيق ويب قابل للتثبيت على الهاتف":"Installable mobile web app",
"اللغة:":"Language:",
"العربية، مع دعم الإنجليزية":"Arabic, with English support",
"العملة:":"Currency:",
"اسم المطوّر:":"Developer:",
"المنصات:":"Platforms:",
"iPhone وAndroid عبر المتصفحات الحديثة":"iPhone and Android via modern browsers",
"التوافق والعمل دون إنترنت":"Compatibility and offline use",
"وظائف التطبيق":"App features",
"إدارة بيانات الموظفين وإضافة صورهم.":"Manage employee details and add photos.",
"تسجيل الراتب الأساسي والسلف وتاريخ السلفة.":"Record base salary, advances, and advance dates.",
"تسجيل أيام الغياب وخصمها حسب قيمة خصم اليوم.":"Record absence days and calculate deductions using the daily rate.",
"حساب المجموع بعد خصم السلف والغياب.":"Calculate the total after advance and absence deductions.",
"تسجيل استلام الراتب ومتابعة المبالغ المتبقية.":"Record salary payments and track remaining amounts.",
"حفظ سجلات الرواتب في الأرشيف والرجوع إليها.":"Save payroll records in the archive and review them later.",
"عرض ملخصات وإجماليات الرواتب والسلف.":"View salary and advance summaries and totals.",
"تصدير الأرشيف إلى Excel وPDF ومشاركة الملفات.":"Export the archive to Excel and PDF, and share files.",
"عرض كشوف PDF ورمز QR الخاص بالعامل عند توفره.":"View employee PDF statements and QR codes when available.",
"حفظ بيانات التطبيق على الجهاز واستخدام خيارات النسخ الاحتياطي والاستعادة المتاحة.":"Save app data on the device and use the available backup and restore options.",
"ملاحظة: احتفظ بنسخة احتياطية من بياناتك بشكل دوري، خاصة قبل تغيير الجهاز أو مسح بيانات المتصفح.":"Note: Back up your data regularly, especially before changing devices or clearing browser data.",
"ملاحظة: احتفظ بنسخة احتياطية من بياناتك بشكل دوري، خاصة قبل تغيير الجهاز أو مسح بيانات المتصفح. توافق Android مذكور كدعم تقني، ولم يُسجّل اختبار فعلي على جهاز Android حتى الآن.":"Note: Back up your data regularly, especially before changing devices or clearing browser data. Android compatibility is based on technical support; no actual Android device test has been recorded yet.",
"النسخ الاحتياطي اليدوي على Google Drive":"Manual backup to Google Drive",
"حفظ نسخة على Google Drive":"Save a backup to Google Drive",
"استعادة نسخة من Drive أو الملفات":"Restore a backup from Drive or Files",
"بيانات التطبيق":"App data",
"الكتابات التوضيحية":"Helper text",
"إظهار الكتابات التوضيحية أسفل الخانات":"Show helper text below fields",
"قائمة الموظفين":"Employee list",
"إدخال بيانات الراتب":"Enter salary details",
"سجّل بيانات الموظف والراتب في خطوات واضحة":"Enter employee and salary details in clear steps",
"بيانات الموظف":"Employee details",
"تاريخ الحساب":"Calculation date",
"بيانات الراتب":"Salary details",
"حذف الأرشيف كله":"Delete entire archive",
"إجمالي المستحقات بعد الخصم (درهم)":"Total dues after deductions (AED)",
"المبلغ المستلم (درهم)":"Amount received (AED)",
"المتبقي غير المستلم (درهم)":"Unpaid balance (AED)",
"تم الاستلام بعد الخصم":"Received after deductions",
"حماية التطبيق بكلمة مرور":"Protect app with a password",
"أدخل كلمة المرور لفتح التطبيق":"Enter your password to open the app",
"دخول":"Log in",
"حفظ / طباعة PDF":"Save / Print PDF",
"حفظ صورة QR":"Save QR image",
"جاري تجهيز بيانات الباركود…":"Preparing QR code data…",
"الباركود يحتوي على بيانات العامل وقت إنشائه. بعد أي تعديل، أنشئ باركودًا جديدًا وأرسل صورته للعامل.":"The QR code contains the employee data as it was when created. After any change, create a new QR code and send its image to the employee.",
"كل من يمتلك صورة الباركود يستطيع قراءة البيانات الموجودة بداخله. لا تضعه في مكان عام.":"Anyone with the QR code image can read the data inside it. Do not post it publicly.",
"الراتب:":"Salary:",
"السلف:":"Advances:",
"الغياب:":"Absence:",
"خصم الغياب:":"Absence deduction:",
"المجموع بعد الخصم:":"Total after deductions:",
"أعد كتابة كلمة المرور":"Re-enter password",
"تأكيد كلمة المرور":"Confirm password",
"كلمة المرور غير متطابقة. حاول التأكيد مرة ثانية.":"Passwords do not match. Please confirm again.",
"تم تأكيد كلمة المرور وحفظها بنجاح.":"Password confirmed and saved successfully.",
"تعذر إعداد الحماية على هذا المتصفح.":"Could not set up protection in this browser.",
"كلمة المرور القديمة غير صحيحة.":"The old password is incorrect.",
"تم إلغاء كلمة المرور بنجاح.":"Password removed successfully.",
"تعذر إلغاء الحماية.":"Could not disable protection.",
"الحماية غير مفعّلة حاليًا.":"Protection is not currently enabled.",
"كلمة المرور القديمة":"Old password",
"أدخل كلمة المرور القديمة":"Enter the old password",
"تأكيد إلغاء كلمة المرور":"Confirm password removal",
"أدخل كلمة المرور القديمة في نفس المربع، ثم اضغط تأكيد إلغاء كلمة المرور.":"Enter the old password in the same box, then tap Confirm password removal.",
"اكتب كلمة مرور من ٦ أحرف على الأقل":"Enter a password with at least 6 characters",
"اكتب كلمة المرور مرة ثانية للتأكيد":"Re-enter the password to confirm",
"اكتب كلمة المرور مرة ثانية في نفس المربع، ثم اضغط حفظ التأكيد.":"Re-enter the password in the same box, then tap Save confirmation.",
"اكتب كلمة المرور مرة ثانية للتأكيد.":"Re-enter the password to confirm.",
"حفظ التأكيد":"Save confirmation",
"إلغاء كلمة المرور":"Remove password",
"اكتب كلمة المرور مرة ثانية في نفس المربع، ثم اضغط حفظ التأكيد.":"Re-enter the password in the same box, then tap Save confirmation.",
"حماية حساب ":"Protect account ",
"كشف حساب العامل:":"Employee statement:",
"كشف حساب الموظف ·":"Employee statement ·",
"يوم | خصم الغياب:":"day | Absence deduction:",
"الراتب الأساسي:":"Base salary:",
"المتبقي:":"Remaining:",
"تعذر إنشاء النسخة الاحتياطية":"Could not create the backup",
"جاري فحص ملف النسخة الاحتياطية…":"Checking backup file…",
"الملف غير صالح أو تالف.":"The file is invalid or corrupted.",
"هذا الملف ليس نسخة احتياطية صالحة من التطبيق.":"This file is not a valid backup of the app.",
"استعادة النسخة ستستبدل بيانات الرواتب والأرشيف الحالية على هذا الجهاز. هل تريد المتابعة؟":"Restoring this backup will replace the current payroll data and archive on this device. Do you want to continue?",
"تم إلغاء الاستعادة.":"Restore cancelled.",
"تعذر حفظ البيانات. قد تكون مساحة التخزين غير كافية.":"Could not save the data. There may not be enough storage space.",
"تمت استعادة النسخة الاحتياطية بنجاح ✓":"Backup restored successfully ✓",
"تعذر قراءة الملف.":"Could not read the file.",
"هل لديك نسخة احتياطية؟":"Do you have a backup?",
"اختيار النسخة واستعادتها":"Choose and restore backup",
"ليس الآن":"Not now",
"لن يتم استبدال أي بيانات إلا بعد موافقتك.":"No data will be replaced without your approval.",
"لو عايز تحفظه في مجلد الرواتب، اختار «حفظ في الملفات» ثم اختار المجلد":"To save it in the Payroll folder, choose “Save to Files” and then select the folder.",
"المشاركة المباشرة غير متاحة هنا، هنحفظ الملف وتقدر تشاركه من قايمة المشاركة في جهازك":"Direct sharing is not available here. The file will be saved, and you can share it from your device's share menu.",
"تصغير الآلة الحاسبة":"Minimize calculator",
"تكبير الآلة الحاسبة":"Maximize calculator",
"تصغير":"Minimize",
"تكبير":"Maximize"
});
PAT.push(
[/^كشف حساب العامل: (.+)$/,"Employee statement: $1"],
[/^كشف حساب الموظف · (.+)$/,"Employee statement · $1"],
[/^حماية حساب (.+)$/,"Protect account $1"],
[/^تم تسليم المبلغ ([\d,.-]+) درهم$/,"Amount delivered: $1 AED"],
[/^تم استلام جزء: (.+)$/,"Partial payment received: $1"],
[/^حذف الموظف (.+)$/,"Delete employee $1"],
[/^الشركة: (.+)$/,"Company: $1"],
[/^([\d,.-]+) درهم \| السلفة: (.+)$/,"$1 AED | Advance: $2"],
[/^([\d,.-]+) درهم \| الصافي المحتسب: (.+)$/,"$1 AED | Calculated net: $2"],
[/^([\d,.-]+) درهم$/,"$1 AED"]
);
var EN_AR={};Object.keys(EN).forEach(function(k){EN_AR[EN[k]]=k});
/* Explicit reverse labels prevent duplicate English values from choosing the wrong Arabic term. */
Object.assign(EN_AR,{
 "Data Entry":"إدخال",
 "Select currency":"اختار العملة",
 "Changes only the currency symbol and name; no amounts are converted or changed.":"تغيير رمز واسم العملة فقط، بدون تحويل أو تغيير أي مبلغ.",
 "To create a backup, tap the button and choose Google Drive from the share menu. To restore, download the backup from Google Drive to Files, then select it here. No files are uploaded or downloaded without your permission.":"لإنشاء نسخة، اضغط الزر واختر Google Drive من قائمة المشاركة. وللاستعادة، نزّل النسخة من Google Drive إلى «الملفات» ثم اخترها هنا. لا يتم رفع أو تنزيل أي ملف دون اختيارك.",
 "The share menu is open. Choose Google Drive to save the backup, or choose “Save to Files”.":"تم فتح قائمة المشاركة. اختر Google Drive لحفظ النسخة، أو «حفظ في الملفات».",
 "The backup file is ready. Choose Google Drive from the share menu, or save it to Files.":"تم تجهيز ملف النسخة الاحتياطية. اختر Google Drive من قائمة المشاركة، أو احفظه في «الملفات».",
 "Manual backup: choose Google Drive from the share menu, or choose “Save to Files”.":"النسخ اليدوي: اختر Google Drive بعد فتح قائمة المشاركة، أو اختر «حفظ في الملفات».",
 "Base salary":"الراتب الأساسي",
 "Advances":"السلف",
 "Advance":"السلفة",
 "Payroll record":"قيد",
 "Number of records":"عدد القيود",
 "Net pay":"المجموع بعد الخصم",
 "Net pay (AED)":"المجموع بعد الخصم (درهم)",
 "Net pay after advances and absence deductions":"المجموع بعد خصم السلف والغياب",
 "Amount received":"المستلم",
 "Amount received:":"المستلم:",
 "Outstanding balance":"المتبقي غير المستلم",
 "Outstanding balance (AED)":"المتبقي غير المستلم (درهم)",
 "Not received":"لم يُستلم",
 "Payment delivery receipt":"إثبات تسليم مبلغ"
});
EN_AR["Data Entry"]="إدخال";EN_AR["Not received"]="لم يُستلم";EN_AR["Payment delivery receipt"]="إثبات تسليم مبلغ";
var PAT_AR=[[/^Employee statement · (.+)$/,"كشف حساب الموظف · $1"],[/^Employee statement: (.+)$/,"كشف حساب العامل: $1"],[/^Protect account (.+)$/,"حماية حساب $1"],
 [/^Filtered by search: (.+)$/,"مصفّى حسب البحث: $1"],
 [/^Results: (\d+) of (\d+)$/,"النتائج: $1 من $2"],
 [/^(\d+) entries$/,"$1 قيد"],
 [/^Salary received — Advance: (.+) — Amount: (.+) AED$/,"تم استلام الراتب — السلف: $1 — المبلغ: $2 درهم"],
 [/^Salary not received — Advance: (.+) — Remaining amount: (.+) AED$/,"لم يتم استلام الراتب — السلف: $1 — المبلغ المتبقي: $2 درهم"],
 [/^Received: (.+) AED — Not received \(remaining\): (.+) AED — Advance: (.+)$/,"تم استلام: $1 درهم — لم يُستلم (المتبقي): $2 درهم — السلف: $3"],
 [/^Added to the existing name: (.+) ✓$/,"تمت الإضافة على نفس الاسم: $1 ✓"],
 [/^([\d,.-]+) AED$/,"$1 درهم"]
];
PAT_AR.push(
[/^Employee statement: (.+)$/,"كشف حساب العامل: $1"],
[/^Employee statement · (.+)$/,"كشف حساب الموظف · $1"],
[/^Protect account (.+)$/,"حماية حساب $1"],
[/^Amount delivered: ([\d,.-]+) AED$/,"تم تسليم المبلغ $1 درهم"],
[/^Partial payment received: (.+)$/,"تم استلام جزء: $1"],
[/^Delete employee (.+)$/,"حذف الموظف $1"],
[/^Company: (.+)$/,"الشركة: $1"],
[/^([\d,.-]+) AED \| Advance: (.+)$/,"$1 درهم | السلفة: $2"],
[/^([\d,.-]+) AED \| Calculated net: (.+)$/,"$1 درهم | الصافي المحتسب: $2"],
[/^([\d,.-]+) AED$/,"$1 درهم"]
);
PAT.push(
 [/^كشف بتاريخ (.+)$/,"Statement dated $1"],
 [/^(.+) يوم$/,"$1 day(s)"],
 [/^(.+) أيام$/,"$1 days"],
 [/^النتائج: (\d+) من (\d+)$/,"Results: $1 of $2"]
);
PAT.push([/^يوم$/,"day"]);
PAT_AR.push([/^day$/,"يوم"]);
PAT_AR.push(
 [/^Statement dated (.+)$/,"كشف بتاريخ $1"],
 [/^(.+) day\(s\)$/,"$1 يوم"],
 [/^(.+) days$/,"$1 أيام"],
 [/^Results: (\d+) of (\d+)$/,"النتائج: $1 من $2"]
);

PAT.push(
[/^تم استلام الراتب بعد خصم السلف والغياب — المبلغ: (.+) درهم$/,"Salary received after advance and absence deductions — Amount: $1 AED"],
[/^لم يتم استلام الراتب — الخصومات تجاوزت الراتب بمقدار: (.+) درهم$/,"Salary not received — Deductions exceed salary by: $1 AED"],
[/^لم يتم استلام الراتب — المبلغ المتبقي بعد الخصم: (.+) درهم$/,"Salary not received — Remaining amount after deductions: $1 AED"],
[/^تم استلام الراتب — السلف: (.+) — المبلغ: (.+) درهم$/,"Salary received — Advances: $1 — Amount: $2 AED"],
[/^تم استلام: (.+) درهم — الخصومات تجاوزت الراتب غير المستلم بمقدار: (.+) درهم — لم يُستلم \(المتبقي\): (.+)$/,"Received: $1 AED — Deductions exceed unpaid salary by: $2 AED — Unpaid (remaining): $3"],
[/^النتائج: (.+) قيد$/,"Results: $1 entries"],
[/^تمت الإضافة على نفس الاسم: (.+)$/,"Added to the existing name: $1"],
[/^الشركة: (.+)$/,"Company: $1"]
);
PAT_AR.push(
[/^Salary received after advance and absence deductions — Amount: (.+) AED$/,"تم استلام الراتب بعد خصم السلف والغياب — المبلغ: $1 درهم"],
[/^Salary not received — Deductions exceed salary by: (.+) AED$/,"لم يتم استلام الراتب — الخصومات تجاوزت الراتب بمقدار: $1 درهم"],
[/^Salary not received — Remaining amount after deductions: (.+) AED$/,"لم يتم استلام الراتب — المبلغ المتبقي بعد الخصم: $1 درهم"],
[/^Salary received — Advances: (.+) — Amount: (.+) AED$/,"تم استلام الراتب — السلف: $1 — المبلغ: $2 درهم"],
[/^Received: (.+) AED — Deductions exceed unpaid salary by: (.+) AED — Unpaid \(remaining\): (.+)$/,"تم استلام: $1 درهم — الخصومات تجاوزت الراتب غير المستلم بمقدار: $2 درهم — لم يُستلم (المتبقي): $3"],
[/^Results: (.+) entries$/,"النتائج: $1 قيد"],
[/^Added to the existing name: (.+)$/,"تمت الإضافة على نفس الاسم: $1"],
[/^Company: (.+)$/,"الشركة: $1"]
);
PAT.push(
 [/^تم تسليم المبلغ ([\d,.-]+) درهم$/,"Amount delivered: $1 AED"],
 [/^QR Code محمي — (.+)$/,"Protected QR code — $1"],
 [/^(\d+) موظف$/,"$1 employees"]
);
PAT_AR.push(
 [/^Amount delivered: ([\d,.-]+) AED$/,"تم تسليم المبلغ $1 درهم"],
 [/^Protected QR code — (.+)$/,"باركود محمي — $1"],
 [/^(\d+) employees$/,"$1 موظف"]
);
PAT_AR.push([/^QR Code محمي — (.+)$/,"باركود محمي — $1"]);
PAT.push([/^حذف الموظف (.+)$/,"Delete employee $1"]);
PAT_AR.push([/^Delete employee (.+)$/,"حذف الموظف $1"]);
PAT.push(
 [/^لم يتم استلام الراتب — المبلغ المتبقي بعد الخصم: (.+) درهم — السلف: (.+)$/,"Salary not received — Remaining amount after deductions: $1 AED — Advances: $2"],
 [/^لم يتم استلام الراتب — الخصومات تجاوزت الراتب بمقدار: (.+) درهم — السلف: (.+)$/,"Salary not received — Deductions exceed salary by: $1 AED — Advances: $2"],
 [/^تم استلام: (.+) درهم — الخصومات تجاوزت الراتب غير المستلم بمقدار: (.+) درهم — السلف: (.+)$/,"Received: $1 AED — Deductions exceed unpaid salary by: $2 AED — Advances: $3"]
);
PAT_AR.push(
 [/^Salary not received — Remaining amount after deductions: (.+) AED — Advances: (.+)$/,"لم يتم استلام الراتب — المبلغ المتبقي بعد الخصم: $1 درهم — السلف: $2"],
 [/^Salary not received — Deductions exceed salary by: (.+) AED — Advances: (.+)$/,"لم يتم استلام الراتب — الخصومات تجاوزت الراتب بمقدار: $1 درهم — السلف: $2"],
 [/^Received: (.+) AED — Deductions exceed unpaid salary by: (.+) AED — Advances: (.+)$/,"تم استلام: $1 درهم — الخصومات تجاوزت الراتب غير المستلم بمقدار: $2 درهم — السلف: $3"]
);
Object.assign(EN,{"جزئي":"Partial","استلام جزء":"Partial payment","المبلغ المستلم جزئيًا":"Partially received amount","اكتب المبلغ المستلم":"Enter amount received","اكتب المبلغ المستلم بشكل صحيح، ولا يتجاوز المجموع المستحق.":"Enter a valid amount that does not exceed the amount due.","تم استلام جزء":"Partially received","تم استلام: ":"Received: ","المتبقي: ":"Remaining: "});

/* Additional complete English coverage for employee cards, payment states and QR/PDF dialogs. */
Object.assign(EN,{
"حالة الاستلام":"Payment status",
"استلم الراتب":"Salary received",
"استلم جزءًا من الراتب":"Partially received",
"لم يستلم الراتب":"Salary not received",
"الشركة: ":"Company: ",
"اسم الموظف":"Employee name",
"إنشاء كشف PDF جديد":"Create new PDF statement",
"الكشوف السابقة":"Previous statements",
"تفاصيل القيود":"Entry details",
"الراتب المحتسب":"Calculated salary",
"السلفة":"Advance",
"تاريخ السلفة":"Advance date",
"خصم الغياب":"Absence deduction",
"الصافي المحتسب":"Calculated net pay",
"الحالة":"Status",
"عرض PDF":"View PDF",
"جاري تحميل الكشوف المحفوظة…":"Loading saved statements…",
"لا توجد كشوف PDF محفوظة لهذا العامل حتى الآن.":"No PDF statements have been saved for this employee yet.",
"تعذر قراءة أرشيف PDF.":"Could not read the PDF archive.",
"تعذر فتح ملف PDF.":"Could not open the PDF file.",
"أدخل كلمة مرور التطبيق لعرض بيانات العامل.":"Enter the app password to view the employee's data.",
"لا توجد كلمة مرور محفوظة بعد. أنشئ كلمة مرور من 4 خانات (حروف إنجليزية أو أرقام) لحماية عرض كشوف العامل.":"No password is set yet. Create a 4-character password (English letters or numbers) to protect access to the employee's statements.",
"كلمة المرور":"Password",
"كلمة مرور الباركود":"QR code password",
"أعد كتابة كلمة المرور":"Re-enter the password",
"4 خانات: حروف أو أرقام":"4 characters: letters or numbers",
"التالي: تأكيد كلمة المرور":"Next: confirm password",
"اكتب 4 خانات من الحروف الإنجليزية أو الأرقام فقط.":"Enter exactly 4 English letters or numbers.",
"البيانات داخل الباركود مشفّرة. بعد أي تعديل على بيانات العامل، أنشئ باركودًا جديدًا.":"The data in the QR code is encrypted. Create a new QR code after any changes to the employee's data.",
"احتفظ بكلمة المرور وأرسلها للعامل بشكل منفصل عن صورة الباركود.":"Keep the password and send it to the employee separately from the QR code image.",
"حفظ صورة QR":"Save QR image",
"تأكيد كلمة المرور":"Confirm password",
"عرض البيانات":"View data",
"حفظ كلمة المرور وفتح الحساب":"Save password and open account",
"كلمة المرور غير صحيحة.":"Incorrect password.",
"كلمة المرور لازم تكون ٦ أحرف على الأقل.":"Password must be at least 6 characters.",
"تأكيد كلمة المرور غير مطابق.":"Password confirmation does not match.",
"تعذر التحقق من كلمة المرور.":"Could not verify the password.",
"تعذر إعداد كلمة المرور.":"Could not set the password.",
"هل تريد حذف بيانات الرواتب الخاصة به؟":"Do you want to delete this employee's payroll data?",
"حفظ الصورة في الملفات":"Save image to Files",
"جاري تجهيز الصورة...":"Preparing image...",
"حذف بيانات الراتب":"Delete salary data",
"الاحتفاظ بالبيانات":"Keep data",
"تم تسليم المبلغ":"Amount delivered"
});
PAT.push(
[/^تم استلام الراتب — السلف: (.+) — المبلغ: (.+) (.+)$/,"Salary received — Advances: $1 — Amount: $2 $3"],
[/^لم يتم استلام الراتب — الخصومات تجاوزت الراتب بمقدار: (.+) (.+) — السلف: (.+)$/,"Salary not received — Deductions exceed salary by: $1 $2 — Advances: $3"],
[/^لم يتم استلام الراتب — المبلغ المتبقي بعد الخصم: (.+) (.+) — السلف: (.+)$/,"Salary not received — Remaining amount after deductions: $1 $2 — Advances: $3"],
[/^تم استلام: (.+) (.+) — لم يُستلم \(المتبقي\): (.+) (.+) — السلف: (.+)$/,"Received: $1 $2 — Not received (remaining): $3 $4 — Advances: $5"],
[/^تم استلام: (.+) (.+) — المتبقي: (.+) (.+)$/,"Received: $1 $2 — Remaining: $3 $4"]
);
window.appTranslate=function(value){
  var text=String(value==null?"":value);
  return S.cfg&&S.cfg.lang==="en"?tr(text):toArabic(text);
};
var _nativeAlert=window.alert.bind(window),_nativeConfirm=window.confirm.bind(window),_nativePrompt=window.prompt.bind(window);
window.alert=function(message){return _nativeAlert(window.appTranslate(message))};
window.confirm=function(message){return _nativeConfirm(window.appTranslate(message))};
window.prompt=function(message,defaultValue){return _nativePrompt(window.appTranslate(message),defaultValue==null?defaultValue:window.appTranslate(defaultValue))};
var lastRenderedText=new WeakMap(),lastRenderedAttrs=new WeakMap();
function pass(){
  var en=S.cfg.lang==="en",w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),n;
  while(n=w.nextNode()){
    var p=n.parentNode;
    if(!p||p.nodeName==="SCRIPT"||p.nodeName==="STYLE"||p.nodeName==="NOSCRIPT")continue;
    if(p.closest&&p.closest('input,textarea,[contenteditable="true"],[data-no-translate],.emp-name,.nm,[data-user-value],#empPick,#empList'))continue;
    if(n.__base===undefined)n.__base=n.nodeValue;
    var base=n.__base,trimmed=base.trim(),translated;
    if(en)translated=tr(trimmed);
    else translated=toArabic(trimmed);
    var next=trimmed?base.replace(trimmed,translated):base;
    if(n.nodeValue!==next){n.nodeValue=next;lastRenderedText.set(n,next)}
    else if(!lastRenderedText.has(n))lastRenderedText.set(n,next);
  }
  document.querySelectorAll("[placeholder],[title],[aria-label],[alt],[value]").forEach(function(e){
    if(e.matches('option,[contenteditable="true"],[data-no-translate],[data-user-value]'))return;
    var rendered=lastRenderedAttrs.get(e)||{};
    var attrs=e.matches('input,textarea,select')?["placeholder","title","aria-label","alt"]:["placeholder","title","aria-label","alt","value"];
    attrs.forEach(function(a){
      if(!e.hasAttribute(a))return;
      var key="__base_"+a;if(e[key]===undefined)e[key]=e.getAttribute(a);
      var base=e[key],v=base.trim(),translated;
      if(en)translated=tr(v);
      else translated=toArabic(v);
      var next=base.replace(v,translated);
      if(e.getAttribute(a)!==next){e.setAttribute(a,next);rendered[a]=next}
      else if(rendered[a]===undefined)rendered[a]=next;
    });
    lastRenderedAttrs.set(e,rendered);
  });
  document.documentElement.lang=en?"en":"ar";
  document.documentElement.dir=en?"ltr":"rtl";
  document.body.dir=en?"ltr":"rtl";
  var directionStyle=document.getElementById("languageDirectionRules");
  if(!directionStyle){
    directionStyle=document.createElement("style");directionStyle.id="languageDirectionRules";
    directionStyle.textContent='html[dir="ltr"] .qr-overlay,html[dir="ltr"] .clh,html[dir="ltr"] .xt{direction:ltr!important}html[dir="ltr"] .emp-name,html[dir="ltr"] .emp-record-label{text-align:left!important}html[dir="rtl"] .emp-name,html[dir="rtl"] .emp-record-label{text-align:right!important}html[lang="en"] #t1 #arch tr:not(.sub) td:nth-child(2)::before,html[lang="en"] #t1 #arch tr.sub td:nth-child(2)::before{content:"Base salary"}html[lang="en"] #t1 #arch tr:not(.sub) td:nth-child(3)::before,html[lang="en"] #t1 #arch tr.sub td:nth-child(3)::before{content:"Advances"}html[lang="en"] #t1 #arch tr:not(.sub) td:nth-child(4)::before,html[lang="en"] #t1 #arch tr.sub td:nth-child(4)::before{content:"Absence"}html[lang="en"] #t1 #arch tr:not(.sub) td:nth-child(5)::before,html[lang="en"] #t1 #arch tr.sub td:nth-child(5)::before{content:"Total"}';
    document.head.appendChild(directionStyle);
  }
  document.querySelectorAll('[dir="rtl"],[dir="ltr"]').forEach(function(e){
    if(e!==document.documentElement&&e!==document.body&&!(e.closest&&e.closest('[data-no-translate]')))e.setAttribute("dir",en?"ltr":"rtl");
  });
  document.querySelectorAll("[style]").forEach(function(e){
    if(e.closest&&e.closest('[data-no-translate]'))return;
    if(e.style.direction==="rtl"||e.style.direction==="ltr")e.style.direction=en?"ltr":"rtl";
    if(e.style.textAlign==="right"||e.style.textAlign==="left")e.style.textAlign=en?"left":"right";
  });
}
mo=new MutationObserver(function(records){
  records.forEach(function(r){
    if(r.type==="characterData"&&r.target&&r.target.nodeType===3){
      var n=r.target;if(n.nodeValue!==lastRenderedText.get(n))n.__base=n.nodeValue;
    }else if(r.type==="attributes"&&r.target){
      var e=r.target,a=r.attributeName,rendered=lastRenderedAttrs.get(e)||{};
      if(e.getAttribute(a)!==rendered[a])e["__base_"+a]=e.getAttribute(a);
    }
  });
  clearTimeout(timer);timer=setTimeout(pass,30);
});
mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt","value"]});
function hx(c){return [1,3,5].map(function(i){return parseInt(c.substr(i,2),16)})}
function mix(c,t,f){var a=hx(c);return "rgb("+a.map(function(v){return Math.round(v+(t-v)*f)}).join(",")+")"}
function lum(c){var a=hx(c);return (0.299*a[0]+0.587*a[1]+0.114*a[2])/255}
function img2url(file,max,mime,cb,quality){
  var fr=new FileReader();
  fr.onload=function(){var im=new Image();im.onload=function(){
    var k=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement("canvas");
    c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext("2d").drawImage(im,0,0,c.width,c.height);
    cb(c.toDataURL(mime,typeof quality==="number"?quality:0.85));
  };im.onerror=function(){cb("")};im.src=fr.result};
  fr.onerror=function(){cb("")};fr.readAsDataURL(file);
}
var FONTS=[["النظام","Tahoma"],["Cairo","Cairo"],["Tajawal","Tajawal"],["Almarai","Almarai"],["Amiri","Amiri"]],SW=["#0f766e","#1d4ed8","#7c3aed","#be185d","#c2410c","#15803d"];
function apply(){
  var r=document.documentElement,c=S.cfg;
  ["--pri","--g1","--g2","--priTx","--head","--net","--bg"].forEach(function(k){r.style.removeProperty(k)});
  if(c.color){
    r.style.setProperty("--pri",c.color);r.style.setProperty("--g1",mix(c.color,0,0.18));r.style.setProperty("--g2",mix(c.color,255,0.22));
    r.style.setProperty("--priTx",lum(c.color)>0.6?"#111111":"#ffffff");
    var a=hx(c.color).join(",");r.style.setProperty("--head","rgba("+a+",.14)");r.style.setProperty("--net","rgba("+a+",.12)");
  }
  if(c.whiteBgApplied===true){delete c.whiteBgApplied;save()}
  var pageBg=(c.bg||"#111111").toLowerCase();if(pageBg!=="#111111"&&pageBg!=="#064e3b"){pageBg="#111111";c.bg=pageBg;save()}r.style.setProperty("--tx",pageBg==="#111111"?"#ffffff":"#000000");if(Object.prototype.hasOwnProperty.call(c,"darkMode")){delete c.darkMode;save()}r.setAttribute("data-theme",pageBg==="#111111"?"dark":"light");r.style.setProperty("--bg",pageBg);r.style.backgroundColor=pageBg;document.body.style.backgroundColor=pageBg;
  var themeMeta=document.querySelector('meta[name="theme-color"]');if(themeMeta)themeMeta.content=pageBg;
  var f=c.font||"Tahoma";
  if(f!=="Tahoma"&&!document.getElementById("gf"+f)){var l=document.createElement("link");l.id="gf"+f;l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+f+"&display=swap";document.head.appendChild(l)}
  document.body.style.fontFamily="'"+f+"',Tahoma,Arial,sans-serif";
  var h=document.querySelector(".bar h1");
  if(!h.__w){h.__w=1;h.innerHTML='<img id="logoImg" alt="" style="display:none"><span id="ico">💰</span>'}
  var li=document.getElementById("logoImg"),ic=document.getElementById("ico");
  var LG=c.logo||window.APP_ICON||"";li.style.display=LG?"inline-block":"none";if(LG)li.src=LG;ic.style.display=LG?"none":"inline";
  if(LG){var lk=document.querySelector("link[rel=icon]")||document.head.appendChild(Object.assign(document.createElement("link"),{rel:"icon"}));lk.href=LG}
  var lp=document.getElementById("logoPrev");if(lp){lp.src=LG||"data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect width='64' height='64' rx='16' fill='%230f766e'/%3E%3Ctext x='32' y='42' font-size='30' text-anchor='middle'%3E%F0%9F%92%B0%3C/text%3E%3C/svg%3E"}
  var en=c.lang==="en";r.lang=en?"en":"ar";r.dir=en?"ltr":"rtl";
  var b1=document.getElementById("lAr"),b2=document.getElementById("lEn");if(b1){b1.className=en?"":"on";b2.className=en?"on":""}
  var fs=document.getElementById("fSel");if(fs)fs.value=f;
  var cp=document.getElementById("cPri");if(cp)cp.value=c.color||"#0f766e";
  var bgChoice=(c.bg||"#111111").toLowerCase();if(bgChoice!=="#111111"&&bgChoice!=="#064e3b"){bgChoice="#111111";c.bg=bgChoice;save()}if(Object.prototype.hasOwnProperty.call(c,"darkMode")){delete c.darkMode;save()}r.setAttribute("data-theme",bgChoice==="#111111"?"dark":"light");r.style.setProperty("--bg",bgChoice);r.style.backgroundColor=bgChoice;document.body.style.backgroundColor=bgChoice;var themeMeta=document.querySelector('meta[name="theme-color"]');if(themeMeta)themeMeta.content=bgChoice;document.querySelectorAll("#bgChoices [data-bg]").forEach(function(b){var active=bgChoice===b.getAttribute("data-bg");b.classList.toggle("on",active);b.setAttribute("aria-pressed",active?"true":"false")});
  pass();
}
var sec=document.createElement("section");sec.className="tab";sec.id="t3";
sec.innerHTML='<div class="card" id="appThemesCard"><button type="button" id="appThemesToggle" aria-expanded="false" style="width:100%;text-align:center">سمات التطبيق</button><div id="appThemesPanel" hidden style="margin-top:14px">'
+'<div class="card"><button type="button" id="langFontToggle" style="width:100%;text-align:center">اللغة والخط</button><div id="langFontPanel" hidden style="margin-top:14px"><h2>اللغة</h2><div class="seg"><button type="button" id="lAr">العربية</button><button type="button" id="lEn">English</button></div><h2 style="margin-top:16px">الخط</h2><select id="fSel"></select></div></div>'
+'<div class="card"><h2>شعار التطبيق</h2><div class="row" style="align-items:center"><img id="logoPrev" class="av big" alt=""><label class="up">رفع شعار<input id="logoIn" type="file" accept="image/*" hidden></label><button type="button" id="logoRst" class="x">إعادة ضبط</button></div><p class="note" data-help-text>الشعار بيظهر جوه التطبيق، وأيقونة الشاشة الرئيسية بتتغير من إعدادات الجهاز.</p></div>'
+'</div></div>'
+'<p class="note" data-help-text style="text-align:center">صورة العامل بتتحفظ في المتصفح، وبتظهر في تبويب الموظفين والأرشيف.</p>';
document.querySelector("main").appendChild(sec);
var helpStyle=document.createElement("style");helpStyle.textContent=".hide-help-text [data-help-text]{display:none!important}";document.head.appendChild(helpStyle);
var helpCard=document.createElement("div");helpCard.className="card";helpCard.id="helpTextSettings";helpCard.innerHTML='<h2>الكتابات التوضيحية</h2><label style="display:flex;align-items:center;gap:10px"><input id="helpTextToggle" type="checkbox" style="width:20px;height:20px"> إظهار الكتابات التوضيحية أسفل الخانات</label>';document.getElementById("appThemesPanel").insertBefore(helpCard,document.getElementById("appThemesPanel").firstChild);
function applyHelpText(){var visible=S.cfg.helpText!==false;document.documentElement.classList.toggle("hide-help-text",!visible);var control=document.getElementById("helpTextToggle");if(control)control.checked=visible;}
var helpControl=document.getElementById("helpTextToggle");helpControl.onchange=function(){S.cfg.helpText=helpControl.checked;save();applyHelpText()};
applyHelpText();
var nb=document.createElement("button");nb.type="button";nb.dataset.t="3";nb.innerHTML="<b>⚙️</b>الإعدادات";nb.onclick=function(){showTab(3)};document.querySelector("nav").appendChild(nb);
FONTS.forEach(function(f){var o=document.createElement("option");o.value=f[1];o.textContent=f[0];document.getElementById("fSel").appendChild(o)});
function g(i){return document.getElementById(i)}
g("appThemesToggle").onclick=function(){var panel=g("appThemesPanel"),open=panel.hidden;panel.hidden=!open;g("appThemesToggle").setAttribute("aria-expanded",open?"true":"false")};
g("langFontToggle").onclick=function(){g("langFontPanel").hidden=!g("langFontPanel").hidden};

g("lAr").onclick=function(){S.cfg.lang="ar";save();apply()};g("lEn").onclick=function(){S.cfg.lang="en";save();apply()};
g("logoIn").onchange=function(){var f=this.files[0];if(f)img2url(f,128,"image/png",function(u){S.cfg.logo=u;save();apply()})};
g("logoRst").onclick=function(){delete S.cfg.logo;save();apply()};
g("fSel").onchange=function(){S.cfg.font=this.value;save();apply()};
function av(n,sm){var k=nk(n),p=S.photos[k],i=document.createElement(p?"img":"span");i.className="av"+(sm?" sm":"");if(p){i.src=p;i.alt=""}else i.textContent=(n.trim()[0]||"?");return i}
function photoBtn(n){
  var l=document.createElement("label");l.className="up";l.textContent="📷 صورة";
  var inp=document.createElement("input");inp.type="file";inp.accept="image/*";inp.hidden=true;
  inp.onchange=function(){var f=inp.files[0];if(f)img2url(f,160,"image/jpeg",function(u){if(!u){alert("تعذر قراءة الصورة. جرّب صورة أخرى.");return}img2url(f,160,"image/jpeg",function(q){S.photos=S.photos||{};S.qrPhotos=S.qrPhotos||{};S.photos[nk(n)]=u;if(q)S.qrPhotos[nk(n)]=q;else delete S.qrPhotos[nk(n)];save();renderAll()},0.4)},0.85)};
  l.appendChild(inp);return l;
}
function decEmp(){var groups=grp();document.querySelectorAll("#elist .emp").forEach(function(d,i){var n=S.emps[i];if(n===undefined)return;var g=groups.filter(function(x){return x.key===nk(n)})[0];d.insertBefore(av(n),d.firstChild);var actions=document.createElement("div");actions.className="emp-photo-actions";actions.appendChild(photoBtn(n));var del=document.createElement("button");del.type="button";del.className="x";del.textContent="حذف";del.setAttribute("aria-label","حذف الموظف "+n);del.onclick=function(e){e.stopPropagation();if(!confirm("هل تريد حذف الموظف من القائمة؟ لن يتم حذف كشوفه المحفوظة."))return;var at=S.emps.findIndex(function(v){return nk(v)===nk(n)});if(at<0)return;S.emps.splice(at,1);save();renderAll()};actions.appendChild(del);d.insertBefore(actions,d.lastChild)})}
function decArch(){document.querySelectorAll("#arch button.nm").forEach(function(b){var n=b.textContent.slice(2);b.parentNode.insertBefore(av(n,1),b)})}
function decForm(){
  var v=g("emp").value.trim(),w=g("fpw");
  if(!w){w=document.createElement("div");w.id="fpw";w.style.cssText="display:none;text-align:center;margin:6px 0 8px";var lb=document.querySelector('label[for="emp"]');lb.parentNode.insertBefore(w,lb)}
  var k=nk(v),ph=S.photos[k],known=S.emps.some(function(n){return nk(n)===k});
  if(!v||(!known&&!ph)){w.style.display="none";return}
  w.innerHTML="";
  var el=document.createElement(ph?"img":"div");el.className="av xl";
  if(ph){el.src=ph;el.alt=""}else el.textContent=v.charAt(0);
  w.appendChild(el);w.style.display="block";
}
var _rr=renderArch,_re=renderEmps,_ra=renderAll;
renderArch=function(){_rr();decArch();pass()};
renderEmps=function(){_re();decEmp();pass()};
renderAll=function(){_ra();decForm();pass()};
g("emp").addEventListener("input",decForm);
g("q").oninput=function(){renderArch()};
apply();renderAll();
mo.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","title","aria-label","alt","value"]});

Object.assign(EN,{
"كلمة مرور التطبيق":"App password",
"كلمة مرور من ٦ أرقام لفتح التطبيق. يمكنك تغييرها من هنا في أي وقت.":"Use a six-digit password to unlock the app. You can change it here at any time.",
"كلمة المرور الحالية":"Current password",
"أدخل كلمة المرور الحالية":"Enter current password",
"كلمة المرور الجديدة (٦ أرقام)":"New password (6 digits)",
"تأكيد كلمة المرور الجديدة":"Confirm new password",
"حفظ كلمة المرور":"Save password",
"إلغاء الحماية":"Disable protection",
"أنشئ كلمة مرور جديدة من ٦ أرقام لحماية التطبيق.":"Create a new six-digit password to protect the app.",
"أدخل كلمة المرور الحالية، ثم اختر كلمة مرور جديدة من ٦ أرقام.":"Enter your current password, then choose a new six-digit password.",
"كلمة المرور الجديدة يجب أن تكون ٦ أرقام بالضبط.":"The new password must be exactly six digits.",
"تأكيد كلمة المرور غير مطابق.":"Password confirmation does not match.",
"كلمة المرور الحالية غير صحيحة.":"Current password is incorrect.",
"تم حفظ كلمة المرور الجديدة بنجاح.":"New password saved successfully.",
"تعذر حفظ كلمة المرور. لم يتم تغييرها؛ حاول مرة أخرى.":"Could not save the password. It was not changed; try again.",
"تعذر التحقق أو حفظ كلمة المرور على هذا المتصفح.":"Could not verify or save the password in this browser.",
"الحماية غير مفعّلة حاليًا.":"Protection is not currently enabled.",
"أدخل كلمة المرور الحالية أولًا.":"Enter your current password first.",
"تم إلغاء حماية التطبيق بنجاح.":"App protection disabled successfully.",
"تعذر إلغاء الحماية. لم يتم تغييرها.":"Could not disable protection. No changes were made.",
"تعذر التحقق من كلمة المرور الحالية.":"Could not verify the current password.",
"أدخل كلمة المرور المكوّنة من ٦ أرقام":"Enter your six-digit password",
"تحقق":"Verify",
"كلمة المرور غير صحيحة.":"Incorrect password.",
"أدخل الأرقام الستة كاملة.":"Enter all six digits.",
"استخدام كلمة المرور السابقة":"Use previous password",
"كلمة المرور السابقة":"Previous password",
"دخول":"Unlock"
});

})();
