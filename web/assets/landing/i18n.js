// Language. English is in the HTML; Arabic lives here, along with the strings the scripts build.
// ?lang=ar or the saved choice ('manfath.lang') switches the page without a reload.
(function () {
  'use strict';
  var AR = {
    'meta.title': 'منفذ — شاهد كل منفذ. أوقف ما لا تحتاجه. شارك الباقي.',
    'meta.description': 'تطبيق مجاني ومفتوح المصدر لشريط القوائم في macOS يعرض كل منفذ localhost — مسح وإنهاء وأنفاق بنقرة واحدة. بلا حسابات، بلا تتبّع.',
    'a.main': 'القائمة الرئيسية', 'a.footer': 'روابط التذييل',
    'nav.inspect': 'فحص', 'nav.share': 'مشاركة', 'nav.questions': 'الأسئلة', 'nav.blog': 'المدونة', 'nav.download': 'تحميل',
    'a.icon': 'Manfath: إظهار قائمة المنافذ أو إخفاؤها',
    'a.appearance': 'تبديل النافذة بين الفاتح والداكن',
    'a.stage': 'نافذة Manfath، عرض تفاعلي',
    'a.plate': 'لوحة جدارية عاجية فيها ستة مقابس شبكة مرقّمة 3000 و5173 و5432 و6379 و8080 و27017. ضوء أخضر يدل على كل منفذ يستمع، وكابل داكن موصول بالمنفذ المُشارَك.',
    'hero.h1': 'اعرف ما يستمع <br class="wide">على الـMac.',
    'hero.lede': 'يستقر Manfath في شريط القوائم ويعرض كل منفذ localhost مستخدَم على جهازك. افتح أي منفذ، أو انسخ عنوانه، أو افحصه، أو أنهِ عمليته. شاركه عبر Cloudflare Tunnel أو ngrok، أو امسح رمز QR لتفتحه من هاتفك.',
    'btn.copy': 'نسخ', 'a.copy': 'نسخ أمر Homebrew',
    'hero.dl': 'تحميل لـ Mac',
    'fact.version': 'الإصدار 1.1.0', 'fact.macos': 'macOS 14 أو أحدث', 'fact.free': 'مجاني', 'fact.mit': 'ترخيص MIT',
    'fact.arch': 'Apple Silicon', 'fact.freemit': 'مجاني، ترخيص MIT',
    'pop.title': 'الاستماع على localhost', 'pop.search': 'ابحث في المنافذ والعمليات وأرقام PID…', 'pop.scan': 'المسح كل 3 ثوانٍ', 'a.rescan': 'امسح الآن',

    'ins.h2': 'انظر داخل أي منفذ.',
    'ins.p': 'وسّع أي صف ليعرض لك Manfath المجلد الذي بدأ منه الخادم، والملف التنفيذي الذي يشغّله، وعدد الملفات المفتوحة، وهل يستجيب لطلبات HTTP. يكفيك ذلك لتميّز خادم Next.js الذي تريده من الذي نسيته يعمل.',
    'a.ins.panel': 'لوحة فحص المنفذ 3000', 'a.ins.img': 'لقطة مقرّبة للمقبس المرقّم 3000 وضوؤه الأخضر مضاء.',
    'kv.dir': 'المجلد', 'kv.exe': 'الملف التنفيذي', 'kv.files': 'الملفات', 'kv.files.v': '38 مفتوحًا', 'kv.user': 'المستخدم', 'kv.proto': 'البروتوكول', 'kv.proc': 'العملية',
    'a.reveal': 'إظهار في Finder',

    'kill.h2': 'المنفذ 3000 مشغول. لن&nbsp;يبقى&nbsp;كذلك.',
    'kill.p': 'اضغط «إنهاء» ثم أكّد. يرسل Manfath إشارة SIGTERM أولًا لتُغلق العملية نفسها بسلام، ولا يلجأ إلى SIGKILL إلا إذا رفضت الخروج.',
    'kill.again': 'شغّل <bdi dir="ltr">next dev</bdi> مجددًا',
    'a.kill.img': 'اللوحة من زاوية جانبية. ضوء المنفذ 3000 أخضر ما دام يستمع، وينطفئ عند إنهاء العملية.',

    'share.h2': 'أرسل لزميلك رابطًا يفتح localhost لديك.',
    'share.p': 'اضغط «نفق» على أي منفذ. يشغّل Manfath نفق Cloudflare Tunnel أو ngrok عنك وينسخ الرابط العام إلى الحافظة. Cloudflare Tunnel مجاني، أما ngrok فيطلب رمز authtoken مرة واحدة داخل التطبيق.',
    'share.prov': 'مزوّد النفق', 'share.cap': 'مشاركة عامة',
    'share.fine': 'العنوان أعلاه مثال فقط. إذا لم يكن cloudflared مثبّتًا، ينسخ لك Manfath أمر التثبيت.',

    'phone.h2': 'افتحه على هاتفك.',
    'phone.p': 'لكل منفذ أيضًا عنوان على شبكتك المحلية ورمز QR. وجّه كاميرا هاتفك نحوه لتفتح الصفحة عبر Wi-Fi، ما دام الجهازان على الشبكة نفسها، ومن دون أي نفق.',
    'phone.cap': 'اختبر على الهاتف', 'phone.copy': 'نسخ الرابط',
    'a.qr': 'رمز QR للعنوان http://192.168.1.20:3000، وهو عنوان للتمثيل فقط',

    'more.h2': 'وتفاصيل أصغر.',
    'more.1.h': 'مجموعات مثبّتة', 'more.1.p': 'ثبّت مجموعة جاهزة مثل Next.js أو Vite أو Postgres، أو حدّد منافذك ونطاقاتك. المنافذ المثبّتة تظهر دائمًا.',
    'chip.frontend': 'الواجهة',
    'more.2.h': 'أقسام', 'more.2.p': 'خوادم التطوير وقواعد البيانات وبيئات التشغيل ومساعدات التطبيقات وخدمات النظام، ويمكنك طيّ كل قسم. أو اعرضها قائمةً واحدة.',
    'sec.dev': 'خوادم التطوير', 'sec.db': 'قواعد البيانات', 'sec.rt': 'بيئات التشغيل',
    'more.3.h': 'اختصار عام', 'more.3.p': 'يفتح <bdi dir="ltr">⌘⌥P</bdi> القائمة من أي مكان. غيّر الاختصار من الإعدادات.',
    'more.4.h': 'فاتح وداكن', 'more.4.p': 'يتبع مظهر النظام أو يثبت على ما تختاره. اضغط العيّنة لتبديلها.',
    'a.duo': 'بدّل العيّنة بين الفاتح والداكن',
    'more.5.h': 'العربية والإنجليزية', 'more.5.p': 'واجهة معرّبة بالكامل، باتجاه من اليمين إلى اليسار. اضغط العيّنة للتبديل.',
    'a.langsample': 'بدّل العيّنة بين الإنجليزية والعربية',
    'more.6.h': 'حاضر عند تسجيل الدخول', 'more.6.p': 'يبدأ مع الـMac إن أردت، ويعيد المسح كل ثانية أو 3 أو 10 ثوانٍ، أو عند طلبك فقط.',
    'login.label': 'التشغيل عند تسجيل الدخول',

    'free.h2': 'مجاني للأبد. ترخيص MIT. <span>لا حسابات، لا تتبّع، لا ترقيات مدفوعة.</span>',
    'free.p1': 'Manfath مبني في العلن. كل شيء يعمل على جهازك، ولا يغادره شيء إلا ما تشاركه عبر نفق.',
    'free.p2': 'ضع نجمة على GitHub، أو افتح مشكلة، أو أرسل PR. التطبيق كله بضعة آلاف من أسطر Swift.',
    'free.gh': 'اقرأ الكود على GitHub',

    'faq.h2': 'ما يسأله المطوّرون قبل التثبيت.',
    'faq.q0': 'ما هو Manfath بالضبط؟',
    'faq.a0': 'تطبيق مجاني ومفتوح المصدر لشريط القوائم في macOS. يعرض كل منفذ localhost يستمع على جهازك مع اسم العملية ورقم PID خلف كل منفذ، وينهي أي عملية بنقرة وتأكيد، ويفتح أي منفذ محلي على الإنترنت العام عبر Cloudflare Tunnel أو ngrok. يعمل بالكامل على جهازك، بلا حسابات وبلا تتبّع.',
    'faq.q1': 'كيف أجد المنفذ في الطرفية (الترمنال) على ماك؟',
    'faq.a1': 'افتح الطرفية (<bdi dir="ltr">Cmd+Space</bdi> ثم اكتب «Terminal») وشغّل <code dir="ltr">lsof -nP -iTCP:3000 -sTCP:LISTEN</code> بعد أن تستبدل 3000 بالمنفذ المطلوب. عمود PID يخبرك بالعملية التي تملك المنفذ. أداة <code dir="ltr">lsof</code> مثبّتة مسبقًا في كل إصدارات macOS. مع Manfath تجد الإجابة نفسها في شريط القوائم: كل المنافذ، محدَّثة كل 3 ثوانٍ.',
    'faq.q2': 'كيف أنهي عملية تستخدم منفذًا ما؟',
    'faq.a2': 'من الطرفية: <code dir="ltr">kill -9 $(lsof -ti :3000)</code>. يفعل Manfath الشيء نفسه من شريط القوائم: يرسل SIGTERM أولًا لتُغلق العملية نفسها بسلام، ولا يلجأ إلى SIGKILL إلا إذا رفضت الخروج.',
    'faq.q3': 'هل هو مجاني فعلًا؟',
    'faq.a3': 'نعم. ترخيص MIT، بلا خطة مدفوعة، بلا ترقيات، بلا تتبّع. الكود الكامل على GitHub.',
    'faq.q4': 'ما البديل المجاني لـ ngrok؟',
    'faq.a4': 'Cloudflare Tunnel (<code dir="ltr">cloudflared</code>) مجاني. يأتي Manfath بـ Cloudflare و ngrok مدمجَين: اختر منفذًا، اضغط «نفق»، فيصل الرابط العام إلى حافظتك.',
    'faq.q5': 'هل يعمل مع Docker و Vite و Next.js و Rails…؟',
    'faq.a5': 'نعم. يرى Manfath العمليات لا الأُطر. كل ما يفتح مقبس استماع على macOS يظهر: Vite و Next.js و Rails و Django و Express و FastAPI و Postgres و Redis ومنافذ Docker المربوطة بالجهاز وغيرها.',
    'faq.q6': 'لمَ لا أكتفي بـ lsof؟',
    'faq.a6': 'استخدمه حين تعرف المنفذ مسبقًا وأنت في الطرفية أصلًا. Manfath هو العرض الدائم لكل ما يستمع، تبحث فيه وتنهي منه وتشارك عبر نفق، للحالة التي لا تعرف فيها بعد ما الذي يعمل.',
    'faq.more': 'قراءات أطول على <a href="/blog/ar/">مدوّنة Manfath</a>.',

    'dl.h2': 'وصّله.',
    'dl.p': 'ثبّته عبر Homebrew أو حمّل ملف <bdi dir="ltr">.dmg</bdi> الموقّع. يعيش Manfath في شريط القوائم: انقر أيقونته أو اضغط <bdi dir="ltr">⌘⌥P</bdi>.',
    'dl.dmg': 'حمّل ملف <bdi dir="ltr">.dmg</bdi>',
    'a.coil': 'ينتهي الكابل بلفّة معلّقة على مشجب في الجدار، وقابسه حر.',
    'foot.blog': 'المدونة'
  };

  // Strings the scripts put together. {x} is filled in by t().
  var DYN = {
    en: {
      copy: 'Copy', copied: 'Copied', open: 'open', tunnel: 'tunnel', stop: 'stop', starting: 'starting', kill: 'kill', confirm: 'confirm', confirmq: 'confirm?', live: 'live',
      nothing: 'Nothing is listening', lastscan: ' · last scan {t} ago', qr: 'QR for your phone',
      'a.open': 'Open localhost:{p} in the browser', 'a.share': 'Share port {p}', 'a.unshare': 'Stop sharing port {p}', 'a.kill': 'Kill PID {pid}', 'a.kill2': 'Click again to kill PID {pid}',
      'b.ready': 'Tunnel ready, its public URL is copied to the clipboard', 'b.new': 'New listener: {name} on port {p}', 'b.killed': 'Killed PID {pid} on port {p}',
      'b.opens': 'Opens http://localhost:{p} in your browser', 'b.stopped': 'Tunnel for port {p} stopped', 'b.none': 'Scanned. Nothing new is listening',
      's.cf': 'Start Cloudflare Tunnel', 's.ng': 'Start ngrok tunnel', 's.starting': 'Starting tunnel…', 's.open': 'Open', 's.copyurl': 'Copy URL', 's.stop': 'stop',
      's.ready': 'Tunnel ready — {u} copied to clipboard', 'lang.other': 'العربية', 'lang.aria': 'عرض الصفحة بالعربية'
    },
    ar: {
      copy: 'نسخ', copied: 'تم النسخ', open: 'فتح', tunnel: 'نفق', stop: 'إيقاف', starting: 'يبدأ', kill: 'إنهاء', confirm: 'تأكيد', confirmq: 'تأكيد؟', live: 'نشط',
      nothing: 'لا شيء يستمع الآن', lastscan: ' · آخر مسح قبل {t}', qr: 'رمز QR لهاتفك',
      'a.open': 'فتح localhost:{p} في المتصفح', 'a.share': 'مشاركة المنفذ {p}', 'a.unshare': 'إيقاف مشاركة المنفذ {p}', 'a.kill': 'إنهاء العملية PID {pid}', 'a.kill2': 'انقر مرة أخرى لإنهاء العملية PID {pid}',
      'b.ready': 'النفق جاهز، والرابط العام في الحافظة', 'b.new': 'مستمع جديد: {name} على المنفذ {p}', 'b.killed': 'انتهت العملية PID {pid} على المنفذ {p}',
      'b.opens': 'يفتح http://localhost:{p} في متصفحك', 'b.stopped': 'توقف نفق المنفذ {p}', 'b.none': 'اكتمل المسح. لا مستمع جديد',
      's.cf': 'بدء Cloudflare Tunnel', 's.ng': 'بدء نفق ngrok', 's.starting': 'يبدأ النفق…', 's.open': 'فتح', 's.copyurl': 'نسخ الرابط', 's.stop': 'إيقاف',
      's.ready': 'النفق جاهز — الرابط <bdi dir="ltr">{u}</bdi> في الحافظة', 'lang.other': 'English', 'lang.aria': 'Show this page in English'
    }
  };

  var root = document.documentElement, EN = {}, lang = 'en';
  var META = [['meta[name="description"]', 'meta.description'], ['meta[property="og:title"]', 'meta.title'], ['meta[property="og:description"]', 'meta.description'],
    ['meta[name="twitter:title"]', 'meta.title'], ['meta[name="twitter:description"]', 'meta.description']];
  function pick(key, en) { return lang === 'ar' && AR[key] != null ? AR[key] : en; }
  function t(key, v) {
    var s = DYN[lang][key];
    if (s == null) s = DYN.en[key];
    return s.replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; });
  }
  // "5 ports" / «5 منافذ»
  function ports(n) {
    if (lang !== 'ar') return n + (n === 1 ? ' port' : ' ports');
    return n === 0 ? 'لا منافذ' : n === 1 ? 'منفذ واحد' : n === 2 ? 'منفذان' : n <= 10 ? n + ' منافذ' : n + ' منفذًا';
  }
  function ago(s) { return lang === 'ar' ? s.replace('s', ' ث') : s; }

  function apply(next, quiet) {
    lang = next === 'ar' ? 'ar' : 'en';
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    [].forEach.call(document.querySelectorAll('[data-i]'), function (el) {
      var k = el.getAttribute('data-i');
      if (!(k in EN)) EN[k] = el.innerHTML;
      el.innerHTML = pick(k, EN[k]);
    });
    [].forEach.call(document.querySelectorAll('[data-ia]'), function (el) {
      el.getAttribute('data-ia').split(';').forEach(function (pair) {
        var a = pair.split(':'), ek = a[0] + '@' + a[1];
        if (!(ek in EN)) EN[ek] = el.getAttribute(a[0]);
        el.setAttribute(a[0], pick(a[1], EN[ek]));
      });
    });
    if (!('meta.title' in EN)) {
      EN['meta.title'] = document.title;
      META.forEach(function (m) { var el = document.querySelector(m[0]); if (el) EN[m[0]] = el.getAttribute('content'); });
    }
    document.title = pick('meta.title', EN['meta.title']);
    META.forEach(function (m) { var el = document.querySelector(m[0]); if (el) el.setAttribute('content', pick(m[1], EN[m[0]])); });
    [].forEach.call(document.querySelectorAll('a[data-blog]'), function (a) { a.setAttribute('href', lang === 'ar' ? '/blog/ar/' : '/blog/'); });
    var b = document.getElementById('langBtn');
    if (b) { b.textContent = t('lang.other'); b.setAttribute('aria-label', t('lang.aria')); b.lang = lang === 'ar' ? 'en' : 'ar'; }
    try { localStorage.setItem('manfath.lang', lang); } catch (e) {}
    if (!quiet) dispatchEvent(new CustomEvent('manfath:lang'));
  }

  var want = 'en';
  try { want = localStorage.getItem('manfath.lang') || 'en'; } catch (e) {}
  var q = /[?&]lang=(ar|en)\b/.exec(location.search);
  if (q) want = q[1];
  window.MF = { t: t, ports: ports, ago: ago, set: apply, get lang() { return lang; } };
  apply(want, true);
  var btn = document.getElementById('langBtn');
  if (btn) btn.addEventListener('click', function () { apply(lang === 'ar' ? 'en' : 'ar'); });
})();
