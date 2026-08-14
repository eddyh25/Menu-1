/**
 * Lightweight internationalization for the digital menu.
 * Switches all UI text between English, French and Arabic.
 * The chosen language is remembered in localStorage.
 *
 * Usage in HTML:
 *   <span data-i18n="nav.home">Home</span>              -> textContent replaced
 *   <input data-i18n-placeholder="search.placeholder">  -> placeholder replaced
 *   <div data-i18n-html="about.locationBody">...</div>  -> innerHTML replaced
 */
(function () {
  "use strict";

  var LANGS = ["en", "fr", "ar"];

  var dict = {
    en: {
      "nav.home": "Home",
      "nav.menu": "Menu",
      "nav.feedback": "Feedback",
      "nav.about": "About",

      "footer.contact": "Contact Information",
      "footer.address": "Address",
      "footer.phone": "Phone",
      "footer.rights": "All rights reserved.",

      "waiter.call": "Call the waiter",
      "diet.vegetarian": "Vegetarian",

      "search.placeholder": "Search menu items...",
      "search.clear": "Clear search",
      "search.noResults": "No results found",

      "tabs.food": "Food",
      "tabs.beverages": "Beverages",
      "tabs.dessert": "Dessert",

      "filter.all": "All",
      "filter.pates": "Pâtes",
      "filter.pizza": "Pizza",
      "filter.horsdoeuvres": "Hors-d'oeuvres",
      "filter.platters": "Platters",
      "filter.les_rafraichissements": "Soft Drinks",
      "filter.cafe": "Coffee",
      "filter.arak": "Arak",
      "filter.les_vins_locaux": "Local Wines",
      "filter.les_aperitifs": "Spirits & Aperitifs",

      "menu.priceOfDay": "Price of the day",

      "feedback.title": "We appreciate your comments",
      "feedback.rate": "Rate your experience",
      "feedback.commentPlaceholder": "Your comments..",
      "feedback.namePlaceholder": "Full Name",
      "feedback.emailPlaceholder": "Email Address",
      "feedback.submit": "Submit",
      "feedback.sending": "Sending...",
      "feedback.redirecting": "Thank you! Redirecting...",
      "feedback.error": "Something went wrong. Please try again.",

      "thankyou.title": "Thank You for Your Feedback!",
      "thankyou.text": "We appreciate your input and hope to see you again soon.",
      "thankyou.back": "Back to Menu",

      "about.title": "About Grand Hôtel Bois de Boulogne",
      "about.welcome": "Welcome",
      "about.welcomeBody": "Nestled in pine-forested grounds of around 24,000 m² in Dhour El Choueir at approximately 1,200 m elevation, <strong>Grand Hôtel Bois de Boulogne</strong> offers a peaceful mountain escape just 30–40 km from Beirut and the international airport. Conveniently located between Beirut and the Bekaa Valley, it is only 8 km from Zaarour ski slopes.",
      "about.history": "History & Character",
      "about.historyBody": "Established in the 1930s and later renovated, the hotel blends classic elegance with modern comfort. With its rustic charm, spacious rooms, and refined ambiance, it provides the perfect retreat for both leisure and business travelers.",
      "about.rooms": "Guest Rooms & Accommodation",
      "about.roomsBody": "The hotel features 78–100 guest rooms and 12 suites/apartments, some with separate living spaces or kitchens—ideal for families or long stays. Guests particularly appreciate the quiet atmosphere, spacious rooms, and comfortable beds.",
      "about.amenities": "Amenities & Facilities",
      "about.amenitiesNote": "Perfect for families, business travelers, and events in a serene natural setting.",
      "about.amenity.wifi": "Free Wi-Fi throughout the property",
      "about.amenity.concierge": "24-hour reception & concierge service",
      "about.amenity.restaurant": "On-site restaurant & Sunday brunch",
      "about.amenity.bar": "Cozy bar/lounge with fireplace",
      "about.amenity.playground": "Children's playground (ages 3–10)",
      "about.amenity.business": "Business centre & meeting room",
      "about.amenity.parking": "Private parking & airport shuttle (surcharge)",
      "about.amenity.laundry": "Laundry & daily housekeeping",
      "about.amenity.climate": "Heating and air conditioning",
      "about.amenity.terrace": "Terrace, garden & communal lounge",
      "about.experience": "Guest Experience",
      "about.testimonial1": "\"This is an excellent hotel with great value for money! Absolutely beautiful lobby… staff are extremely nice… a family business where you feel you belong.\"<br>— Tripadvisor, February 2024",
      "about.testimonial2": "\"What is special… is its traditional charm. Breakfast is included, new playground for kids, and wonderful walks in the nearby woods.\"<br>— Tripadvisor guest, 2016",
      "about.location": "Location & Contact",
      "about.locationBody": "<strong>Address:</strong> Main Road of Bois de Boulogne, Dhour El Choueir 1204, Mount Lebanon, Lebanon<br><strong>Phone:</strong> +961 4 295 100<br>The hotel overlooks peaceful pine forests in the scenic Bois de Boulogne area—ideal for a relaxing escape.",

      "qr.title": "Digital Menu QR Code",
      "qr.instructions": "Print this code and place it on each table so guests can open the menu on their phone.",
      "qr.print": "Print"
    },

    fr: {
      "nav.home": "Accueil",
      "nav.menu": "Menu",
      "nav.feedback": "Avis",
      "nav.about": "À propos",

      "footer.contact": "Informations de contact",
      "footer.address": "Adresse",
      "footer.phone": "Téléphone",
      "footer.rights": "Tous droits réservés.",

      "waiter.call": "Appeler le serveur",
      "diet.vegetarian": "Végétarien",

      "search.placeholder": "Rechercher dans le menu...",
      "search.clear": "Effacer la recherche",
      "search.noResults": "Aucun résultat trouvé",

      "tabs.food": "Plats",
      "tabs.beverages": "Boissons",
      "tabs.dessert": "Desserts",

      "filter.all": "Tous",
      "filter.pates": "Pâtes",
      "filter.pizza": "Pizza",
      "filter.horsdoeuvres": "Hors-d'oeuvres",
      "filter.platters": "Assiettes",
      "filter.les_rafraichissements": "Rafraîchissements",
      "filter.cafe": "Café",
      "filter.arak": "Arak",
      "filter.les_vins_locaux": "Vins locaux",
      "filter.les_aperitifs": "Apéritifs & spiritueux",

      "menu.priceOfDay": "Prix du jour",

      "feedback.title": "Nous apprécions vos commentaires",
      "feedback.rate": "Notez votre expérience",
      "feedback.commentPlaceholder": "Vos commentaires..",
      "feedback.namePlaceholder": "Nom complet",
      "feedback.emailPlaceholder": "Adresse e-mail",
      "feedback.submit": "Envoyer",
      "feedback.sending": "Envoi en cours...",
      "feedback.redirecting": "Merci ! Redirection...",
      "feedback.error": "Une erreur est survenue. Veuillez réessayer.",

      "thankyou.title": "Merci pour votre avis !",
      "thankyou.text": "Nous apprécions vos commentaires et espérons vous revoir bientôt.",
      "thankyou.back": "Retour au menu",

      "about.title": "À propos du Grand Hôtel Bois de Boulogne",
      "about.welcome": "Bienvenue",
      "about.welcomeBody": "Nichée au cœur d'un parc boisé de pins d'environ 24 000 m² à Dhour El Choueir, à environ 1 200 m d'altitude, le <strong>Grand Hôtel Bois de Boulogne</strong> offre une escapade paisible à la montagne, à seulement 30–40 km de Beyrouth et de l'aéroport international. Idéalement situé entre Beyrouth et la vallée de la Bekaa, il se trouve à seulement 8 km des pistes de ski de Zaarour.",
      "about.history": "Histoire & caractère",
      "about.historyBody": "Fondé dans les années 1930 puis rénové, l'hôtel allie élégance classique et confort moderne. Grâce à son charme rustique, ses chambres spacieuses et son ambiance raffinée, il constitue la retraite idéale pour les voyageurs d'agrément comme d'affaires.",
      "about.rooms": "Chambres & hébergement",
      "about.roomsBody": "L'hôtel compte 78 à 100 chambres et 12 suites/appartements, dont certains avec salon ou cuisine séparés—idéaux pour les familles ou les longs séjours. Les clients apprécient particulièrement l'atmosphère calme, les chambres spacieuses et les lits confortables.",
      "about.amenities": "Équipements & services",
      "about.amenitiesNote": "Idéal pour les familles, les voyageurs d'affaires et les événements dans un cadre naturel paisible.",
      "about.amenity.wifi": "Wi-Fi gratuit dans tout l'établissement",
      "about.amenity.concierge": "Réception et conciergerie 24h/24",
      "about.amenity.restaurant": "Restaurant sur place et brunch du dimanche",
      "about.amenity.bar": "Bar/salon cosy avec cheminée",
      "about.amenity.playground": "Aire de jeux pour enfants (3–10 ans)",
      "about.amenity.business": "Centre d'affaires et salle de réunion",
      "about.amenity.parking": "Parking privé et navette aéroport (supplément)",
      "about.amenity.laundry": "Blanchisserie et ménage quotidien",
      "about.amenity.climate": "Chauffage et climatisation",
      "about.amenity.terrace": "Terrasse, jardin et salon commun",
      "about.experience": "Expérience des clients",
      "about.testimonial1": "\"Excellent hôtel, excellent rapport qualité-prix ! Lobby absolument magnifique… personnel extrêmement aimable… une entreprise familiale où l'on se sent chez soi.\"<br>— Tripadvisor, février 2024",
      "about.testimonial2": "\"Ce qui est spécial… c'est son charme traditionnel. Le petit-déjeuner est inclus, nouvelle aire de jeux pour enfants et de magnifiques promenades dans les bois voisins.\"<br>— Client Tripadvisor, 2016",
      "about.location": "Localisation & contact",
      "about.locationBody": "<strong>Adresse :</strong> Main Road of Bois de Boulogne, Dhour El Choueir 1204, Mount Lebanon, Liban<br><strong>Téléphone :</strong> +961 4 295 100<br>L'hôtel surplombe de paisibles forêts de pins dans la magnifique région de Bois de Boulogne—idéal pour une escapade reposante.",

      "qr.title": "Code QR du menu numérique",
      "qr.instructions": "Imprimez ce code et placez-le sur chaque table pour que les clients puissent ouvrir le menu sur leur téléphone.",
      "qr.print": "Imprimer"
    },

    ar: {
      "nav.home": "الرئيسية",
      "nav.menu": "القائمة",
      "nav.feedback": "آراؤكم",
      "nav.about": "من نحن",

      "footer.contact": "معلومات الاتصال",
      "footer.address": "العنوان",
      "footer.phone": "الهاتف",
      "footer.rights": "جميع الحقوق محفوظة.",

      "waiter.call": "اتصل بالنادل",
      "diet.vegetarian": "نباتي",

      "search.placeholder": "ابحث في القائمة...",
      "search.clear": "مسح البحث",
      "search.noResults": "لا توجد نتائج",

      "tabs.food": "الأطباق",
      "tabs.beverages": "المشروبات",
      "tabs.dessert": "الحلويات",

      "filter.all": "الكل",
      "filter.pates": "معكرونة",
      "filter.pizza": "بيتزا",
      "filter.horsdoeuvres": "مقبلات",
      "filter.platters": "أطباق رئيسية",
      "filter.les_rafraichissements": "مشروبات باردة",
      "filter.cafe": "قهوة",
      "filter.arak": "عرق",
      "filter.les_vins_locaux": "نبيذ محلي",
      "filter.les_aperitifs": "مشروبات روحية",

      "menu.priceOfDay": "سعر اليوم",

      "feedback.title": "نقدر ملاحظاتكم",
      "feedback.rate": "قيّم تجربتك",
      "feedback.commentPlaceholder": "ملاحظاتك..",
      "feedback.namePlaceholder": "الاسم الكامل",
      "feedback.emailPlaceholder": "البريد الإلكتروني",
      "feedback.submit": "إرسال",
      "feedback.sending": "جارٍ الإرسال...",
      "feedback.redirecting": "شكراً! جارٍ التحويل...",
      "feedback.error": "حدث خطأ ما. يرجى المحاولة مرة أخرى.",

      "thankyou.title": "شكراً لملاحظاتكم!",
      "thankyou.text": "نقدر ملاحظاتكم ونأمل أن نراكم مرة أخرى قريباً.",
      "thankyou.back": "العودة إلى القائمة",

      "about.title": "عن غراند أوتيل بوا دو بولون",
      "about.welcome": "مرحباً بكم",
      "about.welcomeBody": "يقع <strong>غراند أوتيل بوا دو بولون</strong> وسط أشجار الصنوبر على مساحة تبلغ نحو 24,000 م² في ضهور الشوير على ارتفاع حوالي 1,200 متر، ويقدم ملاذاً جبلياً هادئاً على بُعد 30–40 كم فقط من بيروت والمطار الدولي. وإلى جانب موقعه المميز بين بيروت وسهل البقاع، يبعد الفندق 8 كم فقط عن منحدرات التزلج في زعرور.",
      "about.history": "التاريخ والطابع",
      "about.historyBody": "تأسس الفندق في ثلاثينيات القرن الماضي وخضع لاحقاً للتجديد، وهو يمزج بين الأناقة الكلاسيكية والراحة العصرية. بفضل سحره الريفي وغرفه الواسعة وأجوائه الراقية، يوفر ملاذاً مثالياً للمسافرين بغرض الاستجمام أو العمل.",
      "about.rooms": "الغرف والإقامة",
      "about.roomsBody": "يضم الفندق 78–100 غرفة و12 جناحاً/شقة، بعضها يضم غرف معيشة أو مطابخ منفصلة — مثالية للعائلات أو الإقامات الطويلة. ويقدّر الضيوف بشكل خاص الأجواء الهادئة والغرف الواسعة والأسرّة المريحة.",
      "about.amenities": "المرافق والخدمات",
      "about.amenitiesNote": "مثالي للعائلات والمسافرين بغرض العمل والفعاليات في محيط طبيعي هادئ.",
      "about.amenity.wifi": "واي فاي مجاني في جميع أنحاء الفندق",
      "about.amenity.concierge": "استقبال وخدمة كونسيرج على مدار الساعة",
      "about.amenity.restaurant": "مطعم في الموقع وبرانش يوم الأحد",
      "about.amenity.bar": "بار وصالة مريحة مع مدفأة",
      "about.amenity.playground": "ملعب أطفال (من 3 إلى 10 سنوات)",
      "about.amenity.business": "مركز أعمال وقاعة اجتماعات",
      "about.amenity.parking": "موقف سيارات خاص وخدمة نقل من وإلى المطار (برسوم)",
      "about.amenity.laundry": "غسيل الملابس وتنظيف يومي",
      "about.amenity.climate": "تدفئة وتكييف",
      "about.amenity.terrace": "تراس وحديقة وصالة مشتركة",
      "about.experience": "تجارب الضيوف",
      "about.testimonial1": "\"فندق ممتاز وقيمته مقابل المال رائعة! بهو جميل جداً… والموظفون لطفاء للغاية… عمل عائلي تشعر فيه أنك في بيتك.\"<br>— تريب أدفايزر، فبراير 2024",
      "about.testimonial2": "\"ما يميزه… سحره التقليدي. الفطور مشمول، وملعب جديد للأطفال، ونزهات رائعة في الغابات القريبة.\"<br>— ضيف تريب أدفايزر، 2016",
      "about.location": "الموقع والتواصل",
      "about.locationBody": "<strong>العنوان:</strong> Main Road of Bois de Boulogne, Dhour El Choueir 1204, Mount Lebanon, Lebanon<br><strong>الهاتف:</strong> +961 4 295 100<br>يُطل الفندق على غابات صنوبر هادئة في منطقة بوا دو بولون الخلابة—مثالي لقضاء عطلة مريحة.",

      "qr.title": "رمز QR للقائمة الرقمية",
      "qr.instructions": "اطبع هذا الرمز وضعه على كل طاولة ليتمكن الضيوف من فتح القائمة على هواتفهم.",
      "qr.print": "طباعة"
    }
  };

  var current = "en";
  try {
    var saved = localStorage.getItem("menuLang");
    if (saved && LANGS.indexOf(saved) !== -1) current = saved;
  } catch (e) {
    /* localStorage unavailable – stay with English */
  }

  function t(key) {
    var table = dict[current] || dict.en;
    if (table[key] !== undefined) return table[key];
    if (dict.en[key] !== undefined) return dict.en[key];
    return key;
  }

  function apply() {
    document.documentElement.lang = current;
    document.documentElement.dir = current === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      el.title = t(el.getAttribute("data-i18n-title"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === current);
    });
  }

  function set(lang, persist) {
    if (LANGS.indexOf(lang) === -1) return;
    current = lang;
    if (persist !== false) {
      try {
        localStorage.setItem("menuLang", lang);
      } catch (e) {
        /* ignore */
      }
    }
    apply();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  window.I18N = {
    t: t,
    set: set,
    get current() {
      return current;
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    apply();
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        set(btn.getAttribute("data-lang"));
      });
    });
  });
})();
