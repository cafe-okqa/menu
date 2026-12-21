(function () {
  var CFG = window.CFG || {};
  var KEY = "okqa_lang";

  var dict = {
    en: {
      home: "Home",
      menu: "Menu",
      gallery: "Gallery",
      about: "About",
      location: "Location",
      contact: "Contact",
      order: "Order",
      events: "Events & Offers",
      book: "Book a table",
      favorites: "Favorites",
      openMenu: "Open menu",
      close: "Close",
      explore: "Explore",
      contactUs: "Contact us",
      whatsapp: "WhatsApp",
      instagram: "Instagram",
      facebook: "Facebook",
      messenger: "Messenger",
      ourLocation: "Our location",
      openInMaps: "Open in Maps",
      backHome: "Home",
      backMenu: "Menu",

      brewing: "Brewing more than coffee. We brew experiences.",
      heroTitle1: "A little pause,",
      heroTitle2: "a better day.",
      exploreMenu: "Explore the menu",
      goodCoffee1: "Good coffee.",
      goodCoffee2: "Perfect mood.",
      goodCoffeeSub: "A cozy spot in Tartus for coffee, desserts and more.",
      exploreCats: "Explore our menu",
      mostLoved: "Most loved",
      viewAll: "View all",
      storyTeaser: "A cozy café in Tartus, where good coffee meets good vibes.",
      readMore: "Read more",
      seeGallery: "See the gallery",
      visitUs: "Visit us",

      menuTitle: "Our Menu",
      menuSub: "Fresh, handmade, made with care.",
      all: "All",
      noItems: "No items here yet.",
      addToOrder: "Add to order",
      added: "Added {qty} × {name} to your order",
      price: "Price",
      priceNew: "New",
      priceOld: "Old",
      sy: "S.Y",
      addFav: "Add to favorites",
      removeFav: "Remove from favorites",
      notFound: "Product not found",

      cartTitle: "Your Order",
      items: "items",
      total: "Total",
      cartEmptyTitle: "Your order is empty",
      cartEmptyText: "Add some tasty drinks and desserts first.",
      browseMenu: "Browse menu",
      chooseTable: "Choose your table",
      tableRequired: "Please choose a table first.",
      orderWhatsapp: "Order via WhatsApp",
      clearCart: "Clear order",
      remove: "Remove",
      confirmClear: "Clear all items?",

      bookTitle: "Book a Table",
      bookSub: "We'd love to host you",
      bookName: "Your name",
      bookNamePh: "e.g. Ahmad",
      bookGuests: "Number of guests",
      bookDate: "Date",
      bookTime: "Time",
      bookNotes: "Notes (optional)",
      bookNotesPh: "Birthday, window seat, ...",
      bookSend: "Book via WhatsApp",
      errName: "Please enter your name.",
      errDate: "Please choose a date.",
      errTime: "Please choose a time.",
      errHours: "That time is outside our opening hours.",
      errPast: "This time has already passed.",

      contactTitle: "Contact Us",
      contactSub: "Have a question? Reach out!",
      yourName: "Your name",
      yourMessage: "Your message",
      sendMessage: "Send message",
      chatWhatsapp: "Chat on WhatsApp",
      followUs: "Follow us",
      errMessage: "Please write a message.",

      aboutTitle: "About OKQA",
      aboutP1: "OKQA began with a move and an idea. After more than 25 years in Türkiye, we came to Tartus and noticed something missing: the easy, self-service coffee shops we loved there. So we opened the first one here, at Al-Mohandiseen Square, in 2025",
      aboutP2: "Coffee is where we are strict. We choose our beans and our roast with care, and we learned our craft in Türkiye. Every drink follows a measured recipe, so your cup tastes the same on your first visit and your fiftieth.",
      aboutP3: "We make all our desserts ourselves, in our own kitchen.",
      aboutP4: "Order at the counter, choose your table, and stay as long as you like.",
      vibe: "Brewing more than coffee, we brew experiences. Taste o!",

      galleryTitle: "Our Gallery",
      gallerySub: "A peek inside OKQA.",
      galleryEmpty: "Photos coming soon.",
      visitTitle: "Visit Us",
      visitSub: "We'd love to see you.",
      address: "Address",
      hours: "Opening hours",
      getDirections: "Get directions",

      eventsTitle: "Events & Offers",
      eventsEmptyTitle: "No events right now",
      eventsEmptyText: "We're planning something special. Check back soon!",
      favTitle: "Favorites",
      favEmptyTitle: "No favorites yet",
      favEmptyText: "Tap the heart on any item to save it here.",

      footerDesc: "Crafted coffee & warm moments every single day.",
      footerTags: "OKQA • TARTUS, SYRIA • COFFEE • DESSERTS • GOOD VIBES",
      footerCopy: "© 2026 OKQA. All rights reserved.",
    },
    ar: {
      home: "الرئيسية",
      menu: "القائمة",
      gallery: "المعرض",
      about: "من نحن",
      location: "الموقع",
      contact: "تواصل معنا",
      order: "الطلب",
      events: "الفعاليات & العروض",
      book: "احجز طاولة",
      favorites: "المفضلة",
      openMenu: "فتح القائمة",
      close: "إغلاق",
      explore: "استكشف",
      contactUs: "تواصل معنا",
      whatsapp: "واتساب",
      instagram: "إنستغرام",
      facebook: "فيسبوك",
      messenger: "ماسنجر",
      ourLocation: "موقعنا",
      openInMaps: "افتح في الخرائط",
      backHome: "الرئيسية",
      backMenu: "القائمة",

      brewing: "نحن نحضّر أكثر من القهوة، نحن نحضّر تجارب.",
      heroTitle1: "استراحة صغيرة،",
      heroTitle2: "ويوم أجمل.",
      exploreMenu: "استكشف القائمة",
      goodCoffee1: "سحر القهوة الهادئ ,",
      goodCoffee2: "يسرق الضجيج بعيداً",
      goodCoffeeSub: "مكان دافئ في طرطوس للقهوة والحلويات وأكثر.",
      exploreCats: "استكشف قائمتنا",
      mostLoved: "الأكثر طلباً",
      viewAll: "عرض الكل",
      storyTeaser: "مقهى دافئ في طرطوس، حيث تلتقي القهوة الجيدة بالأجواء الجميلة.",
      readMore: "اقرأ المزيد",
      seeGallery: "شاهد المعرض",
      visitUs: "زورونا",

      menuTitle: "قائمتنا",
      menuSub: "طازج، محضّر بيدينا، وبكل عناية.",
      all: "الكل",
      noItems: "ما في منتجات هون لسا.",
      addToOrder: "أضف للطلب",
      added: "تمت إضافة {qty} × {name} للطلب",
      price: "السعر",
      priceNew: "جديد",
      priceOld: "قديم",
      sy: "ل.س",
      addFav: "أضف للمفضلة",
      removeFav: "احذف من المفضلة",
      notFound: "المنتج غير موجود",

      cartTitle: "طلبك",
      items: "منتجات",
      total: "المجموع",
      cartEmptyTitle: "طلبك فاضي",
      cartEmptyText: "ضيف مشروبات وحلويات لذيذة أول.",
      browseMenu: "تصفح القائمة",
      chooseTable: "اختر طاولتك",
      tableRequired: "لازم تختار طاولة أول.",
      orderWhatsapp: "اطلب عبر واتساب",
      clearCart: "تفريغ الطلب",
      remove: "حذف",
      confirmClear: "تفريغ كل المنتجات؟",

      bookTitle: "احجز طاولة",
      bookSub: "نتشرف باستضافتك",
      bookName: "الاسم",
      bookNamePh: "مثال: أحمد",
      bookGuests: "عدد الأشخاص",
      bookDate: "التاريخ",
      bookTime: "الساعة",
      bookNotes: "ملاحظات (اختياري)",
      bookNotesPh: "عيد ميلاد، جنب الشباك، ...",
      bookSend: "احجز عبر واتساب",
      errName: "اكتب اسمك لو سمحت.",
      errDate: "اختر التاريخ.",
      errTime: "اختر الساعة.",
      errHours: "هالوقت خارج ساعات الدوام.",
      errPast: "هالوقت مضى.",

      contactTitle: "تواصل معنا",
      contactSub: "عندك سؤال؟ راسلنا!",
      yourName: "اسمك",
      yourMessage: "رسالتك",
      sendMessage: "إرسال الرسالة",
      chatWhatsapp: "راسلنا على واتساب",
      followUs: "تابعنا",
      errMessage: "اكتب رسالتك لو سمحت.",

      aboutTitle: "About OKQA",
      aboutP1: "بدأت أوكا بانتقالٍ وفكرة. بعد أكثر من 25 عاماً في تركيا، جئنا إلى طرطوس ولاحظنا أن شيئاً ينقص المدينة: مقاهي الخدمة الذاتية البسيطة التي أحببناها هناك. فافتتحنا أول مقهى من هذا النوع هنا، في ساحة المهندسين، عام 2025.",
      aboutP2: "في القهوة لا نتساهل. نختار البنّ ودرجة التحميص بعناية، وقد تعلّمنا أصول تحضير القهوة في تركيا. كل مشروب نحضّره وفق وصفة مضبوطة، ليكون فنجانك بالطعم نفسه في زيارتك الأولى والخمسين.",
      aboutP3: "نصنع كل حلوياتنا بأنفسنا في مطبخنا.",
      aboutP4: "اطلب من الكاونتر، اختر طاولتك، وابقَ قدر ما تشاء.",
      vibe: "نحن لا نحضّر القهوة فقط، بل نصنع التجربة.",

      galleryTitle: "معرضنا",
      gallerySub: "نظرة من داخل OKQA.",
      galleryEmpty: "الصور قريباً.",
      visitTitle: "زورونا",
      visitSub: "منحب نشوفك عنا.",
      address: "العنوان",
      hours: "ساعات الدوام",
      getDirections: "الاتجاهات",

      eventsTitle: "الفعاليات & العروض",
      eventsEmptyTitle: "ما في فعاليات حالياً",
      eventsEmptyText: "عم نجهّز شي مميز. ترقّبونا قريباً!",
      favTitle: "المفضلة",
      favEmptyTitle: "ما في مفضلة لسا",
      favEmptyText: "اضغط على القلب بأي منتج لتحفظه هون.",

      footerDesc: "قهوة مختصة ولحظات دافئة كل يوم.",
      footerTags: "OKQA • طرطوس، سوريا • قهوة • حلويات • مزاج جيد",
      footerCopy: "© 2026 OKQA. جميع الحقوق محفوظة.",
    },
  };

  var lang = CFG.defaultLang === "ar" ? "ar" : "en";
  try {
    var saved = localStorage.getItem(KEY);
    if (saved === "ar" || saved === "en") lang = saved;
  } catch (e) {}

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  function t(key, vars) {
    var text = (dict[lang] && dict[lang][key]) || dict.en[key] || key;
    if (vars)
      Object.keys(vars).forEach(function (k) {
        text = text.replace("{" + k + "}", vars[k]);
      });
    return text;
  }

  // اسم/وصف حسب اللغة: name_ar إذا عربي وإلا name
  function pick(obj, field) {
    if (!obj) return "";
    return obj[field + "_" + lang] || obj[field] || "";
  }

  // وصف المنتج حسب اللغة: يجرّب أسماء الأعمدة المحتملة (descreption / description / desc)
  function pickDesc(obj) {
    if (!obj) return "";
    var names = ["descreption", "description", "desc"];
    for (var i = 0; i < names.length; i++) {
      var v = obj[names[i] + "_" + lang];
      if (v) return v;
    }
    for (var j = 0; j < names.length; j++) {
      var w = obj[names[j]];
      if (w) return w;
    }
    return "";
  }

  // نص من config على شكل { "en": "...", "ar": "..." }
  function cfgText(o) {
    if (!o) return "";
    if (typeof o === "string") return o;
    return o[lang] || o.en || "";
  }

  function apply(root) {
    root = root || document;
    [].forEach.call(root.querySelectorAll("[data-i18n]"), function (n) {
      n.textContent = t(n.getAttribute("data-i18n"));
    });
    [].forEach.call(root.querySelectorAll("[data-i18n-placeholder]"), function (n) {
      n.setAttribute("placeholder", t(n.getAttribute("data-i18n-placeholder")));
    });
    [].forEach.call(root.querySelectorAll("[data-i18n-aria]"), function (n) {
      n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria")));
    });
    [].forEach.call(root.querySelectorAll("[data-lang-label]"), function (n) {
      n.textContent = lang === "ar" ? "EN" : "AR";
    });
  }

  function toggle() {
    try {
      localStorage.setItem(KEY, lang === "ar" ? "en" : "ar");
    } catch (e) {}
    location.reload();
  }

  window.i18n = { lang: lang, t: t, pick: pick, pickDesc: pickDesc, cfgText: cfgText, apply: apply, toggle: toggle };
  apply(document);
})();
