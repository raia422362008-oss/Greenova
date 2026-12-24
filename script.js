
document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // GREENOVA TRANSLATIONS
    // =========================

    const languages = {

        AR: {
            nav: ["الرئيسية", "الاقتصاد الأخضر", "الطاقة النظيفة", "مصر والمستقبل", "الأضرار البيئية", "مبادرات الدول"],
            newsLabel: "آخر الأخبار",
            news: [
                "🌱 مستقبل أكثر استدامة يبدأ اليوم",
                "☀️ الطاقة الشمسية تقود التحول الأخضر",
                "♻️ إعادة التدوير تحافظ على مواردنا",
                "🌍 معًا من أجل كوكب أفضل"
            ],
            heroTag: "🌿 نحو مستقبل أخضر ومستدام",
            heroTitle: 'الاقتصاد الأخضر ليس مجرد فكرة،<br>بل هو <span>مستقبل الحياة</span>',
            heroText: "اكتشف عالم الاقتصاد الأخضر وتعرّف على الحلول المستدامة التي تساعدنا في بناء مستقبل أفضل لكوكبنا.",
            heroBtn1: "اكتشف الاقتصاد الأخضر",
            heroBtn2: "استكشف الأقسام",
            introLabel: "مستقبل كوكبنا",
            introTitle: 'التغيير يبدأ بخطوة <span>نحو الاستدامة</span>',
            introText: "الاقتصاد الأخضر هو الطريق نحو تحقيق التوازن بين التنمية الاقتصادية وحماية البيئة، من خلال الاستخدام المسؤول للموارد الطبيعية والاعتماد على الحلول النظيفة.",
            highlightTitle: "كوكب واحد.. مستقبل واحد",
            highlightText: "مسؤوليتنا اليوم هي حماية موارد الغد.",
            sectionsLabel: "اكتشف المزيد",
            sectionsTitle: 'استكشف عالم <span>الاقتصاد الأخضر</span>',
            sectionsText: "تعرف على أهم مجالات الاستدامة وكيف يمكننا المشاركة في بناء مستقبل أفضل.",
            card1: "الطاقة المتجددة",
            desc1: "طاقة نظيفة من الشمس والرياح والموارد الطبيعية.",
            card2: "الزراعة المستدامة",
            desc2: "حماية التربة والموارد الطبيعية بأساليب حديثة.",
            card3: "إعادة التدوير",
            desc3: "تحويل النفايات إلى موارد مفيدة.",
            card4: "النقل المستدام",
            desc4: "وسائل نقل صديقة للبيئة.",
            card5: "حماية البيئة",
            desc5: "الحفاظ على الطبيعة والتنوع البيولوجي.",
            card6: "المياه والموارد",
            desc6: "ترشيد استهلاك المياه وحماية الموارد.",
            card7: "مصر والمستقبل الأخضر",
            desc7: "مشروعات التنمية المستدامة في مصر.",
            card8: "الاقتصاد الدائري",
            desc8: "إعادة استخدام الموارد وتقليل الهدر.",
            card9: "التكنولوجيا الخضراء",
            desc9: "ابتكارات تقنية لحماية البيئة.",
            card10: "التحديات البيئية",
            desc10: "التلوث والاحتباس الحراري وتغير المناخ.",
            card11: "مبادرات الدول",
            desc11: "جهود الدول لبناء مستقبل مستدام.",
            more: "اكتشف المزيد ←",
            contactLabel: "لنبقَ على تواصل",
            contactTitle: "تواصل معنا",
            contactText: "يسعدنا تواصلك معنا لمعرفة المزيد عن GREENOVA والاقتصاد الأخضر.",
            contact: ["واتساب", "فيسبوك", "إنستجرام", "البريد الإلكتروني"],
            footerText: "معًا نحو مستقبل أكثر خضرة واستدامة."
        },

        EN: {
            nav: ["Home", "Green Economy", "Clean Energy", "Egypt & Future", "Environmental Damage", "Country Initiatives"],
            newsLabel: "LATEST NEWS",
            news: [
                "🌱 A more sustainable future starts today",
                "☀️ Solar energy leads the green transition",
                "♻️ Recycling protects our resources",
                "🌍 Together for a better planet"
            ],
            heroTag: "🌿 Towards a greener and sustainable future",
            heroTitle: 'The green economy is not just an idea,<br>it is the <span>future of life</span>',
            heroText: "Discover the green economy and explore sustainable solutions that help build a better future for our planet.",
            heroBtn1: "Discover Green Economy",
            heroBtn2: "Explore Sections",
            introLabel: "OUR PLANET'S FUTURE",
            introTitle: 'Change starts with a step <span>towards sustainability</span>',
            introText: "The green economy creates a balance between economic development and environmental protection through responsible resource use and clean solutions.",
            highlightTitle: "One Planet.. One Future",
            highlightText: "Our responsibility today is to protect tomorrow's resources.",
            sectionsLabel: "DISCOVER MORE",
            sectionsTitle: 'Explore the <span>Green Economy</span>',
            sectionsText: "Discover the main fields of sustainability and how we can help build a better future.",
            card1: "Renewable Energy",
            desc1: "Clean energy from the sun, wind and natural resources.",
            card2: "Sustainable Agriculture",
            desc2: "Protecting soil and natural resources through modern farming.",
            card3: "Recycling",
            desc3: "Turning waste into useful resources.",
            card4: "Sustainable Transport",
            desc4: "Environmentally friendly transportation.",
            card5: "Environmental Protection",
            desc5: "Protecting nature and biodiversity.",
            card6: "Water & Resources",
            desc6: "Saving water and protecting natural resources.",
            card7: "Egypt & Green Future",
            desc7: "Sustainable development projects in Egypt.",
            card8: "Circular Economy",
            desc8: "Reusing resources and reducing waste.",
            card9: "Green Technology",
            desc9: "Technological innovations to protect the environment.",
            card10: "Environmental Challenges",
            desc10: "Pollution, global warming and climate change.",
            card11: "Country Initiatives",
            desc11: "Countries' efforts towards a sustainable future.",
            more: "Discover More →",
            contactLabel: "LET'S CONNECT",
            contactTitle: "Contact Us",
            contactText: "We are happy to hear from you to learn more about GREENOVA and the green economy.",
            contact: ["WhatsApp", "Facebook", "Instagram", "Email"],
            footerText: "Together towards a greener and more sustainable future."
        },

        TR: {
            nav: ["Ana Sayfa", "Yeşil Ekonomi", "Temiz Enerji", "Mısır ve Gelecek", "Çevresel Zararlar", "Ülke Girişimleri"],
            newsLabel: "SON HABERLER",
            news: [
                "🌱 Daha sürdürülebilir bir gelecek bugün başlıyor",
                "☀️ Güneş enerjisi yeşil dönüşüme öncülük ediyor",
                "♻️ Geri dönüşüm kaynaklarımızı koruyor",
                "🌍 Daha iyi bir gezegen için birlikte"
            ],
            heroTag: "🌿 Yeşil ve sürdürülebilir bir geleceğe doğru",
            heroTitle: 'Yeşil ekonomi sadece bir fikir değil,<br>hayatın <span>geleceğidir</span>',
            heroText: "Yeşil ekonomiyi keşfedin ve gezegenimiz için daha iyi bir gelecek oluşturan sürdürülebilir çözümleri öğrenin.",
            heroBtn1: "Yeşil Ekonomiyi Keşfet",
            heroBtn2: "Bölümleri İncele",
            introLabel: "GEZEGENİMİZİN GELECEĞİ",
            introTitle: 'Değişim bir adımla <span>sürdürülebilirliğe</span> başlar',
            introText: "Yeşil ekonomi, doğal kaynakların sorumlu kullanımı ve temiz çözümler aracılığıyla ekonomik kalkınma ile çevre koruma arasında denge sağlar.",
            highlightTitle: "Tek Gezegen.. Tek Gelecek",
            highlightText: "Bugünkü sorumluluğumuz yarının kaynaklarını korumaktır.",
            sectionsLabel: "DAHA FAZLASINI KEŞFET",
            sectionsTitle: '<span>Yeşil Ekonomi</span> Dünyasını Keşfet',
            sectionsText: "Sürdürülebilirliğin temel alanlarını ve daha iyi bir gelecek için nasıl katkıda bulunabileceğimizi öğrenin.",
            card1: "Yenilenebilir Enerji",
            desc1: "Güneş, rüzgar ve doğal kaynaklardan temiz enerji.",
            card2: "Sürdürülebilir Tarım",
            desc2: "Modern tarımla toprağı ve doğal kaynakları korumak.",
            card3: "Geri Dönüşüm",
            desc3: "Atıkları faydalı kaynaklara dönüştürmek.",
            card4: "Sürdürülebilir Ulaşım",
            desc4: "Çevre dostu ulaşım araçları.",
            card5: "Çevre Koruma",
            desc5: "Doğayı ve biyolojik çeşitliliği korumak.",
            card6: "Su ve Kaynaklar",
            desc6: "Su tasarrufu ve doğal kaynakların korunması.",
            card7: "Mısır ve Yeşil Gelecek",
            desc7: "Mısır'daki sürdürülebilir kalkınma projeleri.",
            card8: "Döngüsel Ekonomi",
            desc8: "Kaynakları yeniden kullanmak ve atıkları azaltmak.",
            card9: "Yeşil Teknoloji",
            desc9: "Çevreyi korumak için teknolojik yenilikler.",
            card10: "Çevresel Zorluklar",
            desc10: "Kirlilik, küresel ısınma ve iklim değişikliği.",
            card11: "Ülke Girişimleri",
            desc11: "Sürdürülebilir gelecek için ülkelerin çalışmaları.",
            more: "Daha Fazla Bilgi →",
            contactLabel: "İLETİŞİMDE KALALIM",
            contactTitle: "Bize Ulaşın",
            contactText: "GREENOVA ve yeşil ekonomi hakkında daha fazla bilgi almak için bizimle iletişime geçebilirsiniz.",
            contact: ["WhatsApp", "Facebook", "Instagram", "E-posta"],
            footerText: "Daha yeşil ve sürdürülebilir bir geleceğe birlikte."
        }

    };

    // =========================
    // CHANGE LANGUAGE
    // =========================

    function changeLanguage(lang) {

        const data = languages[lang];

        if (!data) return;

        document.documentElement.lang =
            lang === "AR" ? "ar" : lang === "EN" ? "en" : "tr";

        document.documentElement.dir =
            lang === "AR" ? "rtl" : "ltr";

        document.querySelectorAll(".nav-links a").forEach((link, i) => {
            if (data.nav[i]) link.textContent = data.nav[i];
        });

        const newsLabel = document.querySelector(".news-label");
        if (newsLabel) newsLabel.textContent = data.newsLabel;

        const newsGroup = document.querySelector(".news-group");

        if (newsGroup) {
            newsGroup.innerHTML = "";

            [...data.news, ...data.news].forEach(item => {
                const span = document.createElement("span");
                span.textContent = item;
                newsGroup.appendChild(span);
            });
        }

        const translations = [
            "heroTag", "heroTitle", "heroText",
            "heroBtn1", "heroBtn2",
            "introLabel", "introTitle", "introText",
            "highlightTitle", "highlightText",
            "sectionsLabel", "sectionsTitle", "sectionsText",
            "contactLabel", "contactTitle", "contactText",
            "footerText"
        ];

        translations.forEach(key => {
            const element = document.querySelector(`[data-i18n="${key}"]`);

            if (element && data[key]) {
                element.innerHTML = data[key];
            }
        });

        for (let i = 1; i <= 11; i++) {
            const title = document.querySelector(`[data-i18n="card${i}"]`);
            const description = document.querySelector(`[data-i18n="desc${i}"]`);

            if (title) title.textContent = data[`card${i}`];
            if (description) description.textContent = data[`desc${i}`];
        }

        document.querySelectorAll(".section-card b").forEach(element => {
            element.textContent = data.more;
        });

        document.querySelectorAll(".contact-links a").forEach((link, i) => {
            if (data.contact[i]) {
                link.textContent = data.contact[i];
            }
        });

        document.querySelectorAll(".language button").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.lang === lang
            );
        });

        localStorage.setItem("greenovaLanguage", lang);
    }

    // =========================
    // LANGUAGE BUTTONS
    // =========================

    document.querySelectorAll(".language button").forEach(button => {
        button.addEventListener("click", function () {
            changeLanguage(this.dataset.lang);
        });
    });

    // =========================
    // MOBILE MENU
    // =========================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.textContent = isOpen ? "✕" : "☰";
            menuToggle.setAttribute("aria-expanded", isOpen);
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.textContent = "☰";
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

    }

    // =========================
    // RESTORE SAVED LANGUAGE
    // =========================

    const savedLanguage =
        localStorage.getItem("greenovaLanguage") || "AR";

    changeLanguage(savedLanguage);

});
