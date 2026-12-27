document.addEventListener("DOMContentLoaded", () => {

    /* =========================================================
       01. SETTINGS
    ========================================================= */

    /*
        Public կայքի հիմնական լեզուն English է։
        HY / RU / EN կոճակներով օգտատերը կարող է
        փոխել ամբողջ կայքի լեզուն։
    */

    const DEFAULT_LANGUAGE = "en";

    const WHATSAPP_PHONE = "37498400729";


    /* =========================================================
       02. HELPERS
    ========================================================= */

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);


    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];


    function setText(selector, value, parent = document) {

        const element = $(selector, parent);

        if (!element || value === undefined) {
            return;
        }

        element.textContent = value;
    }


    function setTexts(selector, values, parent = document) {

        $$(selector, parent).forEach((element, index) => {

            if (values[index] !== undefined) {

                element.textContent =
                    values[index];

            }

        });

    }


    /* =========================================================
       03. TRANSLATIONS
    ========================================================= */

    const translations = {

        /* =====================================================
           ARMENIAN
        ===================================================== */

        hy: {

            pageTitle:
                "KNOWME Studio | AI և Կիբեռանվտանգություն Հայաստանում",

            metaDescription:
                "KNOWME Studio-ն ստեղծում է անվտանգ թվային լուծումներ՝ համադրելով AI Engineering-ը, կիբեռանվտանգությունը և ժամանակակից վեբ մշակումն Հայաստանում։",


            nav: [
                "Գլխավոր",
                "Ծառայություններ",
                "Աշխատանքներ",
                "Գներ",
                "Կապ"
            ],


            hero: {

                badge:
                    "AI և կիբեռանվտանգության ստուդիա",

                title:
                    "AI Engineering և կիբեռանվտանգության լուծումներ",

                description:
                    "Ստեղծում ենք անվտանգ և բարձր արտադրողականությամբ թվային լուծումներ՝ համադրելով ժամանակակից վեբ մշակում, AI ինտեգրում և կիբեռանվտանգության սկզբունքներ։",

                contact:
                    "Կապվել ինձ հետ",

                projects:
                    "Տեսնել աշխատանքները",

                prices:
                    "Տեսնել գները"

            },


            services: {

                title:
                    "Ի՞նչ եմ պատրաստում",

                description:
                    "Կայքեր փոքր բիզնեսների, մասնագետների և անհատական նախագծերի համար։",

                cards: [

                    {
                        title: "Business Website",

                        text:
                            "Ժամանակակից կայք՝ ձեր բիզնեսը ինտերնետում ներկայացնելու համար։"
                    },

                    {
                        title: "Landing Page",

                        text:
                            "Մեկ էջանոց արագ և գեղեցիկ կայք ծառայության կամ ապրանքի համար։"
                    },

                    {
                        title: "Portfolio",

                        text:
                            "Անհատական portfolio՝ ձեր աշխատանքները ներկայացնելու համար։"
                    },

                    {
                        title: "Menu / Catalog",

                        text:
                            "Ապրանքների, ծառայությունների կամ մենյուի ժամանակակից կատալոգ։"
                    },

                    {
                        title: "Contact Website",

                        text:
                            "Պարզ և արագ կայք՝ ձեր բիզնեսի և կապի հիմնական տվյալներով։"
                    }

                ]

            },


            why: {

                title:
                    "Ինչու՞ ընտրել ինձ",

                description:
                    "Նպատակս պարզապես կայք ստեղծելը չէ։ Կայքը պետք է լինի արագ, գեղեցիկ, հասկանալի և հարմար օգտագործողի համար։",

                cards: [

                    {
                        title: "Մատչելի գներ",

                        text:
                            "Փոքր բիզնեսների համար առաջարկում եմ մատչելի և արդյունավետ լուծումներ։"
                    },

                    {
                        title: "Mobile-friendly",

                        text:
                            "Կայքը ճիշտ կաշխատի համակարգչով, պլանշետով և հեռախոսով։"
                    },

                    {
                        title: "Ժամանակակից դիզայն",

                        text:
                            "Մաքուր, ժամանակակից և պրոֆեսիոնալ տեսք։"
                    },

                    {
                        title: "Արագ աշխատանք",

                        text:
                            "Կայքը կառուցվում է թեթև և արագ աշխատող տեխնոլոգիաներով։"
                    },

                    {
                        title: "Անվտանգություն",

                        text:
                            "Կայքի կառուցման ժամանակ հաշվի են առնվում անվտանգության հիմնական կանոնները։"
                    },

                    {
                        title: "Հետագա թարմացումներ",

                        text:
                            "Կայքը հետագայում հնարավոր է զարգացնել և ավելացնել նոր հնարավորություններ։"
                    }

                ]

            },


            projects: {

                badge:
                    "Պորտֆոլիո",

                title:
                    "Իմ աշխատանքները",

                description:
                    "Կայքերի օրինակներ, որոնք ցույց են տալիս իմ աշխատանքի ոճն ու հնարավորությունները։",

                cards: [

                    {
                        previewLabel:
                            "BUSINESS",

                        previewTitle:
                            "Business Website",

                        previewText:
                            "Ժամանակակից բիզնես կայք",

                        previewButton:
                            "Տեսնել",

                        type:
                            "Business Website",

                        title:
                            "Փոքր բիզնեսի կայք",

                        text:
                            "Ժամանակակից և responsive կայք՝ ծառայությունները ներկայացնելու համար։",

                        link:
                            "Դիտել նախագիծը →"
                    },

                    {
                        previewLabel:
                            "PORTFOLIO",

                        previewTitle:
                            "Creative Portfolio",

                        previewText:
                            "Աշխատանքների ներկայացում",

                        previewButton:
                            "Դիտել",

                        type:
                            "Portfolio",

                        title:
                            "Անհատական Portfolio",

                        text:
                            "Մասնագետի աշխատանքները և ծառայությունները ներկայացնող կայք։",

                        link:
                            "Դիտել նախագիծը →"
                    },

                    {
                        previewLabel:
                            "MENU",

                        previewTitle:
                            "Restaurant Menu",

                        previewText:
                            "Թվային մենյու",

                        previewButton:
                            "Տեսնել մենյուն",

                        type:
                            "Menu / Catalog",

                        title:
                            "Digital Menu",

                        text:
                            "Հեռախոսների համար հարմարեցված թվային մենյու և կատալոգ։",

                        link:
                            "Դիտել նախագիծը →"
                    }

                ]

            },


            prices: {

                badge:
                    "Գներ",

                title:
                    "Գներ",

                description:
                    "Ընտրեք ձեր բիզնեսին համապատասխան տարբերակը։ Յուրաքանչյուր նախագիծ կարող է հարմարեցվել ձեր պահանջներին։",

                recommended:
                    "Առաջարկվող",

                cards: [

                    {
                        plan: "Starter",

                        title:
                            "Պարզ կայք",

                        description:
                            "Հարմար է անհատների և փոքր բիզնեսների համար։",

                        from:
                            "սկսած",

                        features: [
                            "✓ 1 էջանոց կայք",
                            "✓ Ժամանակակից դիզայն",
                            "✓ Mobile-friendly",
                            "✓ Contact information",
                            "✓ Արագ loading",
                            "✓ Basic SEO"
                        ],

                        button:
                            "Պատվիրել"
                    },

                    {
                        plan:
                            "Business",

                        title:
                            "Բիզնես կայք",

                        description:
                            "Ավելի ամբողջական լուծում՝ ձեր բիզնեսը ինտերնետում ներկայացնելու համար։",

                        from:
                            "սկսած",

                        features: [
                            "✓ Մինչև 5 էջ",
                            "✓ Responsive design",
                            "✓ Ծառայությունների բաժին",
                            "✓ Portfolio / Gallery",
                            "✓ Contact section",
                            "✓ SEO հիմունքներ",
                            "✓ Basic security setup",
                            "✓ Հետագա փոքր թարմացումներ"
                        ],

                        button:
                            "Ընտրել Business"
                    },

                    {
                        plan:
                            "Custom",

                        title:
                            "Անհատական նախագիծ",

                        description:
                            "Կայք՝ ձեր հատուկ պահանջներին համապատասխան։",

                        customPrice:
                            "Պայմանագրային",

                        features: [
                            "✓ Անհատական դիզայն",
                            "✓ Բազմաթիվ էջեր",
                            "✓ Custom functionality",
                            "✓ Forms",
                            "✓ API integration",
                            "✓ Backend-ի հնարավորություն",
                            "✓ Հետագա զարգացում"
                        ],

                        button:
                            "Քննարկել նախագիծը"
                    }

                ]

            },



            faq: {

                badge:
                    "ՀՏՀ",

                title:
                    "Հաճախ տրվող հարցեր",

                description:
                    "Կայքերի պատրաստման, գների, թարմացումների և անվտանգության մասին հաճախ տրվող հարցեր։",

                items: [

                    {
                        question:
                            "Որքա՞ն արժե կայքի պատրաստումը։",

                        answer:
                            "Starter կայքերը սկսվում են 35,000 դրամից, Business կայքերը՝ 70,000 դրամից։ Custom նախագծերի գինը որոշվում է պահանջները քննարկելուց հետո։"
                    },

                    {
                        question:
                            "Որքա՞ն ժամանակ է պահանջվում կայք պատրաստելու համար։",

                        answer:
                            "Ժամկետը կախված է նախագծի չափից և բարդությունից։ Պահանջները քննարկելուց հետո կարող եմ նշել մոտավոր պատրաստման ժամկետը։"
                    },

                    {
                        question:
                            "Կայքը կաշխատի՞ հեռախոսով և պլանշետով։",

                        answer:
                            "Այո։ Կայքերը հարմարեցվում են համակարգիչների, պլանշետների և բջջային հեռախոսների համար։"
                    },

                    {
                        question:
                            "Հնարավո՞ր է հետո թարմացնել կամ զարգացնել կայքը։",

                        answer:
                            "Այո։ Հետագայում հնարավոր է ավելացնել նոր էջեր, բաժիններ և ֆունկցիոնալություն։"
                    },

                    {
                        question:
                            "Ապահովո՞ւմ եք կայքի անվտանգությունը։",

                        answer:
                            "Այո։ Կիրառվում են անվտանգության հիմնական կարգավորումներ և անվտանգ մշակման սկզբունքներ։ Պաշտպանության մակարդակը կախված է կայքի կառուցվածքից և hosting-ից։"
                    },

                    {
                        question:
                            "Ինչպե՞ս կապվել KNOWME Studio-ի հետ։",

                        answer:
                            "Կարող եք կապվել Telegram-ով կամ WhatsApp-ով՝ օգտագործելով ստորև գտնվող Contact բաժինը։"
                    }

                ]

            },

            contact: {

                badge:
                    "Կապ",

                title:
                    "Եկեք քննարկենք ձեր կայքը",

                description:
                    "Ունե՞ք կայքի գաղափար կամ ցանկանում եք ներկայացնել ձեր բիզնեսը ինտերնետում։ Գրեք ինձ, և միասին կընտրենք ամենահարմար լուծումը։",

                infoTitle:
                    "Կապի տարբերակներ",

                intro:
                    "Կարող եք գրել Telegram-ով կամ WhatsApp-ով։ Email-ը կավելացվի շուտով։",

                whatsapp:
                    "Գրել WhatsApp-ով",

                whatsappMessage:
                    "Բարև, ցանկանում եմ քննարկել կայքի պատրաստման նախագիծ։",

                emailSoon:
                    "Կավելացվի շուտով",

                status:
                    "Բաց եմ նոր նախագծերի համար",

                labels: [
                    "Անուն",
                    "Email",
                    "Ինչպիսի՞ կայք է ձեզ պետք",
                    "Նկարագրեք նախագիծը"
                ],

                namePlaceholder:
                    "Ձեր անունը",

                emailPlaceholder:
                    "example@email.com",

                messagePlaceholder:
                    "Օրինակ՝ ինձ պետք է 3 էջանոց կայք իմ բիզնեսի համար...",

                options: [
                    "Ընտրեք տարբերակը",
                    "Landing Page",
                    "Business Website",
                    "Portfolio",
                    "Menu / Catalog",
                    "Custom Project"
                ],

                submit:
                    "Ուղարկել հաղորդագրությունը",

                demo:
                    "Demo նախագիծը շուտով կավելացվի"

            },


            top:
                "Վերև"

        },


        /* =====================================================
           ENGLISH
        ===================================================== */

        en: {

            pageTitle:
                "KNOWME Studio | AI Engineering & Cybersecurity in Armenia",

            metaDescription:
                "KNOWME Studio builds secure digital experiences through AI engineering, cybersecurity and modern web development in Armenia.",


            nav: [
                "Home",
                "Services",
                "Projects",
                "Prices",
                "Contact"
            ],


            hero: {

                badge:
                    "AI & Cybersecurity Studio",

                title:
                    "AI Engineering & Cybersecurity Solutions",

                description:
                    "We build secure, high-performance digital solutions by combining modern web development, AI integration and practical cybersecurity.",

                contact:
                    "Contact me",

                projects:
                    "View projects",

                prices:
                    "View prices"

            },


            services: {

                title:
                    "What I build",

                description:
                    "Websites for small businesses, professionals and individual projects.",

                cards: [

                    {
                        title:
                            "Business Website",

                        text:
                            "A modern website for presenting your business online."
                    },

                    {
                        title:
                            "Landing Page",

                        text:
                            "A fast and beautiful one-page website for a product or service."
                    },

                    {
                        title:
                            "Portfolio",

                        text:
                            "A personal portfolio for presenting your work and skills."
                    },

                    {
                        title:
                            "Menu / Catalog",

                        text:
                            "A modern catalog for products, services or digital menus."
                    },

                    {
                        title:
                            "Contact Website",

                        text:
                            "A simple and fast website with your business and contact information."
                    }

                ]

            },


            why: {

                title:
                    "Why choose me",

                description:
                    "My goal is not simply to build a website. It should be fast, attractive, clear and convenient for users.",

                cards: [

                    {
                        title:
                            "Affordable pricing",

                        text:
                            "Affordable and effective solutions for small businesses."
                    },

                    {
                        title:
                            "Mobile-friendly",

                        text:
                            "Your website will work properly on desktop, tablet and mobile."
                    },

                    {
                        title:
                            "Modern design",

                        text:
                            "A clean, modern and professional appearance."
                    },

                    {
                        title:
                            "Fast performance",

                        text:
                            "Websites are built using lightweight and fast technologies."
                    },

                    {
                        title:
                            "Security",

                        text:
                            "Basic security principles are considered during development."
                    },

                    {
                        title:
                            "Future updates",

                        text:
                            "Your website can later be expanded with new features."
                    }

                ]

            },


            projects: {

                badge:
                    "Portfolio",

                title:
                    "My work",

                description:
                    "Examples showing my design style and website development capabilities.",

                cards: [

                    {
                        previewLabel:
                            "BUSINESS",

                        previewTitle:
                            "Business Website",

                        previewText:
                            "Modern company website",

                        previewButton:
                            "Learn More",

                        type:
                            "Business Website",

                        title:
                            "Small Business Website",

                        text:
                            "A modern responsive website for presenting business services.",

                        link:
                            "View project →"
                    },

                    {
                        previewLabel:
                            "PORTFOLIO",

                        previewTitle:
                            "Creative Portfolio",

                        previewText:
                            "Personal work showcase",

                        previewButton:
                            "View Work",

                        type:
                            "Portfolio",

                        title:
                            "Personal Portfolio",

                        text:
                            "A clean website presenting a professional's work and services.",

                        link:
                            "View project →"
                    },

                    {
                        previewLabel:
                            "MENU",

                        previewTitle:
                            "Restaurant Menu",

                        previewText:
                            "Digital menu",

                        previewButton:
                            "View Menu",

                        type:
                            "Menu / Catalog",

                        title:
                            "Digital Menu",

                        text:
                            "A mobile-friendly digital menu and product catalog.",

                        link:
                            "View project →"
                    }

                ]

            },


            prices: {

                badge:
                    "Pricing",

                title:
                    "Prices",

                description:
                    "Choose the option that fits your business. Every project can be customized to your requirements.",

                recommended:
                    "Recommended",

                cards: [

                    {
                        plan:
                            "Starter",

                        title:
                            "Simple Website",

                        description:
                            "Suitable for individuals and small businesses.",

                        from:
                            "starting from",

                        features: [
                            "✓ 1-page website",
                            "✓ Modern design",
                            "✓ Mobile-friendly",
                            "✓ Contact information",
                            "✓ Fast loading",
                            "✓ Basic SEO"
                        ],

                        button:
                            "Order"
                    },

                    {
                        plan:
                            "Business",

                        title:
                            "Business Website",

                        description:
                            "A more complete solution for presenting your business online.",

                        from:
                            "starting from",

                        features: [
                            "✓ Up to 5 pages",
                            "✓ Responsive design",
                            "✓ Services section",
                            "✓ Portfolio / Gallery",
                            "✓ Contact section",
                            "✓ Basic SEO",
                            "✓ Basic security setup",
                            "✓ Small future updates"
                        ],

                        button:
                            "Choose Business"
                    },

                    {
                        plan:
                            "Custom",

                        title:
                            "Custom Project",

                        description:
                            "A website created specifically for your requirements.",

                        customPrice:
                            "Custom price",

                        features: [
                            "✓ Custom design",
                            "✓ Multiple pages",
                            "✓ Custom functionality",
                            "✓ Forms",
                            "✓ API integration",
                            "✓ Backend possibility",
                            "✓ Future development"
                        ],

                        button:
                            "Discuss project"
                    }

                ]

            },



            faq: {

                badge:
                    "FAQ",

                title:
                    "Frequently Asked Questions",

                description:
                    "Common questions about website development, pricing, updates and security.",

                items: [

                    {
                        question:
                            "How much does a website cost?",

                        answer:
                            "Starter websites begin at 35,000 AMD. Business websites begin at 70,000 AMD. Custom projects are priced after discussing the requirements."
                    },

                    {
                        question:
                            "How long does website development take?",

                        answer:
                            "Development time depends on the size and complexity of the project. After discussing the requirements, I can provide an estimated timeline."
                    },

                    {
                        question:
                            "Will my website work on mobile devices?",

                        answer:
                            "Yes. Websites are designed to work properly on desktop computers, tablets and mobile phones."
                    },

                    {
                        question:
                            "Can the website be updated later?",

                        answer:
                            "Yes. The website can be expanded later with new pages, sections and functionality."
                    },

                    {
                        question:
                            "Do you provide website security?",

                        answer:
                            "Yes. Basic security configuration and secure development practices are applied. The exact level of protection depends on the website architecture and hosting environment."
                    },

                    {
                        question:
                            "How can I contact KNOWME Studio?",

                        answer:
                            "You can contact KNOWME Studio through Telegram or WhatsApp using the contact section below."
                    }

                ]

            },

            contact: {

                badge:
                    "Contact",

                title:
                    "Let's discuss your website",

                description:
                    "Have a website idea or want to present your business online? Send me a message and we will find the right solution.",

                infoTitle:
                    "Contact options",

                intro:
                    "You can contact me through Telegram or WhatsApp. Email will be available soon.",

                whatsapp:
                    "Write on WhatsApp",

                whatsappMessage:
                    "Hello, I would like to discuss a website project.",

                emailSoon:
                    "Coming soon",

                status:
                    "Available for new projects",

                labels: [
                    "Name",
                    "Email",
                    "What type of website do you need?",
                    "Describe your project"
                ],

                namePlaceholder:
                    "Your name",

                emailPlaceholder:
                    "example@email.com",

                messagePlaceholder:
                    "For example: I need a 3-page website for my business...",

                options: [
                    "Choose an option",
                    "Landing Page",
                    "Business Website",
                    "Portfolio",
                    "Menu / Catalog",
                    "Custom Project"
                ],

                submit:
                    "Send message",

                demo:
                    "Demo project will be available soon"

            },


            top:
                "Top"

        },


        /* =====================================================
           RUSSIAN
        ===================================================== */

        ru: {

            pageTitle:
                "KNOWME Studio | AI и Кибербезопасность в Армении",

            metaDescription:
                "KNOWME Studio создаёт безопасные цифровые решения, объединяя AI Engineering, кибербезопасность и современную веб-разработку в Армении.",


            nav: [
                "Главная",
                "Услуги",
                "Работы",
                "Цены",
                "Контакты"
            ],


            hero: {

                badge:
                    "Студия AI и кибербезопасности",

                title:
                    "Решения в области AI Engineering и кибербезопасности",

                description:
                    "Мы создаём безопасные и производительные цифровые решения, объединяя современную веб-разработку, интеграцию ИИ и практики кибербезопасности.",

                contact:
                    "Связаться со мной",

                projects:
                    "Посмотреть работы",

                prices:
                    "Смотреть цены"

            },


            services: {

                title:
                    "Что я создаю",

                description:
                    "Сайты для малого бизнеса, специалистов и индивидуальных проектов.",

                cards: [

                    {
                        title:
                            "Business Website",

                        text:
                            "Современный сайт для представления вашего бизнеса в интернете."
                    },

                    {
                        title:
                            "Landing Page",

                        text:
                            "Быстрый и красивый одностраничный сайт для продукта или услуги."
                    },

                    {
                        title:
                            "Portfolio",

                        text:
                            "Персональное портфолио для демонстрации ваших работ."
                    },

                    {
                        title:
                            "Menu / Catalog",

                        text:
                            "Современный каталог товаров, услуг или цифрового меню."
                    },

                    {
                        title:
                            "Contact Website",

                        text:
                            "Простой и быстрый сайт с информацией о бизнесе и контактами."
                    }

                ]

            },


            why: {

                title:
                    "Почему выбрать меня",

                description:
                    "Моя цель — не просто создать сайт. Он должен быть быстрым, красивым, понятным и удобным для пользователя.",

                cards: [

                    {
                        title:
                            "Доступные цены",

                        text:
                            "Эффективные и доступные решения для малого бизнеса."
                    },

                    {
                        title:
                            "Mobile-friendly",

                        text:
                            "Сайт будет корректно работать на компьютере, планшете и телефоне."
                    },

                    {
                        title:
                            "Современный дизайн",

                        text:
                            "Чистый, современный и профессиональный внешний вид."
                    },

                    {
                        title:
                            "Высокая скорость",

                        text:
                            "Сайт создаётся с использованием лёгких и быстрых технологий."
                    },

                    {
                        title:
                            "Безопасность",

                        text:
                            "При разработке учитываются основные принципы безопасности."
                    },

                    {
                        title:
                            "Дальнейшие обновления",

                        text:
                            "Сайт можно развивать и добавлять новые возможности."
                    }

                ]

            },


            projects: {

                badge:
                    "Портфолио",

                title:
                    "Мои работы",

                description:
                    "Примеры сайтов, показывающие мой стиль и возможности разработки.",

                cards: [

                    {
                        previewLabel:
                            "BUSINESS",

                        previewTitle:
                            "Business Website",

                        previewText:
                            "Современный сайт компании",

                        previewButton:
                            "Подробнее",

                        type:
                            "Business Website",

                        title:
                            "Сайт для малого бизнеса",

                        text:
                            "Современный адаптивный сайт для представления услуг бизнеса.",

                        link:
                            "Посмотреть проект →"
                    },

                    {
                        previewLabel:
                            "PORTFOLIO",

                        previewTitle:
                            "Creative Portfolio",

                        previewText:
                            "Демонстрация работ",

                        previewButton:
                            "Смотреть",

                        type:
                            "Portfolio",

                        title:
                            "Персональное портфолио",

                        text:
                            "Чистый сайт для представления работ и услуг специалиста.",

                        link:
                            "Посмотреть проект →"
                    },

                    {
                        previewLabel:
                            "MENU",

                        previewTitle:
                            "Restaurant Menu",

                        previewText:
                            "Цифровое меню",

                        previewButton:
                            "Открыть меню",

                        type:
                            "Menu / Catalog",

                        title:
                            "Digital Menu",

                        text:
                            "Цифровое меню и каталог, адаптированные для мобильных устройств.",

                        link:
                            "Посмотреть проект →"
                    }

                ]

            },


            prices: {

                badge:
                    "Цены",

                title:
                    "Цены",

                description:
                    "Выберите вариант, подходящий вашему бизнесу. Каждый проект можно адаптировать под ваши требования.",

                recommended:
                    "Рекомендуем",

                cards: [

                    {
                        plan:
                            "Starter",

                        title:
                            "Простой сайт",

                        description:
                            "Подходит для частных специалистов и малого бизнеса.",

                        from:
                            "от",

                        features: [
                            "✓ 1 страница",
                            "✓ Современный дизайн",
                            "✓ Mobile-friendly",
                            "✓ Контактная информация",
                            "✓ Быстрая загрузка",
                            "✓ Basic SEO"
                        ],

                        button:
                            "Заказать"
                    },

                    {
                        plan:
                            "Business",

                        title:
                            "Бизнес-сайт",

                        description:
                            "Более полное решение для представления вашего бизнеса.",

                        from:
                            "от",

                        features: [
                            "✓ До 5 страниц",
                            "✓ Responsive design",
                            "✓ Раздел услуг",
                            "✓ Portfolio / Gallery",
                            "✓ Контактный раздел",
                            "✓ Основы SEO",
                            "✓ Basic security setup",
                            "✓ Небольшие дальнейшие обновления"
                        ],

                        button:
                            "Выбрать Business"
                    },

                    {
                        plan:
                            "Custom",

                        title:
                            "Индивидуальный проект",

                        description:
                            "Сайт под ваши специальные требования.",

                        customPrice:
                            "По договорённости",

                        features: [
                            "✓ Индивидуальный дизайн",
                            "✓ Несколько страниц",
                            "✓ Custom functionality",
                            "✓ Формы",
                            "✓ API integration",
                            "✓ Возможность backend",
                            "✓ Дальнейшее развитие"
                        ],

                        button:
                            "Обсудить проект"
                    }

                ]

            },



            faq: {

                badge:
                    "FAQ",

                title:
                    "Часто задаваемые вопросы",

                description:
                    "Частые вопросы о разработке сайтов, ценах, обновлениях и безопасности.",

                items: [

                    {
                        question:
                            "Сколько стоит создание сайта?",

                        answer:
                            "Стоимость Starter-сайта начинается от 35 000 AMD, Business-сайта — от 70 000 AMD. Цена индивидуального проекта определяется после обсуждения требований."
                    },

                    {
                        question:
                            "Сколько времени занимает разработка сайта?",

                        answer:
                            "Срок зависит от размера и сложности проекта. После обсуждения требований я смогу назвать примерный срок разработки."
                    },

                    {
                        question:
                            "Будет ли сайт работать на мобильных устройствах?",

                        answer:
                            "Да. Сайты адаптируются для компьютеров, планшетов и мобильных телефонов."
                    },

                    {
                        question:
                            "Можно ли обновлять сайт в будущем?",

                        answer:
                            "Да. В дальнейшем можно добавлять новые страницы, разделы и функциональность."
                    },

                    {
                        question:
                            "Вы обеспечиваете безопасность сайта?",

                        answer:
                            "Да. Применяются базовые настройки безопасности и безопасные принципы разработки. Точный уровень защиты зависит от архитектуры сайта и хостинга."
                    },

                    {
                        question:
                            "Как связаться с KNOWME Studio?",

                        answer:
                            "Вы можете связаться с KNOWME Studio через Telegram или WhatsApp, используя раздел контактов ниже."
                    }

                ]

            },

            contact: {

                badge:
                    "Контакты",

                title:
                    "Давайте обсудим ваш сайт",

                description:
                    "Есть идея сайта или хотите представить свой бизнес в интернете? Напишите мне, и мы подберём подходящее решение.",

                infoTitle:
                    "Способы связи",

                intro:
                    "Вы можете написать мне в Telegram или WhatsApp. Email будет добавлен позже.",

                whatsapp:
                    "Написать в WhatsApp",

                whatsappMessage:
                    "Здравствуйте, я хотел бы обсудить создание сайта.",

                emailSoon:
                    "Скоро",

                status:
                    "Открыт для новых проектов",

                labels: [
                    "Имя",
                    "Email",
                    "Какой сайт вам нужен?",
                    "Опишите проект"
                ],

                namePlaceholder:
                    "Ваше имя",

                emailPlaceholder:
                    "example@email.com",

                messagePlaceholder:
                    "Например: мне нужен сайт из 3 страниц для моего бизнеса...",

                options: [
                    "Выберите вариант",
                    "Landing Page",
                    "Business Website",
                    "Portfolio",
                    "Menu / Catalog",
                    "Custom Project"
                ],

                submit:
                    "Отправить сообщение",

                demo:
                    "Демо-проект скоро будет доступен"

            },


            top:
                "Наверх"

        }

    };


    /* =========================================================
       04. CURRENT LANGUAGE
    ========================================================= */

    let currentLanguage =
        localStorage.getItem("site-language");


    if (!translations[currentLanguage]) {

        currentLanguage =
            DEFAULT_LANGUAGE;

    }


    /* =========================================================
       05. CHANGE LANGUAGE
    ========================================================= */

    function changeLanguage(language) {

        const t =
            translations[language];


        if (!t) {
            return;
        }


        currentLanguage =
            language;


        /* PAGE */

        document.documentElement.lang =
            language;


        document.title =
            t.pageTitle;


        const metaDescription =
            $('meta[name="description"]');


        if (metaDescription) {

            metaDescription.content =
                t.metaDescription;

        }


        /* =====================================================
           NAV
        ===================================================== */

        setTexts(
            "nav ul a",
            t.nav
        );


        /* =====================================================
           HERO
        ===================================================== */

        setText(
            ".hero-badge",
            t.hero.badge
        );


        setText(
            ".hero-text h1",
            t.hero.title
        );


        setText(
            ".hero-text p",
            t.hero.description
        );


        setText(
            ".primary-button",
            t.hero.contact
        );


        setText(
            ".secondary-button",
            t.hero.projects
        );


        setText(
            ".bonus-button",
            t.hero.prices
        );


        /* =====================================================
           SERVICES
        ===================================================== */

        setText(
            "#services h2",
            t.services.title
        );


        setText(
            "#services .section-description",
            t.services.description
        );


        $$(".service-card")
            .forEach((card, index) => {

                const data =
                    t.services.cards[index];


                if (!data) {
                    return;
                }


                setText(
                    "h3",
                    data.title,
                    card
                );


                setText(
                    "p",
                    data.text,
                    card
                );

            });


        /* =====================================================
           WHY ME
        ===================================================== */

        setText(
            "#why-me h2",
            t.why.title
        );


        setText(
            "#why-me .section-description",
            t.why.description
        );


        $$(".advantage-card")
            .forEach((card, index) => {

                const data =
                    t.why.cards[index];


                if (!data) {
                    return;
                }


                setText(
                    "h3",
                    data.title,
                    card
                );


                setText(
                    "p",
                    data.text,
                    card
                );

            });


        /* =====================================================
           PROJECTS
        ===================================================== */

        setText(
            "#projects .section-badge",
            t.projects.badge
        );


        setText(
            "#projects h2",
            t.projects.title
        );


        setText(
            "#projects .section-description",
            t.projects.description
        );


        $$(".project-card")
            .forEach((card, index) => {

                const data =
                    t.projects.cards[index];


                if (!data) {
                    return;
                }


                setText(
                    ".preview-label",
                    data.previewLabel,
                    card
                );


                setText(
                    ".project-preview h3",
                    data.previewTitle,
                    card
                );


                setText(
                    ".project-preview p",
                    data.previewText,
                    card
                );


                setText(
                    ".fake-button",
                    data.previewButton,
                    card
                );


                setText(
                    ".project-type",
                    data.type,
                    card
                );


                setText(
                    ".project-info h3",
                    data.title,
                    card
                );


                setText(
                    ".project-info p",
                    data.text,
                    card
                );


                setText(
                    ".project-link",
                    data.link,
                    card
                );

            });


        /* =====================================================
           PRICES
        ===================================================== */

        setText(
            "#prices .section-badge",
            t.prices.badge
        );


        setText(
            "#prices h2",
            t.prices.title
        );


        setText(
            "#prices .section-description",
            t.prices.description
        );


        setText(
            ".recommended-badge",
            t.prices.recommended
        );


        $$(".price-card")
            .forEach((card, index) => {

                const data =
                    t.prices.cards[index];


                if (!data) {
                    return;
                }


                setText(
                    ".price-plan",
                    data.plan,
                    card
                );


                setText(
                    ".price-card-top h3",
                    data.title,
                    card
                );


                setText(
                    ".price-card-top p",
                    data.description,
                    card
                );


                const from =
                    $(".price-from", card);


                if (
                    from &&
                    data.from
                ) {

                    from.textContent =
                        data.from;

                }


                /*
                    Starter և Business-ի գումարները
                    չենք փոխում։

                    Custom-ի text-ը փոխում ենք։
                */

                if (
                    index === 2 &&
                    data.customPrice
                ) {

                    setText(
                        ".price strong",
                        data.customPrice,
                        card
                    );

                }


                setTexts(
                    ".price-features li",
                    data.features,
                    card
                );


                setText(
                    ".price-button",
                    data.button,
                    card
                );

            });


        /* =====================================================
           FAQ
        ===================================================== */

        setText(
            "#faq .section-badge",
            t.faq.badge
        );


        setText(
            "#faq h2",
            t.faq.title
        );


        setText(
            "#faq .section-description",
            t.faq.description
        );


        $$(".faq-item")
            .forEach((item, index) => {

                const data =
                    t.faq.items[index];


                if (!data) {
                    return;
                }


                setText(
                    "summary",
                    data.question,
                    item
                );


                setText(
                    "p",
                    data.answer,
                    item
                );

            });


        /* =====================================================
           CONTACT
        ===================================================== */

        setText(
            "#contact .section-badge",
            t.contact.badge
        );


        setText(
            "#contact h2",
            t.contact.title
        );


        setText(
            "#contact .section-description",
            t.contact.description
        );


        setText(
            ".contact-info h3",
            t.contact.infoTitle
        );


        setText(
            ".contact-intro",
            t.contact.intro
        );


        /* =====================================================
           WHATSAPP
        ===================================================== */

        const whatsappLink =
            $('a[href^="https://wa.me/"]');


        if (whatsappLink) {

            const whatsappText =
                $("strong", whatsappLink);


            if (whatsappText) {

                whatsappText.textContent =
                    t.contact.whatsapp;

            }


            const encodedMessage =
                encodeURIComponent(
                    t.contact.whatsappMessage
                );


            whatsappLink.href =
                `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`;

        }


        /* =====================================================
           EMAIL
        ===================================================== */

        /*
            Email-ը ներկայում link չէ,
            դրա համար գտնում ենք contact-method div-ը։
        */

        const nonLinkMethods =
            $$("#contact .contact-method:not(a)");


        if (nonLinkMethods.length) {

            const emailStrong =
                $("strong", nonLinkMethods[0]);


            if (emailStrong) {

                emailStrong.textContent =
                    t.contact.emailSoon;

            }

        }


        /* =====================================================
           STATUS
        ===================================================== */

        const status =
            $(".contact-status");


        if (status) {

            status.innerHTML = "";


            const dot =
                document.createElement(
                    "span"
                );


            status.appendChild(dot);


            status.appendChild(
                document.createTextNode(
                    ` ${t.contact.status}`
                )
            );

        }


        /* =====================================================
           FORM LABELS
        ===================================================== */

        setTexts(
            "#contact .form-group label",
            t.contact.labels
        );


        /* INPUTS */

        const nameInput =
            $("#name");


        const emailInput =
            $("#email");


        const messageInput =
            $("#message");


        if (nameInput) {

            nameInput.placeholder =
                t.contact.namePlaceholder;

        }


        if (emailInput) {

            emailInput.placeholder =
                t.contact.emailPlaceholder;

        }


        if (messageInput) {

            messageInput.placeholder =
                t.contact.messagePlaceholder;

        }


        /* SELECT */

        const serviceSelect =
            $("#service");


        if (serviceSelect) {

            const options =
                $$(
                    "option",
                    serviceSelect
                );


            options.forEach(
                (option, index) => {

                    if (
                        t.contact.options[index]
                        !== undefined
                    ) {

                        option.textContent =
                            t.contact.options[index];

                    }

                }
            );

        }


        /* SUBMIT */

        setText(
            ".contact-submit",
            t.contact.submit
        );


        /* =====================================================
           LANGUAGE BUTTON ACTIVE STATE
        ===================================================== */

        $$(".language-btn")
            .forEach(button => {

                const isActive =
                    button.dataset.lang ===
                    language;


                button.classList.toggle(
                    "active",
                    isActive
                );


                button.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });


        /* BACK TO TOP TRANSLATION */

        const backToTop =
            $(".back-to-top");


        if (backToTop) {

            backToTop.setAttribute(
                "aria-label",
                t.top
            );


            backToTop.setAttribute(
                "title",
                t.top
            );

        }


        /* SAVE */

        localStorage.setItem(
            "site-language",
            language
        );

    }


    /* =========================================================
       06. LANGUAGE BUTTONS
    ========================================================= */

    $$(".language-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    changeLanguage(
                        button.dataset.lang
                    );

                }
            );

        });


    /* =========================================================
       07. BONUS CSS FROM JS
    ========================================================= */




    /* =========================================================
       08. INITIAL LANGUAGE
    ========================================================= */

    changeLanguage(
        currentLanguage
    );


    /* =========================================================
       09. PARALLAX
    ========================================================= */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    const finePointer =
        window.matchMedia(
            "(pointer: fine)"
        ).matches;


    function addParallax(
        section,
        xVariable,
        yVariable,
        strength
    ) {

        if (
            !section ||
            reducedMotion ||
            !finePointer
        ) {

            return;

        }


        section.addEventListener(
            "pointermove",
            event => {

                const rect =
                    section.getBoundingClientRect();


                const x =
                    (
                        event.clientX -
                        rect.left
                    ) /
                    rect.width -
                    0.5;


                const y =
                    (
                        event.clientY -
                        rect.top
                    ) /
                    rect.height -
                    0.5;


                section.style.setProperty(
                    xVariable,
                    `${x * strength}px`
                );


                section.style.setProperty(
                    yVariable,
                    `${y * strength}px`
                );

            }
        );


        section.addEventListener(
            "pointerleave",
            () => {

                section.style.setProperty(
                    xVariable,
                    "0px"
                );


                section.style.setProperty(
                    yVariable,
                    "0px"
                );

            }
        );

    }


    addParallax(
        $("#home"),
        "--hero-move-x",
        "--hero-move-y",
        16
    );


    addParallax(
        $("#prices"),
        "--prices-x",
        "--prices-y",
        9
    );


    addParallax(
        $("#contact"),
        "--contact-move-x",
        "--contact-move-y",
        10
    );


    /* =========================================================
       10. SCROLL REVEAL
    ========================================================= */

    const revealElements =
        $$(
            ".service-card," +
            ".advantage-card," +
            ".project-card," +
            ".price-card," +
            ".faq-item," +
            ".contact-info," +
            ".contact-form-wrapper"
        );


    if (
        "IntersectionObserver" in window &&
        !reducedMotion
    ) {

        revealElements.forEach(
            element => {

                element.classList.add(
                    "reveal-item"
                );

            }
        );


        const revealObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(
                        entry => {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target
                                    .classList.add(
                                        "is-visible"
                                    );


                                revealObserver
                                    .unobserve(
                                        entry.target
                                    );

                            }

                        }
                    );

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(
            element => {

                revealObserver.observe(
                    element
                );

            }
        );

    }


    /* =========================================================
       11. BONUS — ACTIVE NAVBAR
    ========================================================= */

    const navLinks =
        $$("nav ul a");


    const navSections =
        navLinks
            .map(link => {

                const selector =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !selector ||
                    !selector.startsWith("#")
                ) {

                    return null;

                }


                return $(
                    selector
                );

            })
            .filter(Boolean);


    function updateActiveNav() {

        const position =
            window.scrollY + 180;


        let currentSection =
            navSections[0]?.id ||
            "home";


        navSections.forEach(section => {

            if (
                position >=
                section.offsetTop
            ) {

                currentSection =
                    section.id;

            }

        });


        navLinks.forEach(link => {

            link.classList.toggle(
                "nav-current",
                link.getAttribute("href") ===
                `#${currentSection}`
            );

        });

    }


    updateActiveNav();


    window.addEventListener(
        "scroll",
        updateActiveNav,
        {
            passive: true
        }
    );


    /* =========================================================
       12. BONUS — SCROLL PROGRESS
    ========================================================= */

    const progressBar =
        document.createElement(
            "div"
        );


    progressBar.className =
        "site-scroll-progress";


    progressBar.setAttribute(
        "aria-hidden",
        "true"
    );


    document.body.appendChild(
        progressBar
    );


    function updateProgress() {

        const maxScroll =
            document.documentElement
                .scrollHeight -
            window.innerHeight;


        if (maxScroll <= 0) {

            progressBar.style.width =
                "0%";

            return;

        }


        const percent =
            (
                window.scrollY /
                maxScroll
            ) *
            100;


        progressBar.style.width =
            `${Math.min(
                100,
                Math.max(
                    0,
                    percent
                )
            )}%`;

    }


    updateProgress();


    window.addEventListener(
        "scroll",
        updateProgress,
        {
            passive: true
        }
    );


    /* =========================================================
       13. BONUS — TOAST
    ========================================================= */

    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        "js-toast";


    document.body.appendChild(
        toast
    );


    let toastTimer;


    function showToast(message) {

        clearTimeout(
            toastTimer
        );


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        toastTimer =
            setTimeout(
                () => {

                    toast.classList.remove(
                        "show"
                    );

                },
                2500
            );

    }


    /* =========================================================
       14. PROJECT PLACEHOLDER
    ========================================================= */

    $$(".project-link")
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const href =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !href ||
                        href === "#"
                    ) {

                        event.preventDefault();


                        showToast(
                            translations[
                                currentLanguage
                            ].contact.demo
                        );

                    }

                }
            );

        });


    /* =========================================================
       15. BONUS — LIVE PRICES TERMINAL
    ========================================================= */

    const terminalLines =
        $$(".prices-code-screen span");


    const terminalSets = [

        [
            'const project = "website";',
            "design.initialize();",
            "security.check();",
            "performance.optimize();",
            "deploy.production();"
        ],

        [
            "request.accepted();",
            "layout.build();",
            "responsive.test();",
            "seo.optimize();",
            "status = ONLINE;"
        ],

        [
            "client.idea();",
            "prototype.create();",
            "frontend.build();",
            "quality.check();",
            "project.ready();"
        ],

        [
            "connection.secure();",
            "assets.optimize();",
            "interface.render();",
            "system.ready();",
            "launch.website();"
        ]

    ];


    let terminalIndex = 0;


    if (
        terminalLines.length &&
        !reducedMotion
    ) {

        setInterval(
            () => {

                terminalIndex =
                    (
                        terminalIndex + 1
                    ) %
                    terminalSets.length;


                const current =
                    terminalSets[
                        terminalIndex
                    ];


                terminalLines.forEach(
                    (line, index) => {

                        if (
                            current[index]
                            !== undefined
                        ) {

                            line.textContent =
                                current[index];

                        }

                    }
                );

            },
            6000
        );

    }


    /* =========================================================
       16. BONUS — PRICE BUTTON → CONTACT
    ========================================================= */

    const priceCards =
        $$(".price-card");


    const serviceSelect =
        $("#service");


    const serviceByPrice = [
        "landing",
        "business",
        "custom"
    ];


    priceCards.forEach(
        (card, index) => {

            const button =
                $(".price-button", card);


            if (!button) {
                return;
            }


            button.addEventListener(
                "click",
                () => {

                    if (
                        serviceSelect &&
                        serviceByPrice[index]
                    ) {

                        serviceSelect.value =
                            serviceByPrice[index];

                    }


                    /*
                        Contact form հասնելուց հետո
                        Name input-ին փոքր focus
                    */

                    setTimeout(
                        () => {

                            const name =
                                $("#name");


                            if (name) {

                                name.focus({
                                    preventScroll: true
                                });

                            }

                        },
                        650
                    );

                }
            );

        }
    );


    /* =========================================================
       17. BONUS — BACK TO TOP
    ========================================================= */

    const backToTop =
        document.createElement(
            "button"
        );


    backToTop.type =
        "button";


    backToTop.className =
        "back-to-top";


    backToTop.innerHTML =
        "↑";


    document.body.appendChild(
        backToTop
    );


    function updateBackToTop() {

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 650
        );

    }


    updateBackToTop();


    window.addEventListener(
        "scroll",
        updateBackToTop,
        {
            passive: true
        }
    );


    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior:
                    reducedMotion
                        ? "auto"
                        : "smooth"

            });

        }
    );


    /*
        Back-to-top-ը ստեղծեցինք
        changeLanguage()-ից հետո,
        դրա համար հիմա տալիս ենք title-ը։
    */

    backToTop.setAttribute(
        "title",
        translations[
            currentLanguage
        ].top
    );


    backToTop.setAttribute(
        "aria-label",
        translations[
            currentLanguage
        ].top
    );


    /* =========================================================
       18. BONUS — SMOOTH INTERNAL LINKS
    ========================================================= */

    $$('a[href^="#"]')
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    const targetId =
                        link.getAttribute(
                            "href"
                        );


                    if (
                        !targetId ||
                        targetId === "#"
                    ) {

                        return;

                    }


                    const target =
                        $(targetId);


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    target.scrollIntoView({

                        behavior:
                            reducedMotion
                                ? "auto"
                                : "smooth",

                        block:
                            "start"

                    });

                }
            );

        });


    /* =========================================================
       14. KNOWME THREE.JS SCROLL JOURNEY
       One renderer / one canvas / scroll-driven scene transitions.
       Three.js is pinned to an exact release; no floating latest URL.
    ========================================================= */

    async function initKnowmeScrollJourney() {

        function installBrandAndProjectLiveControl() {
            const nav = document.querySelector("header nav");
            if (!nav) return;

            const brandHeading = nav.querySelector("h2");
            if (brandHeading) {
                brandHeading.classList.add("knowme-brand-title");
                if (!brandHeading.querySelector(".knowme-brand-k")) {
                    const brandRest = brandHeading.textContent.trim().replace(/^K/i, "") || "NOWME Studio";
                    const initial = document.createElement("span");
                    initial.className = "knowme-brand-k";
                    initial.textContent = "K";
                    const rest = document.createElement("span");
                    rest.className = "knowme-brand-rest";
                    rest.textContent = brandRest;
                    brandHeading.replaceChildren(initial, rest);
                    brandHeading.setAttribute("aria-label", "KNOWME Studio");
                }
                if (!brandHeading.dataset.hoverBound) {
                    brandHeading.addEventListener("pointerenter", () => brandHeading.classList.add("brand-hovered"));
                    brandHeading.addEventListener("pointerleave", () => brandHeading.classList.remove("brand-hovered"));
                    brandHeading.addEventListener("focus", () => brandHeading.classList.add("brand-hovered"));
                    brandHeading.addEventListener("blur", () => brandHeading.classList.remove("brand-hovered"));
                    brandHeading.tabIndex = 0;
                    brandHeading.dataset.hoverBound = "1";
                }
            }

            /* Keep the header clean: LIVE belongs only beside the KNOWME Studio project title. */
            nav.querySelectorAll(".knowme-live-link").forEach(link => link.remove());
            const headerCluster = nav.querySelector(".knowme-brand-cluster");
            if (headerCluster) {
                headerCluster.querySelectorAll(".knowme-live-link").forEach(link => link.remove());
                if (brandHeading && brandHeading.parentElement === headerCluster) {
                    nav.insertBefore(brandHeading, headerCluster);
                }
                headerCluster.remove();
            }

            const projectCard = document.querySelector("#projects .project-card-live");
            if (!projectCard) return;
            const projectHeading = projectCard.querySelector(".live-project-body h3");
            if (!projectHeading) return;
            projectCard.querySelectorAll(".live-project-site, .project-live-button").forEach(link => {
                link.href = "https://knowme-studio.netlify.app/";
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            });

            const oldStatus = projectCard.querySelector(".live-project-status");
            if (oldStatus) oldStatus.remove();

            let headingRow = projectCard.querySelector(".knowme-project-heading-row");
            if (!headingRow) {
                headingRow = document.createElement("div");
                headingRow.className = "knowme-project-heading-row";
                projectHeading.parentNode.insertBefore(headingRow, projectHeading);
                headingRow.appendChild(projectHeading);
            }
            let liveLink = headingRow.querySelector(".knowme-project-live");
            if (!liveLink) {
                liveLink = document.createElement("a");
                liveLink.className = "knowme-live-link knowme-project-live";
                liveLink.href = "https://knowme-studio.netlify.app/";
                liveLink.target = "_blank";
                liveLink.rel = "noopener noreferrer";
                liveLink.setAttribute("aria-label", "Open the live KNOWME Studio website in a new tab");
                const dot = document.createElement("span");
                dot.className = "knowme-live-dot";
                dot.setAttribute("aria-hidden", "true");
                const label = document.createElement("span");
                label.textContent = "LIVE ↗";
                liveLink.append(dot, label);
                headingRow.appendChild(liveLink);
            }

            /* These legacy HUD circles/scanners are not part of the natural winter world. */
            document.querySelectorAll(".prices-hud-ring").forEach(node => node.remove());
            const legacyPricesLayer = document.querySelector(".prices-live-layer");
            if (legacyPricesLayer) legacyPricesLayer.remove();
        }

        installBrandAndProjectLiveControl();

        let canvas = document.getElementById("knowme-journey-canvas");
        if (!canvas) {
            canvas = document.createElement("canvas");
            canvas.id = "knowme-journey-canvas";
            canvas.setAttribute("aria-hidden", "true");
            canvas.setAttribute("role", "presentation");
            document.body.prepend(canvas);
        }

        let travelVeil = document.getElementById("knowme-travel-veil");
        if (!travelVeil) {
            travelVeil = document.createElement("div");
            travelVeil.id = "knowme-travel-veil";
            travelVeil.setAttribute("aria-hidden", "true");
            document.body.appendChild(travelVeil);
        }

        /* A deliberate first-visit gate: prepare the entire world first, then let the visitor enter. */
        let experienceReady = false;
        let sceneStartCallback = null;
        let experienceStarted = false;
        let gate = document.getElementById("knowme-experience-gate");
        if (!gate) {
            gate = document.createElement("section");
            gate.id = "knowme-experience-gate";
            gate.setAttribute("role", "dialog");
            gate.setAttribute("aria-modal", "true");
            gate.setAttribute("aria-labelledby", "knowme-gate-title");
            gate.innerHTML = `
                <div class="knowme-gate-stars" aria-hidden="true"></div>
                <div class="knowme-gate-card">
                    <div class="knowme-gate-mark"><span>K</span><b>NOWME</b><i>STUDIO</i></div>
                    <div class="knowme-gate-lang" role="group" aria-label="Language switcher">
                        <button class="knowme-gate-lang-btn active" data-lang="en" type="button" aria-pressed="true">EN</button>
                        <button class="knowme-gate-lang-btn" data-lang="ru" type="button" aria-pressed="false">RU</button>
                        <button class="knowme-gate-lang-btn" data-lang="hy" type="button" aria-pressed="false">HY</button>
                    </div>
                    <p class="knowme-gate-eyebrow">AI ENGINEERING · CYBER DEFENCE</p>
                    <h1 id="knowme-gate-title">Enter the winter world</h1>
                    <p class="knowme-gate-copy">Preparing the interactive KNOWME environment for your device.</p>
                    <div class="knowme-gate-progress" role="progressbar" aria-label="World loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="4"><span></span></div>
                    <p class="knowme-gate-status" aria-live="polite">Initializing WebGL scene…</p>
                    <button class="knowme-gate-enter" type="button" disabled>PREPARING WORLD</button>
                    <p class="knowme-gate-footnote">One scene · adaptive rendering · no autoplay audio</p>
                </div>`;
            document.body.appendChild(gate);
        }
        document.body.classList.add("knowme-loading");
        const gateProgress = gate.querySelector(".knowme-gate-progress");
        const gateProgressBar = gateProgress && gateProgress.querySelector("span");
        const gateStatus = gate.querySelector(".knowme-gate-status");
        const gateButton = gate.querySelector(".knowme-gate-enter");
        const gateTranslations = {
            hy: {
                eyebrow: "AI ENGINEERING · ԿԻԲԵՌՊԱՇՏՊԱՆՈՒԹՅՈՒՆ",
                title: "Մուտք գործեք KNOWME-ի ձմեռային աշխարհ",
                copy: "Պատրաստում ենք ինտերակտիվ KNOWME միջավայրը ձեր սարքի համար։",
                loading: "ԱՇԽԱՐՀԸ ԲԵՌՆՎՈՒՄ Է",
                enter: "ՄՈՒՏՔ ԳՈՐԾԵԼ ԱՇԽԱՐՀ",
                open: "ԲԱՑԵԼ ԿԱՅՔԸ",
                initializing: "Նախապատրաստում ենք 3D տեսարանը…",
                assets: "Բեռնվում են աշխարհի նյութերը {loaded}/{total}…",
                building: "Պատրաստում ենք բյուրեղային միջավայրը…",
                ready: "Աշխարհը պատրաստ է։ Սեղմեք՝ ճանապարհորդությունը սկսելու համար։",
                fallback: "3D տեսարանը հասանելի չէ։ Կարող եք բացել կայքի սովորական տարբերակը։",
                footnote: "Մեկ 3D տեսարան · հարմարվող կատարողականություն · առանց ավտոմատ ձայնի",
                progress: "Աշխարհի բեռնման ընթացքը"
            },
            ru: {
                eyebrow: "AI ENGINEERING · КИБЕРЗАЩИТА",
                title: "Войдите в зимний мир KNOWME",
                copy: "Подготавливаем интерактивную среду KNOWME для вашего устройства.",
                loading: "МИР ЗАГРУЖАЕТСЯ",
                enter: "ВОЙТИ В МИР",
                open: "ОТКРЫТЬ САЙТ",
                initializing: "Подготавливаем 3D-сцену…",
                assets: "Загрузка материалов мира {loaded}/{total}…",
                building: "Подготавливаем кристаллическую среду…",
                ready: "Мир готов. Нажмите, чтобы начать путешествие.",
                fallback: "3D-сцена недоступна. Можно открыть обычную версию сайта.",
                footnote: "Одна 3D-сцена · адаптивная производительность · без автозапуска звука",
                progress: "Загрузка мира"
            },
            en: {
                eyebrow: "AI ENGINEERING · CYBER DEFENCE",
                title: "Enter the KNOWME winter world",
                copy: "Preparing the interactive KNOWME environment for your device.",
                loading: "PREPARING WORLD",
                enter: "ENTER KNOWME WORLD",
                open: "OPEN WEBSITE",
                initializing: "Initializing the 3D scene…",
                assets: "Loading world assets {loaded}/{total}…",
                building: "Finishing the crystal environment…",
                ready: "World ready. Enter to begin the journey.",
                fallback: "3D is unavailable. You can continue to the standard website.",
                footnote: "One 3D scene · adaptive rendering · no autoplay audio",
                progress: "World loading progress"
            }
        };
        let gateMode = "loading";
        let gateStatusMode = "initializing";
        let gateAssetProgress = { loaded: 0, total: 0 };
        function gateCopy() {
            return gateTranslations[currentLanguage] || gateTranslations.en;
        }
        function renderGateLanguage() {
            const copy = gateCopy();
            const eyebrow = gate.querySelector(".knowme-gate-eyebrow");
            const title = gate.querySelector("#knowme-gate-title");
            const description = gate.querySelector(".knowme-gate-copy");
            const footnote = gate.querySelector(".knowme-gate-footnote");
            if (eyebrow) eyebrow.textContent = copy.eyebrow;
            if (title) title.textContent = copy.title;
            if (description) description.textContent = copy.copy;
            if (footnote) footnote.textContent = copy.footnote;
            if (gateProgress) gateProgress.setAttribute("aria-label", copy.progress);
            gate.querySelectorAll(".knowme-gate-lang-btn").forEach(btn => {
                const active = btn.dataset.lang === currentLanguage;
                btn.classList.toggle("active", active);
                btn.setAttribute("aria-pressed", String(active));
            });
            if (gateButton) {
                gateButton.disabled = gateMode === "loading";
                gateButton.textContent = gateMode === "loading" ? copy.loading : gateMode === "fallback" ? copy.open : copy.enter;
            }
            if (gateStatus) {
                if (gateMode === "ready") gateStatus.textContent = copy.ready;
                else if (gateMode === "fallback") gateStatus.textContent = copy.fallback;
                else if (gateStatusMode === "assets") gateStatus.textContent = copy.assets
                    .replace("{loaded}", String(gateAssetProgress.loaded))
                    .replace("{total}", String(gateAssetProgress.total));
                else if (gateStatusMode === "building") gateStatus.textContent = copy.building;
                else gateStatus.textContent = copy.initializing;
            }
        }
        function updateGateProgress(value, message) {
            const progress = Math.max(4, Math.min(100, Math.round(value)));
            if (gateProgress) gateProgress.setAttribute("aria-valuenow", String(progress));
            if (gateProgressBar) gateProgressBar.style.width = `${progress}%`;
            if (message) {
                const assetMatch = message.match(/Loading world assets (\d+)\/(\d+)/i);
                if (assetMatch) {
                    gateStatusMode = "assets";
                    gateAssetProgress = { loaded: Number(assetMatch[1]), total: Number(assetMatch[2]) };
                } else if (/textures ready|finishing crystal/i.test(message)) {
                    gateStatusMode = "building";
                } else if (/reduced-motion|unavailable|could not start/i.test(message)) {
                    gateStatusMode = "fallback";
                } else if (/world ready/i.test(message)) {
                    gateStatusMode = "ready";
                } else {
                    gateStatusMode = "initializing";
                }
            }
            renderGateLanguage();
        }
        function enableGate(label, message) {
            experienceReady = true;
            gateMode = label === "OPEN WEBSITE" ? "fallback" : "ready";
            gate.classList.add("is-ready");
            updateGateProgress(100, message || (gateMode === "fallback" ? "3D is unavailable." : "World ready."));
        }
        gate.knowmeEnableFallback = () => enableGate("OPEN WEBSITE", "3D is unavailable.");
        renderGateLanguage();
        document.querySelectorAll(".language-btn").forEach(button => {
            button.addEventListener("click", () => window.setTimeout(renderGateLanguage, 0));
        });
        gate.querySelectorAll(".knowme-gate-lang-btn").forEach(button => {
            button.addEventListener("click", () => {
                const headerBtn = document.querySelector(`.language-btn[data-lang="${button.dataset.lang}"]`);
                if (headerBtn) headerBtn.click();
                window.setTimeout(renderGateLanguage, 0);
            });
        });
        if (gateButton) {
            gateButton.addEventListener("click", () => {
                if (!experienceReady && gateButton.dataset.forceOpen !== "1") return;
                experienceStarted = true;
                document.body.classList.remove("knowme-loading");
                document.body.classList.add("knowme-experience-started");
                if (typeof sceneStartCallback === "function") sceneStartCallback();
                gate.classList.add("is-leaving");
                window.setTimeout(() => gate.remove(), 720);
            });
        }

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
        const isPhone = (coarsePointer && window.innerWidth <= 760) || window.innerWidth <= 680;
        const isTablet = !isPhone && (coarsePointer || window.innerWidth <= 1080);
        const rawCores = typeof navigator.hardwareConcurrency === "number" ? navigator.hardwareConcurrency : null;
        const rawMemory = typeof navigator.deviceMemory === "number" ? navigator.deviceMemory : null;
        const cores = rawCores || 6;
        const memory = rawMemory || 6;

        function assessDeviceCapability() {
            let force3D = false;
            try {
                const params = new URLSearchParams(window.location.search);
                if (params.get("knowme3d") === "1") { force3D = true; sessionStorage.setItem("knowmeForce3D", "1"); }
                else if (sessionStorage.getItem("knowmeForce3D") === "1") force3D = true;
            } catch (_) { /* storage unavailable */ }

            const cacheKey = `${screen.width}x${screen.height}:${Math.round((window.devicePixelRatio || 1) * 10)}:${rawCores ?? "n"}:${rawMemory ?? "n"}`;
            if (!force3D) {
                try {
                    const cached = JSON.parse(sessionStorage.getItem("knowmeCapV1") || "null");
                    if (cached && cached.key === cacheKey && cached.profile) return { ...cached, source: "cache", force3D: false };
                } catch (_) { /* ignore cache errors */ }
            }

            let webglVersion = 0;
            let maxTextureSize = 0;
            let isSoftware = false;
            let probeMs = 0;
            const probeCanvas = document.createElement("canvas");
            probeCanvas.width = 32;
            probeCanvas.height = 32;
            let gl = null;
            try {
                gl = probeCanvas.getContext("webgl2", { powerPreference: "high-performance", failIfMajorPerformanceCaveat: false });
                if (gl) webglVersion = 2;
                else {
                    gl = probeCanvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) || probeCanvas.getContext("experimental-webgl");
                    if (gl) webglVersion = 1;
                }
                if (gl) {
                    maxTextureSize = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 0;
                    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
                    if (dbg) {
                        const rName = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "").toLowerCase();
                        isSoftware = /swiftshader|llvmpipe|software|mesa offscreen/.test(rName);
                    }
                    const t0 = performance.now();
                    gl.viewport(0, 0, 32, 32);
                    for (let i = 0; i < 3; i += 1) {
                        gl.clearColor(0.04, 0.08 + i * 0.02, 0.14, 1);
                        gl.clear(gl.COLOR_BUFFER_BIT);
                    }
                    probeMs = performance.now() - t0;
                    const loseCtx = gl.getExtension("WEBGL_lose_context");
                    if (loseCtx) loseCtx.loseContext();
                }
            } catch (_) {
                webglVersion = 0;
            }
            probeCanvas.width = 0;
            probeCanvas.height = 0;

            let score = 0;
            if (webglVersion === 2) score += 34;
            else if (webglVersion === 1) score += 20;
            if (maxTextureSize >= 16384) score += 24;
            else if (maxTextureSize >= 8192) score += 20;
            else if (maxTextureSize >= 4096) score += 12;
            else if (maxTextureSize >= 2048) score += 5;

            if (rawCores === null) score += 14;
            else if (rawCores >= 8) score += 22;
            else if (rawCores >= 6) score += 18;
            else if (rawCores >= 4) score += 12;
            else score += 4;

            if (rawMemory === null) score += 12;
            else if (rawMemory >= 8) score += 20;
            else if (rawMemory >= 4) score += 14;
            else if (rawMemory >= 2) score += 6;

            if (isSoftware) score -= 45;
            if (probeMs > 28) score -= 18;

            let renderProfile = "classic";
            if (webglVersion === 0 || (maxTextureSize > 0 && maxTextureSize < 2048) || isSoftware) renderProfile = "classic";
            else if (score >= 72) renderProfile = "full";
            else if (score >= 38) renderProfile = "optimized";
            if (force3D && webglVersion > 0 && renderProfile === "classic") renderProfile = "optimized";

            const result = { key: cacheKey, profile: renderProfile, score, webglVersion, maxTextureSize, isSoftware, probeMs: Math.round(probeMs * 10) / 10, source: "preflight", force3D };
            try { sessionStorage.setItem("knowmeCapV1", JSON.stringify(result)); } catch (_) { /* ignore */ }
            return result;
        }

        const cap = assessDeviceCapability();
        window.__KNOWME_CAPABILITY__ = cap;
        const qualityProfile = cap.profile;
        const isOptimizedProfile = qualityProfile === "optimized";
        const deviceFormFactor = isPhone ? "mobile" : (isTablet ? "tablet" : "desktop");
        cap.formFactor = deviceFormFactor;
        const deviceTier = deviceFormFactor;
        const isMobile = isPhone || isTablet;
        const lowPower = qualityProfile !== "full" || (rawCores !== null && rawCores <= 4) || (rawMemory !== null && rawMemory <= 4);

        if (qualityProfile === "classic") {
            document.body.classList.add("has-knowme-fallback");
            canvas.hidden = true;
            enableGate("OPEN WEBSITE", "Standard website selected automatically for smooth performance on this device.");
            if (cap.webglVersion > 0 && gate && !gate.querySelector(".knowme-force-3d-btn")) {
                const tryBtn = document.createElement("button");
                tryBtn.type = "button";
                tryBtn.className = "knowme-force-3d-btn";
                tryBtn.textContent = "Try the 3D World Anyway";
                tryBtn.style.cssText = "margin-top:12px;background:transparent;border:1px solid rgba(132,216,240,.38);color:#bfeaf7;padding:7px 14px;border-radius:999px;font-size:12px;cursor:pointer;";
                tryBtn.addEventListener("click", () => {
                    try { sessionStorage.setItem("knowmeForce3D", "1"); } catch (_) { /* ignore */ }
                    window.location.reload();
                });
                gate.appendChild(tryBtn);
            }
            return;
        }

        const maxDpr = qualityProfile === "full"
            ? (isPhone ? 1.35 : (isTablet ? 1.50 : 1.65))
            : (isPhone ? 1.00 : (isTablet ? 1.15 : 1.25));
        const profile = {
            tier: deviceTier,
            qualityProfile,
            dpr: Math.min(window.devicePixelRatio || 1, maxDpr),
            minDpr: isPhone ? 0.72 : (isTablet ? 0.85 : 1.0),
            maxDpr,
            fps: reducedMotion ? 30 : (qualityProfile === "full" ? (isPhone ? 45 : 60) : (isPhone ? 30 : 45)),
            terrainX: isOptimizedProfile ? (isPhone ? 46 : 66) : (isPhone ? 72 : 110),
            terrainZ: isOptimizedProfile ? (isPhone ? 80 : 108) : (isPhone ? 116 : 168),
            trees: isOptimizedProfile ? (isPhone ? 22 : 34) : (isPhone ? 36 : 54),
            rocks: isOptimizedProfile ? (isPhone ? 12 : 18) : (isPhone ? 20 : 30),
            boughScale: isOptimizedProfile ? (isPhone ? 0.56 : 0.78) : 1.0
        };

        let THREE;
        try {
            THREE = await import("https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js");
        } catch (error) {
            console.warn("KNOWME 3D module unavailable; using the winter panorama fallback.", error);
            document.body.classList.add("has-knowme-fallback");
            canvas.hidden = true;
            enableGate("OPEN WEBSITE", "3D is unavailable in this browser. The regular website is ready.");
            return;
        }

        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({
                canvas,
                alpha: false,
                antialias: qualityProfile === "full",
                powerPreference: isOptimizedProfile ? "low-power" : "high-performance",
                depth: true,
                stencil: false,
                preserveDrawingBuffer: false
            });
        } catch (error) {
            console.warn("KNOWME WebGL unavailable; using static panorama.", error);
            document.body.classList.add("has-knowme-fallback");
            canvas.hidden = true;
            enableGate("OPEN WEBSITE", "WebGL is unavailable. The regular website is ready.");
            return;
        }

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x071421);
        scene.fog = new THREE.FogExp2(0x0a1d2b, 0.0046);

        /* Logical Three.js scene graph separating static/environment groups cleanly. */
        const worldGraph = {
            exterior: new THREE.Group(),
            terrain: new THREE.Group(),
            windField: new THREE.Group(),
            groundSnowFlow: new THREE.Group(),
            trees: new THREE.Group(),
            rocks: new THREE.Group(),
            iglooArch: new THREE.Group(),
            lighting: new THREE.Group(),
            infoPanels: new THREE.Group()
        };
        worldGraph.exterior.name = "ExteriorEnvironment";
        worldGraph.terrain.name = "Terrain";
        worldGraph.windField.name = "WindField";
        worldGraph.groundSnowFlow.name = "GroundSnowFlow";
        worldGraph.trees.name = "Trees";
        worldGraph.rocks.name = "Rocks";
        worldGraph.iglooArch.name = "IGLOOArchitecture";
        worldGraph.lighting.name = "Lighting";
        worldGraph.infoPanels.name = "InformationPanels";
        worldGraph.exterior.add(
            worldGraph.terrain,
            worldGraph.windField,
            worldGraph.groundSnowFlow,
            worldGraph.trees,
            worldGraph.rocks,
            worldGraph.iglooArch
        );
        scene.add(worldGraph.exterior, worldGraph.lighting, worldGraph.infoPanels);

        const camera = new THREE.PerspectiveCamera(
            deviceTier === "mobile" ? 66 : (deviceTier === "tablet" ? 58 : 53),
            window.innerWidth / Math.max(1, window.innerHeight),
            0.1,
            720
        );
        camera.position.set(0, 6.4, 24);
        camera.lookAt(0, 1.4, 6);

        renderer.setPixelRatio(profile.dpr);
        renderer.setSize(window.innerWidth, window.innerHeight, false);
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.04;
        const enableAdaptiveShadows = qualityProfile === "full";
        renderer.shadowMap.enabled = enableAdaptiveShadows;
        if (enableAdaptiveShadows) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.info.autoReset = true;

        const journeyStartTime = performance.now();
        const pointer = new THREE.Vector2(0, 0);
        const pointerTarget = new THREE.Vector2(0, 0);
        let pointerNeedsWorldUpdate = false;
        let pointerEnabled = false;
        let lastTerrainRaycastAt = -1;
        let lastTerrainRaycastStage = -999;
        let targetRouteStage = 0;
        let routeStage = 0;
        let animationFrame = 0;
        let lastRenderTime = 0;
        let slowFrameCount = 0;
        let smoothFrameCount = 0;
        let pointerActiveTarget = 0;
        let pointerStrength = 0;
        let homeReturnScrollTimer = 0;
        let homeReturnScrollTriggered = false;
        let pageVisible = !document.hidden;
        let disposed = false;
        const resourceTexture = [];

        const clamp01 = value => Math.max(0, Math.min(1, value));
        const smooth = (a, b, value) => {
            const t = clamp01((value - a) / (b - a));
            return t * t * (3 - 2 * t);
        };
        const mix = (a, b, t) => a + (b - a) * t;

        const loadingManager = new THREE.LoadingManager();
        let loadingFinished = false;
        const assetsReady = new Promise(resolve => {
            loadingManager.onLoad = () => {
                loadingFinished = true;
                updateGateProgress(86, "Textures ready. Building the winter environment…");
                resolve();
            };
            loadingManager.onProgress = (url, loaded, total) => {
                const textureProgress = total ? (loaded / total) : 0;
                updateGateProgress(18 + textureProgress * 66, `Loading world assets ${loaded}/${total}…`);
            };
            loadingManager.onError = url => {
                console.warn("KNOWME optional texture unavailable; material fallback will be used:", url);
            };
        });
        const textureLoader = new THREE.TextureLoader(loadingManager);
        textureLoader.setCrossOrigin("anonymous");
        const panorama = textureLoader.load(
            "images/arctic-panorama.webp",
            texture => {
                texture.mapping = THREE.UVMapping;
                texture.colorSpace = THREE.SRGBColorSpace;
                texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), isMobile ? 2 : 8);
                texture.needsUpdate = true;
                const reflectionTexture = texture.clone();
                reflectionTexture.mapping = THREE.EquirectangularReflectionMapping;
                reflectionTexture.colorSpace = THREE.SRGBColorSpace;
                reflectionTexture.needsUpdate = true;
                scene.environment = reflectionTexture;
                scene.environmentIntensity = deviceTier === "mobile" ? 0.62 : 1.05;
                resourceTexture.push(reflectionTexture);
            },
            undefined,
            error => console.warn("KNOWME panoramic sky texture could not load.", error)
        );
        panorama.mapping = THREE.UVMapping;
        panorama.colorSpace = THREE.SRGBColorSpace;
        resourceTexture.push(panorama);
        const skyDome = new THREE.Mesh(
            new THREE.SphereGeometry(420, isMobile ? 32 : 56, isMobile ? 18 : 32),
            new THREE.MeshBasicMaterial({ map: panorama, side: THREE.BackSide, depthWrite: false, fog: false })
        );
        skyDome.position.set(0, 0, -48);
        skyDome.frustumCulled = false;
        skyDome.renderOrder = -20;
        scene.add(skyDome);

        /* Natural alpine terrain profile shared identically between JS placement and GLSL ground shaders. */
        function groundHeight(x, z) {
            const ax = Math.abs(x);
            const flank = Math.pow(Math.min(1, ax / 48), 1.7) * 2.9 + Math.max(0, ax - 48) * 0.14;
            const ridgeA = Math.sin(x * 0.105 + z * 0.021) * 0.46;
            const ridgeB = Math.cos(z * 0.052 - x * 0.072) * 0.37;
            const ridgeC = Math.sin((x + z) * 0.115) * 0.16;
            const valley = Math.exp(-(x * x) * 0.012) * 0.66;
            return flank + ridgeA + ridgeB + ridgeC - valley - 0.34;
        }
        const trailCenterAtZ = z => {
            const t = clamp01((22 - z) / 162);
            return mix(-0.72, 0.8, t) + Math.sin(t * Math.PI) * 1.38 + Math.sin(t * Math.PI * 2.0) * 0.22;
        };

        const GROUND_HEIGHT_GLSL = `
            float knowmeGroundY(float x, float z) {
                float ax = abs(x);
                float flank = pow(min(1.0, ax / 48.0), 1.7) * 2.9 + max(0.0, ax - 48.0) * 0.14;
                float ridgeA = sin(x * 0.105 + z * 0.021) * 0.46;
                float ridgeB = cos(z * 0.052 - x * 0.072) * 0.37;
                float ridgeC = sin((x + z) * 0.115) * 0.16;
                float valley = exp(-(x * x) * 0.012) * 0.66;
                return flank + ridgeA + ridgeB + ridgeC - valley - 0.34;
            }
        `;

        /* Shared Arctic GLSL noise, triplanar sampling, and coherent frost functions across all IceMaterials. */
        const ICE_GLSL_COMMON = `
            float kHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
            float kNoise2(vec2 p) {
                vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
                return mix(mix(kHash2(i), kHash2(i + vec2(1.0, 0.0)), f.x),
                           mix(kHash2(i + vec2(0.0, 1.0)), kHash2(i + vec2(1.0, 1.0)), f.x), f.y);
            }
            float kFbm2(vec2 p) {
                float v = 0.0; float a = 0.5;
                mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
                for (int i = 0; i < 3; i++) { v += a * kNoise2(p); p = rot * p * 2.06 + vec2(11.3, 7.1); a *= 0.5; }
                return v;
            }
            float kHash3(vec3 p) {
                p = fract(p * 0.3183099 + 0.1); p *= 17.0;
                return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
            }
            float kNoise3(vec3 x) {
                vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
                return mix(
                    mix(mix(kHash3(i), kHash3(i + vec3(1,0,0)), f.x), mix(kHash3(i + vec3(0,1,0)), kHash3(i + vec3(1,1,0)), f.x), f.y),
                    mix(mix(kHash3(i + vec3(0,0,1)), kHash3(i + vec3(1,0,1)), f.x), mix(kHash3(i + vec3(0,1,1)), kHash3(i + vec3(1,1,1)), f.x), f.y), f.z
                );
            }
            vec3 kTriplanar(sampler2D tex, vec3 wp, vec3 wn, float sc) {
                vec3 b = pow(abs(wn), vec3(4.0));
                b /= max(dot(b, vec3(1.0)), 0.0001);
                return texture2D(tex, wp.zy * sc).rgb * b.x
                     + texture2D(tex, wp.xz * sc).rgb * b.y
                     + texture2D(tex, wp.xy * sc).rgb * b.z;
            }
        `;

        /* Coherent environmental lighting: cool moonlight rim + sky fill + aurora accent. */
        worldGraph.lighting.add(new THREE.HemisphereLight(0xb2e4fc, 0x182b37, 1.32));
        const moonLight = new THREE.DirectionalLight(0xcbe8ff, 1.62);
        moonLight.position.set(-16, 24, 14);
        if (renderer.shadowMap.enabled) {
            moonLight.castShadow = true;
            const sRes = isPhone ? 512 : 1024;
            moonLight.shadow.mapSize.set(sRes, sRes);
            moonLight.shadow.camera.near = 2;
            moonLight.shadow.camera.far = 120;
            moonLight.shadow.camera.left = -42;
            moonLight.shadow.camera.right = 42;
            moonLight.shadow.camera.top = 42;
            moonLight.shadow.camera.bottom = -42;
            moonLight.shadow.bias = -0.0006;
            moonLight.shadow.normalBias = 0.04;
        }
        worldGraph.lighting.add(moonLight);
        const rimFillLight = new THREE.DirectionalLight(0x4cb8d8, 0.42);
        rimFillLight.position.set(18, 12, -48);
        worldGraph.lighting.add(rimFillLight);
        const auroraLight = new THREE.PointLight(0x21c4e4, 1.05, 56, 2);
        auroraLight.position.set(-7, 10, -42);
        worldGraph.lighting.add(auroraLight);

        function configureRepeatTexture(tex, srgb, rx, ry, maxAniso) {
            tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(rx, ry);
            tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), maxAniso);
            tex.generateMipmaps = true;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.needsUpdate = true;
            resourceTexture.push(tex);
            return tex;
        }

        const texAniso = deviceTier === "mobile" ? 1 : (deviceTier === "tablet" ? 2 : 4);
        const snowTexture = configureRepeatTexture(textureLoader.load("images/snow-crystal-albedo.webp"), true, 16.0, 26.0, texAniso);
        const snowNormalTexture = configureRepeatTexture(textureLoader.load("images/snow-crystal-normal.webp"), false, 16.0, 26.0, texAniso);
        const snowRoughnessTexture = configureRepeatTexture(textureLoader.load("images/snow-crystal-roughness.webp"), false, 16.0, 26.0, Math.min(3, texAniso));

        const trailTexture = configureRepeatTexture(textureLoader.load("images/trail-packed-albedo.webp"), true, 1, 1, Math.min(3, texAniso));
        const trailNormalTexture = configureRepeatTexture(textureLoader.load("images/trail-packed-normal.webp"), false, 1, 1, Math.min(3, texAniso));
        const trailRoughnessTexture = configureRepeatTexture(textureLoader.load("images/trail-packed-roughness.webp"), false, 1, 1, 1);

        function createIceTexture(size) {
            const data = new Uint8Array(size * size * 4);
            let state = 71931;
            const rand = () => {
                state = (state * 1664525 + 1013904223) >>> 0;
                return state / 4294967296;
            };
            for (let y = 0; y < size; y += 1) {
                for (let x = 0; x < size; x += 1) {
                    const index = (y * size + x) * 4;
                    const broad = Math.sin(x * 0.035 + Math.sin(y * 0.021) * 2.1) * 7;
                    const grain = (rand() - 0.5) * 23;
                    const crack = Math.abs(Math.sin(x * 0.047 + Math.sin(y * 0.019) * 2.8)) > 0.992 ? -38 : 0;
                    const value = 190 + broad + grain + crack;
                    data[index] = Math.max(0, Math.min(255, value * 0.83));
                    data[index + 1] = Math.max(0, Math.min(255, value * 0.96));
                    data[index + 2] = Math.max(0, Math.min(255, value * 1.08));
                    data[index + 3] = 255;
                }
            }
            const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.wrapS = THREE.RepeatWrapping;
            texture.wrapT = THREE.RepeatWrapping;
            texture.generateMipmaps = true;
            texture.minFilter = THREE.LinearMipmapLinearFilter;
            texture.magFilter = THREE.LinearFilter;
            texture.needsUpdate = true;
            return texture;
        }
        const fallbackIceTexture = createIceTexture(isMobile ? 96 : 160);
        const iceTexture = textureLoader.load(
            "images/cyan-ice-albedo.webp",
            texture => { configureRepeatTexture(texture, true, 2.8, 5.6, texAniso); fallbackIceTexture.dispose(); },
            undefined,
            () => { iceTexture.image = fallbackIceTexture.image; iceTexture.needsUpdate = true; }
        );
        configureRepeatTexture(iceTexture, true, 2.8, 5.6, texAniso);
        const iceNormalTexture = configureRepeatTexture(textureLoader.load("images/cyan-ice-normal.webp"), false, 2.8, 5.6, texAniso);
        const iceRoughnessTexture = configureRepeatTexture(textureLoader.load("images/cyan-ice-roughness.webp"), false, 2.8, 5.6, texAniso);

        const spruceBarkTexture = configureRepeatTexture(textureLoader.load("images/spruce-bark-albedo.webp"), true, 1.4, 2.4, texAniso);
        const spruceBarkNormal = configureRepeatTexture(textureLoader.load("images/spruce-bark-normal.webp"), false, 1.4, 2.4, texAniso);
        const spruceBarkRoughness = configureRepeatTexture(textureLoader.load("images/spruce-bark-roughness.webp"), false, 1.4, 2.4, Math.min(3, texAniso));

        const rockTexture = configureRepeatTexture(textureLoader.load("images/rock-albedo.webp"), true, 1.2, 0.9, texAniso);
        const rockNormalTexture = configureRepeatTexture(textureLoader.load("images/rock-normal.webp"), false, 1.2, 0.9, texAniso);
        const rockRoughnessTexture = configureRepeatTexture(textureLoader.load("images/rock-roughness.webp"), false, 1.2, 0.9, Math.min(3, texAniso));

        /* Deterministic RNG & spatial layout computed first so terrain wind-shadow & AO interact physically with every obstacle. */
        let seed = 82471;
        function random() {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            return seed / 4294967296;
        }

        const dummy = new THREE.Object3D();
        const upAxis = new THREE.Vector3(0, 1, 0);
        const treeAnchors = [];
        const rockAnchors = [];

        for (let i = 0; i < profile.trees; i += 1) {
            const side = i % 2 === 0 ? -1 : 1;
            const inNearForeground = i < Math.min(10, Math.floor(profile.trees * 0.22));
            let x = side * (11.5 + random() * 28);
            let z = inNearForeground ? (15 - random() * 44) : (18 - random() * 170);
            for (let attempt = 0; attempt < 36; attempt += 1) {
                const candidateX = side * ((inNearForeground ? 8.5 : 10.5) + random() * (inNearForeground ? 22 : 34));
                const candidateZ = inNearForeground ? (15 - random() * 44) : (18 - random() * 170);
                const pathDistance = Math.abs(candidateX - trailCenterAtZ(candidateZ));
                const iglooDist = Math.hypot(candidateX - 0.8, candidateZ + 146);
                const overlapsTree = treeAnchors.some(a => Math.hypot(a.x - candidateX, a.z - candidateZ) < 6.4);
                if (pathDistance > 5.0 && iglooDist > 10.2 && !overlapsTree) {
                    x = candidateX;
                    z = candidateZ;
                    break;
                }
            }
            const arch = i % (deviceTier === "mobile" ? 2 : 3);
            const scale = (arch === 1 ? 0.86 : 0.94) + random() * 0.78;
            const widthFactor = 0.88 + random() * 0.28;
            const snowCoverage = 0.55 + random() * 0.45;
            treeAnchors.push({ x, z, arch, scale, widthFactor, snowCoverage, rotation: random() * Math.PI * 2, phase: random() * 6.283 });
        }

        for (let i = 0; i < profile.rocks; i += 1) {
            const side = i % 2 === 0 ? -1 : 1;
            const nearCluster = i < Math.min(8, Math.floor(profile.rocks * 0.3));
            let x = side * (6.8 + random() * 24);
            let z = nearCluster ? (16 - random() * 46) : (18 - random() * 162);
            for (let attempt = 0; attempt < 36; attempt += 1) {
                const candidateX = side * ((nearCluster ? 5.6 : 7.0) + random() * 28);
                const candidateZ = nearCluster ? (16 - random() * 46) : (18 - random() * 162);
                const pathDistance = Math.abs(candidateX - trailCenterAtZ(candidateZ));
                const iglooDist = Math.hypot(candidateX - 0.8, candidateZ + 146);
                const treeClear = treeAnchors.every(a => Math.hypot(a.x - candidateX, a.z - candidateZ) > 4.2);
                const rockClear = rockAnchors.every(a => Math.hypot(a.x - candidateX, a.z - candidateZ) > 2.8);
                if (pathDistance > 3.6 && iglooDist > 8.6 && treeClear && rockClear) {
                    x = candidateX;
                    z = candidateZ;
                    break;
                }
            }
            const variant = i % 3;
            const scale = 0.62 + random() * 1.18;
            const sx = scale * (0.90 + random() * 0.36);
            const sy = scale * (0.48 + random() * 0.28);
            const sz = scale * (0.82 + random() * 0.38);
            rockAnchors.push({ x, z, variant, sx, sy, sz, rotation: random() * Math.PI * 2, frost: 0.45 + random() * 0.50 });
        }

        /* Coherent procedural WindField & shared wind uniforms */
        const windField = {
            angle: 0.42,
            dirX: Math.cos(0.42),
            dirZ: Math.sin(0.42),
            strength: 0.78,
            gust: 0.14,
            turbulence: 0.24,
            gustTimer: 0,
            gustTarget: 0.18
        };

        /* Precomputed spatial wind-shadow, leeward drift & contact AO texture covering X[-84..84], Z[-187..63] */
        const obsBounds = { minX: -84, maxX: 84, minZ: -187, maxZ: 63 };
        const obsW = deviceTier === "mobile" ? 128 : 192;
        const obsH = deviceTier === "mobile" ? 192 : 288;
        const obsData = new Uint8Array(obsW * obsH * 4);
        const wdX = windField.dirX;
        const wdZ = windField.dirZ;
        for (let oy = 0; oy < obsH; oy += 1) {
            const wz = mix(obsBounds.minZ, obsBounds.maxZ, oy / (obsH - 1));
            const pathCx = trailCenterAtZ(wz);
            for (let ox = 0; ox < obsW; ox += 1) {
                const wx = mix(obsBounds.minX, obsBounds.maxX, ox / (obsW - 1));
                let shelter = 0;
                let leeDrift = 0;
                let ao = 1.0;

                const igDx = wx - 0.8;
                const igDz = wz + 146.0;
                const igDist = Math.hypot(igDx, igDz);
                if (igDist < 13.5) {
                    const igAlong = igDx * wdX + igDz * wdZ;
                    const igPerp = Math.abs(-igDx * wdZ + igDz * wdX);
                    const igWake = igAlong > -1.0 ? Math.exp(-(igPerp * igPerp) / 36.0) * Math.exp(-Math.pow((igAlong - 5.2) / 7.5, 2)) : 0;
                    shelter = Math.max(shelter, clamp01((1.0 - smooth(5.8, 11.2, igDist)) * 0.88 + igWake * 0.65));
                    leeDrift = Math.max(leeDrift, clamp01(Math.exp(-Math.pow(igDist - 6.3, 2) / 2.6) * 0.65 + igWake * 0.55));
                    ao = Math.min(ao, 0.44 + 0.56 * smooth(5.5, 7.6, igDist));
                }

                for (let ti = 0; ti < treeAnchors.length; ti += 1) {
                    const tr = treeAnchors[ti];
                    const dx = wx - tr.x;
                    const dz = wz - tr.z;
                    const d2 = dx * dx + dz * dz;
                    if (d2 > 64.0) continue;
                    const d = Math.sqrt(d2);
                    const along = dx * wdX + dz * wdZ;
                    const perp = Math.abs(-dx * wdZ + dz * wdX);
                    const rad = 1.65 * tr.scale;
                    if (along > -rad * 0.4 && along < rad * 3.6) {
                        const wake = Math.exp(-(perp * perp) / (rad * rad * 0.95)) * Math.exp(-Math.pow((along - rad * 1.3) / (rad * 1.7), 2));
                        shelter = Math.max(shelter, wake * 0.72);
                        leeDrift = Math.max(leeDrift, wake * 0.60);
                    }
                    ao = Math.min(ao, 0.42 + 0.58 * smooth(rad * 0.25, rad * 1.15, d));
                }

                for (let ri = 0; ri < rockAnchors.length; ri += 1) {
                    const rk = rockAnchors[ri];
                    const dx = wx - rk.x;
                    const dz = wz - rk.z;
                    const rad = Math.max(rk.sx, rk.sz) * 0.95;
                    const d2 = dx * dx + dz * dz;
                    if (d2 > (rad * 5.2) * (rad * 5.2)) continue;
                    const d = Math.sqrt(d2);
                    const along = dx * wdX + dz * wdZ;
                    const perp = Math.abs(-dx * wdZ + dz * wdX);
                    if (along > -rad * 0.3 && along < rad * 3.8) {
                        const wake = Math.exp(-(perp * perp) / (rad * rad * 0.85)) * Math.exp(-Math.pow((along - rad * 1.35) / (rad * 1.65), 2));
                        shelter = Math.max(shelter, wake * 0.85);
                        leeDrift = Math.max(leeDrift, wake * 0.88);
                    }
                    ao = Math.min(ao, 0.38 + 0.62 * smooth(rad * 0.68, rad * 1.48, d));
                }

                const pathDelta = Math.abs(wx - pathCx);
                const pathEndFade = wz < 24 && wz > -140.2 ? (1.0 - smooth(-139.0, -140.4, wz)) : 0;
                const trailMask = clamp01((1.0 - smooth(0.52, 1.32, pathDelta)) * pathEndFade);

                const idx = (oy * obsW + ox) * 4;
                obsData[idx] = Math.round(clamp01(shelter) * 255);
                obsData[idx + 1] = Math.round(clamp01(leeDrift) * 255);
                obsData[idx + 2] = Math.round(clamp01(ao) * 255);
                obsData[idx + 3] = Math.round(trailMask * 255);
            }
        }
        const obstacleMap = new THREE.DataTexture(obsData, obsW, obsH, THREE.RGBAFormat);
        obstacleMap.wrapS = THREE.ClampToEdgeWrapping;
        obstacleMap.wrapT = THREE.ClampToEdgeWrapping;
        obstacleMap.magFilter = THREE.LinearFilter;
        obstacleMap.minFilter = THREE.LinearFilter;
        obstacleMap.needsUpdate = true;
        resourceTexture.push(obstacleMap);

        /* Procedural GPU Flow Map DataTexture: R/G=flow curl, B=crystal density, A=frost accumulation */
        const flowMapSize = deviceTier === "mobile" ? 256 : 512;
        const flowMapData = new Uint8Array(flowMapSize * flowMapSize * 4);
        for (let fy = 0; fy < flowMapSize; fy += 1) {
            for (let fx = 0; fx < flowMapSize; fx += 1) {
                const u = fx / flowMapSize;
                const v = fy / flowMapSize;
                const tau = Math.PI * 2;
                const curlX = Math.sin(u * tau * 2 + Math.cos(v * tau * 3) * 0.85) * 0.5 + 0.5;
                const curlY = Math.cos(v * tau * 2 + Math.sin(u * tau * 3) * 0.85) * 0.5 + 0.5;
                const cryst = Math.pow(0.5 + 0.5 * Math.sin(u * tau * 7 + v * tau * 5) * Math.cos(v * tau * 6 - u * tau * 4), 1.4);
                const accum = 0.5 + 0.5 * Math.sin(u * tau * 3 - v * tau * 2 + curlX * 1.4);
                const idx = (fy * flowMapSize + fx) * 4;
                flowMapData[idx] = Math.round(curlX * 255);
                flowMapData[idx + 1] = Math.round(curlY * 255);
                flowMapData[idx + 2] = Math.round(cryst * 255);
                flowMapData[idx + 3] = Math.round(accum * 255);
            }
        }
        const groundFlowMap = new THREE.DataTexture(flowMapData, flowMapSize, flowMapSize, THREE.RGBAFormat);
        groundFlowMap.wrapS = THREE.RepeatWrapping;
        groundFlowMap.wrapT = THREE.RepeatWrapping;
        groundFlowMap.magFilter = THREE.LinearFilter;
        groundFlowMap.minFilter = THREE.LinearMipmapLinearFilter;
        groundFlowMap.generateMipmaps = true;
        groundFlowMap.needsUpdate = true;
        resourceTexture.push(groundFlowMap);

        /* V7: persistent ground transport. R=deposited snow, G=loose powder, B=erosion, A=cyan crystal load. */
        const transportW = deviceTier === "mobile" ? 48 : 80;
        const transportH = deviceTier === "mobile" ? 72 : 120;
        const transportA = new Uint8Array(transportW * transportH * 4);
        const transportB = new Uint8Array(transportW * transportH * 4);
        const sampleObs = (u, v) => {
            const ox = Math.max(0, Math.min(obsW - 1, Math.round(u * (obsW - 1))));
            const oy = Math.max(0, Math.min(obsH - 1, Math.round(v * (obsH - 1))));
            const oi = (oy * obsW + ox) * 4;
            return [obsData[oi] / 255, obsData[oi + 1] / 255, obsData[oi + 3] / 255];
        };
        for (let ty = 0; ty < transportH; ty += 1) {
            for (let tx = 0; tx < transportW; tx += 1) {
                const [shelter, lee, trail] = sampleObs(tx / (transportW - 1), ty / (transportH - 1));
                const ti = (ty * transportW + tx) * 4;
                const loose = (1 - shelter) * (58 + (1 - trail) * 46);
                transportA[ti] = Math.round(72 + lee * 128 + shelter * 24);
                transportA[ti + 1] = Math.round(loose);
                transportA[ti + 2] = Math.round((1 - shelter) * (1 - lee) * 42);
                transportA[ti + 3] = Math.round(loose * (0.42 + (1 - shelter) * 0.48));
            }
        }
        let transportRead = transportA;
        let transportWrite = transportB;
        const transportMap = new THREE.DataTexture(transportRead, transportW, transportH, THREE.RGBAFormat);
        transportMap.wrapS = THREE.ClampToEdgeWrapping;
        transportMap.wrapT = THREE.ClampToEdgeWrapping;
        transportMap.magFilter = THREE.LinearFilter;
        transportMap.minFilter = THREE.LinearFilter;
        transportMap.generateMipmaps = false;
        transportMap.colorSpace = THREE.NoColorSpace;
        transportMap.needsUpdate = true;
        resourceTexture.push(transportMap);
        let transportClock = 0;
        const transportAt = (buf, x, y) => {
            const cx = Math.max(0, Math.min(transportW - 1, x));
            const cy = Math.max(0, Math.min(transportH - 1, y));
            return (cy * transportW + cx) * 4;
        };
        const transportSample = (buf, fx, fy) => {
            const x0 = Math.floor(fx);
            const y0 = Math.floor(fy);
            const sx = fx - x0;
            const sy = fy - y0;
            const i00 = transportAt(buf, x0, y0);
            const i10 = transportAt(buf, x0 + 1, y0);
            const i01 = transportAt(buf, x0, y0 + 1);
            const i11 = transportAt(buf, x0 + 1, y0 + 1);
            const out = [0, 0, 0, 0];
            for (let c = 0; c < 4; c += 1) {
                const a = buf[i00 + c] * (1 - sx) + buf[i10 + c] * sx;
                const b = buf[i01 + c] * (1 - sx) + buf[i11 + c] * sx;
                out[c] = a * (1 - sy) + b * sy;
            }
            return out;
        };
        function stepGroundTransport(deltaSeconds) {
            transportClock += deltaSeconds;
            const interval = deviceTier === "mobile" ? 0.52 : 0.34;
            if (transportClock < interval) return;
            const dt = Math.min(0.75, transportClock);
            transportClock = 0;
            const dirX = windField.dirX;
            const dirZ = windField.dirZ;
            const strength = windField.strength;
            const gust = windField.gust;
            const meters = (0.42 + strength * 2.15 + gust * 1.25) * dt;
            const advX = dirX * meters * (transportW / 168);
            const advZ = dirZ * meters * (transportH / 250);
            const u8 = v => Math.max(0, Math.min(255, Math.round(v)));
            for (let y = 0; y < transportH; y += 1) {
                for (let x = 0; x < transportW; x += 1) {
                    const here = transportSample(transportRead, x, y);
                    const upwind = transportSample(transportRead, x - advX, y - advZ);
                    const [shelter, lee, trail] = sampleObs(x / (transportW - 1), y / (transportH - 1));
                    const friction = 0.28 + shelter * 0.58 + trail * 0.16;
                    const carry = (1 - friction) * (0.22 + strength * 0.78);
                    let loose = here[1] * (1 - carry) + upwind[1] * carry;
                    const pickup = (1 - shelter) * (10 + strength * 28 + gust * 36) * dt * (1 - trail * 0.45);
                    const settle = loose * (shelter * 0.42 + lee * 0.34 + trail * 0.12) * dt;
                    loose = Math.max(0, loose + pickup - settle);
                    const erode = (1 - shelter) * (1 - lee) * strength * (0.35 + gust) * dt * 46;
                    let deposited = here[0] * (1 - dt * 0.015) + settle * 0.85 - erode * 0.55;
                    if (gust < 0.16) deposited += lee * dt * 8;
                    let erosion = here[2] * (1 - dt * 0.22) + erode * 0.65;
                    if (strength < 0.45) erosion *= 1 - dt * 0.35;
                    const crystal = loose * (0.34 + (1 - shelter) * 0.55) + erosion * 0.18;
                    const wi = (y * transportW + x) * 4;
                    transportWrite[wi] = u8(deposited);
                    transportWrite[wi + 1] = u8(loose);
                    transportWrite[wi + 2] = u8(erosion);
                    transportWrite[wi + 3] = u8(crystal);
                }
            }
            const swap = transportRead;
            transportRead = transportWrite;
            transportWrite = swap;
            transportMap.image.data = transportRead;
            transportMap.needsUpdate = true;
        }

        const MAX_FOOTPRINTS = 20;
        const footprintBuffer = Array.from({ length: MAX_FOOTPRINTS }, () => new THREE.Vector4(9999, 9999, 0, 0));
        let footprintWriteIndex = 0;
        let footprintSide = 1;
        const lastFootprintWorld = new THREE.Vector2(9999, 9999);

        const terrainUniforms = {
            time: { value: 0 },
            flowMap: { value: groundFlowMap },
            obstacleMap: { value: obstacleMap },
            obsBounds: { value: new THREE.Vector4(obsBounds.minX, obsBounds.minZ, 1 / (obsBounds.maxX - obsBounds.minX), 1 / (obsBounds.maxZ - obsBounds.minZ)) },
            pointerXZ: { value: new THREE.Vector2(0, 62) },
            pointerStrength: { value: 0 },
            footprints: { value: footprintBuffer },
            windDir: { value: new THREE.Vector2(windField.dirX, windField.dirZ) },
            windOffset: { value: new THREE.Vector2(0, 0) },
            windStrength: { value: windField.strength },
            gust: { value: windField.gust },
            transportMap: { value: transportMap }
        };

        /* Extended alpine valley terrain (168m x 250m) eliminating abrupt horizon seams. */
        const terrainGeometry = new THREE.PlaneGeometry(168, 250, profile.terrainX, profile.terrainZ);
        terrainGeometry.rotateX(-Math.PI / 2);
        const terrainPosition = terrainGeometry.getAttribute("position");
        const terrainColors = new Float32Array(terrainPosition.count * 3);
        const iceColor = new THREE.Color(0x95b8c8);
        const snowColor = new THREE.Color(0xedf4f8);
        const shadowColor = new THREE.Color(0x526978);
        for (let i = 0; i < terrainPosition.count; i += 1) {
            const x = terrainPosition.getX(i);
            const z = terrainPosition.getZ(i) - 62;
            const y = groundHeight(x, z);
            terrainPosition.setY(i, y);
            const slopeMix = clamp01(Math.abs(x) / 48);
            const fineVar = (Math.sin(x * 0.29 + z * 0.14) + Math.cos(z * 0.18 - x * 0.11) + 2) * 0.025;
            const col = iceColor.clone().lerp(snowColor, 0.42 + slopeMix * 0.36 + fineVar);
            col.lerp(shadowColor, clamp01((y - 2.1) * 0.08));
            terrainColors[i * 3] = col.r;
            terrainColors[i * 3 + 1] = col.g;
            terrainColors[i * 3 + 2] = col.b;
        }
        terrainGeometry.setAttribute("color", new THREE.BufferAttribute(terrainColors, 3));
        terrainGeometry.computeVertexNormals();

        const terrainMaterial = new THREE.MeshStandardMaterial({
            map: snowTexture,
            normalMap: snowNormalTexture,
            roughnessMap: snowRoughnessTexture,
            normalScale: new THREE.Vector2(isMobile ? 0.30 : 0.46, isMobile ? 0.30 : 0.46),
            vertexColors: true,
            roughness: 0.90,
            metalness: 0.02
        });
        terrainMaterial.customProgramCacheKey = () => "knowme-ground-flowmap-v13";
        terrainMaterial.onBeforeCompile = shader => {
            shader.uniforms.uKnowmeTime = terrainUniforms.time;
            shader.uniforms.uKnowmePointerXZ = terrainUniforms.pointerXZ;
            shader.uniforms.uKnowmePointerStrength = terrainUniforms.pointerStrength;
            shader.uniforms.uFootprints = terrainUniforms.footprints;
            shader.uniforms.uWindDir = terrainUniforms.windDir;
            shader.uniforms.uWindStrength = terrainUniforms.windStrength;
            shader.uniforms.uGust = terrainUniforms.gust;
            shader.uniforms.uWindOffset = terrainUniforms.windOffset;
            shader.uniforms.uTransportMap = terrainUniforms.transportMap;
            shader.uniforms.uFlowMap = terrainUniforms.flowMap;
            shader.uniforms.uObstacleMap = terrainUniforms.obstacleMap;
            shader.uniforms.uObsBounds = terrainUniforms.obsBounds;
            shader.vertexShader = shader.vertexShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    uniform float uKnowmeTime;
                    uniform vec2 uKnowmePointerXZ;
                    uniform float uKnowmePointerStrength;
                    uniform vec4 uFootprints[20];
                    uniform sampler2D uObstacleMap;
                    uniform vec4 uObsBounds;
                    varying float vKnowmeCompact;
                    varying vec3 vTerrainWPos;
                    varying vec3 vTerrainWNorm;
                    float knowmeBootPrint(vec2 p, vec4 fp) {
                        float strength = abs(fp.w);
                        if (strength < 0.01) return 0.0;
                        vec2 d = p - fp.xy;
                        if (dot(d, d) > 2.2) return 0.0;
                        float cs = cos(fp.z); float sn = sin(fp.z);
                        vec2 l = vec2(d.x * cs + d.y * sn, -d.x * sn + d.y * cs);
                        float sole = length(vec2((l.x - 0.12) * 2.2, l.y * 3.8)) - 0.42;
                        float heel = length(vec2((l.x + 0.19) * 3.1, l.y * 4.4)) - 0.32;
                        float sdf = min(sole, heel) + sin(l.x * 16.0 + l.y * 21.0) * 0.025;
                        float hollow = 1.0 - smoothstep(-0.08, 0.14, sdf);
                        float rim = exp(-pow((sdf - 0.18) * 5.2, 2.0)) * 0.24;
                        return (-hollow * 0.22 + rim * 0.18) * strength;
                    }
                    float knowmeSnowDisplacement(vec2 point, out float compact) {
                        vec2 wp = point + vec2(0.0, -62.0);
                        vec2 obsUv = clamp((wp - uObsBounds.xy) * uObsBounds.zw, 0.0, 1.0);
                        vec4 obs = texture2D(uObstacleMap, obsUv);
                        float leeMound = obs.g * 0.16;
                        float trailDent = -obs.a * 0.035;
                        float distanceToCursor = distance(point, uKnowmePointerXZ);
                        float influence = exp(-distanceToCursor * distanceToCursor * 0.55);
                        float rim = exp(-pow(distanceToCursor - 0.78, 2.0) * 5.4) * (1.0 - influence);
                        float depression = (-0.15 * influence + 0.055 * rim) * uKnowmePointerStrength;
                        float windWave = sin(point.x * 0.042 + point.y * 0.031 + uKnowmeTime * 0.22) * 0.014;
                        float fpSum = 0.0;
                        for (int i = 0; i < 20; i++) fpSum += knowmeBootPrint(point, uFootprints[i]);
                        fpSum = clamp(fpSum, -0.28, 0.06);
                        compact = clamp(-fpSum * 3.8 + influence * uKnowmePointerStrength * 0.45 + obs.a * 0.35, 0.0, 1.0);
                        return depression + windWave + fpSum + leeMound + trailDent;
                    }`
                )
                .replace(
                    "#include <beginnormal_vertex>",
                    `#include <beginnormal_vertex>
                    float kC0 = 0.0; float kCx = 0.0; float kCz = 0.0;
                    float kH0 = knowmeSnowDisplacement(position.xz, kC0);
                    float kHx = knowmeSnowDisplacement(position.xz + vec2(0.16, 0.0), kCx);
                    float kHz = knowmeSnowDisplacement(position.xz + vec2(0.0, 0.16), kCz);
                    objectNormal = normalize(vec3(-(kHx - kH0) / 0.16, 1.0, -(kHz - kH0) / 0.16));
                    vKnowmeCompact = kC0;`
                )
                .replace(
                    "#include <begin_vertex>",
                    `#include <begin_vertex>
                    float kUnusedC = 0.0;
                    transformed.y += knowmeSnowDisplacement(transformed.xz, kUnusedC);`
                )
                .replace(
                    "#include <worldpos_vertex>",
                    `#include <worldpos_vertex>
                    vTerrainWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
                    vTerrainWNorm = normalize(mat3(modelMatrix) * objectNormal);`
                );
            shader.fragmentShader = shader.fragmentShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    uniform float uKnowmeTime;
                    uniform vec2 uWindDir;
                    uniform float uWindStrength;
                    uniform float uGust;
                    uniform sampler2D uFlowMap;
                    uniform sampler2D uObstacleMap;
                    uniform vec4 uObsBounds;
                    uniform vec2 uWindOffset;
                    uniform sampler2D uTransportMap;
                    uniform sampler2D uIceAlbedo;
                    varying float vKnowmeCompact;
                    varying vec3 vTerrainWPos;
                    varying vec3 vTerrainWNorm;
                    ${ICE_GLSL_COMMON}
                    float tGroundSnowflake(vec2 wp, float cellScale) {
                        vec2 g = wp * cellScale;
                        vec2 id = floor(g);
                        vec2 f = fract(g) - 0.5;
                        float h = kHash2(id);
                        if (h < 0.44) return 0.0;
                        float ang = h * 6.283185;
                        float cs = cos(ang); float sn = sin(ang);
                        vec2 q = vec2(f.x * cs - f.y * sn, f.x * sn + f.y * cs);
                        float rad = length(q);
                        if (rad > 0.46) return 0.0;
                        float a = atan(q.y, q.x);
                        float sec = abs(mod(a + 0.523598, 1.047197) - 0.523598);
                        float arm = 1.0 - smoothstep(0.028, 0.105, sec * max(rad, 0.08));
                        float br = smoothstep(0.16, 0.30, sin(rad * 36.0 - sec * 11.0));
                        float rim = 1.0 - smoothstep(0.24, 0.42, rad);
                        float core = 1.0 - smoothstep(0.02, 0.08, rad);
                        return clamp(max(core * 0.75, arm * (0.45 + 0.55 * br)) * rim, 0.0, 1.0);
                    }`
                )
                .replace(
                    "#include <map_fragment>",
                    `#ifdef USE_MAP
                        vec2 tWp = vTerrainWPos.xz;
                        vec2 rotUv = mat2(0.82, -0.57, 0.57, 0.82) * tWp;
                        vec3 snowTexA = texture2D(map, tWp * 0.12).rgb;
                        vec3 snowTexB = texture2D(map, rotUv * 0.31 + vec2(3.1, -1.7)).rgb;
                        vec3 realSnowTex = mix(snowTexA, snowTexB, 0.42);
                        diffuseColor.rgb *= realSnowTex;
                    #endif`
                )
                .replace(
                    "#include <color_fragment>",
                    `#include <color_fragment>
                    vec2 twp = vTerrainWPos.xz;
                    vec2 obsUv = clamp((twp - uObsBounds.xy) * uObsBounds.zw, 0.0, 1.0);
                    vec4 obs = texture2D(uObstacleMap, obsUv);
                    float shelter = obs.r;
                    float leeAccum = obs.g;
                    float contactAO = obs.b;
                    float trailBlend = obs.a;

                    float tMacro = kFbm2(twp * 0.055);
                    float tMid = kFbm2(twp * 0.22 + vec2(tMacro * 1.4, -tMacro * 0.9));
                    float tMicro = kNoise2(twp * 3.1);
                    float tRidge = 1.0 - abs(kNoise2(twp * 0.85 + tMacro * 1.5) * 2.0 - 1.0);
                    float tCrack = smoothstep(0.82, 0.96, tRidge);

                    /* Physical wind flow + obstacle shelter modulation */
                    vec4 fmSample = texture2D(uFlowMap, twp * 0.036);
                    vec2 fmCurl = (fmSample.rg * 2.0 - 1.0) * 0.38;
                    vec2 localWind = normalize(uWindDir + fmCurl);
                    vec2 localPerp = vec2(-localWind.y, localWind.x);
                    float effectiveWind = uWindStrength * (1.0 - shelter * 0.78);
                    float transportAmt = smoothstep(0.18, 0.92, effectiveWind);

                    /* 3-scale advection aligned strictly with shared WindField */
                    float flowRate = 0.05 + effectiveWind * 0.20 + uGust * 0.22;
                    float flowPhase = length(uWindOffset) * (0.028 + flowRate * 0.08);
                    float flowP0 = fract(flowPhase);
                    float flowP1 = fract(flowPhase + 0.5);
                    float flowW = abs(flowP0 * 2.0 - 1.0);
                    float flowDist = 4.2 + uGust * 5.6;
                    vec2 flowUvBase = vec2(dot(twp, localWind) * 0.14, dot(twp, localPerp) * 0.56);
                    float macroStream = mix(
                        kFbm2(flowUvBase * 0.55 - vec2(flowP0 * flowDist * 0.7, 0.0)),
                        kFbm2(flowUvBase * 0.55 - vec2(flowP1 * flowDist * 0.7, 0.0) + vec2(3.1, 1.7)),
                        flowW
                    );
                    float mesoStream = mix(
                        kFbm2(flowUvBase - vec2(flowP0 * flowDist, fmCurl.y * 1.1)),
                        kFbm2(flowUvBase - vec2(flowP1 * flowDist, fmCurl.y * 1.1) + vec2(5.7, -2.3)),
                        flowW
                    );
                    float fineStreak = mix(
                        kNoise2(vec2(flowUvBase.x * 2.6 - flowP0 * 8.4, flowUvBase.y * 3.8 + mesoStream * 1.7)),
                        kNoise2(vec2(flowUvBase.x * 2.6 - flowP1 * 8.4, flowUvBase.y * 3.8 + mesoStream * 1.7)),
                        flowW
                    );
                    /* Sastrugi erosion channels reveal deeper glacial cyan ice; drifting powder forms luminous cyan-white trails */
                    float shearExposure = (1.0 - shelter) * (0.42 + 0.58 * clamp(dot(vTerrainWNorm.xz, -uWindDir) * 0.5 + 0.5, 0.0, 1.0));
                    float iceChannel = smoothstep(0.40, 0.74, tMid * 0.68 + fmSample.a * 0.32) * shearExposure;
                    float iceMask = clamp(iceChannel * 0.66 + vKnowmeCompact * 0.42 + tCrack * 0.22 + trailBlend * 0.38, 0.0, 0.88);
                    iceMask *= (1.0 - leeAccum * 0.72);

                    float driftSheet = smoothstep(0.32, 0.74, macroStream * 0.34 + mesoStream * 0.38 + fineStreak * 0.28)
                        * (0.34 + transportAmt * 0.56 + uGust * 0.34) * (1.0 - shelter * 0.68);
                    vec4 transport = texture2D(uTransportMap, obsUv);
                    float depositedSnow = transport.r;
                    float loosePowder = transport.g;
                    float erodedIce = transport.b;
                    float crystalLoad = transport.a;
                    iceMask = clamp(iceMask + erodedIce * shearExposure * 0.62, 0.0, 0.92);
                    driftSheet *= mix(0.22, 1.0, loosePowder);

                    vec2 iceUvA = twp * 0.14 + vec2(tMacro * 0.06, -tMacro * 0.05);
                    vec3 glacialTex = texture2D(uIceAlbedo, iceUvA).rgb;
                    vec3 deepIce = glacialTex * vec3(0.42, 0.76, 0.90);
                    deepIce = mix(deepIce, vec3(0.18, 0.46, 0.62), tCrack * 0.46);

                    vec3 snowRich = diffuseColor.rgb * mix(vec3(0.84, 0.91, 0.95), vec3(0.98, 0.99, 1.0), leeAccum * 0.65 + tMicro * 0.35);
                    vec3 groundCol = mix(snowRich, deepIce, iceMask * 0.76);

                    /* Crystalline 6-fold frost structures anchored in glacial patches */
                    float flakeA = tGroundSnowflake(twp, 0.48);
                    float flakeB = tGroundSnowflake(twp + vec2(3.7, -2.9), 1.05);
                    float groundCrystal = clamp(max(flakeA, flakeB * 0.82) * (0.45 + 0.55 * fmSample.b) * (0.35 + iceMask * 0.65), 0.0, 1.0);
                    groundCol = mix(groundCol, vec3(0.56, 0.86, 0.96), groundCrystal * 0.62);

                    /* Clearly legible wind-transported cyan-white powder trails integrated right into the snow surface */
                    vec3 powderStreamCol = mix(vec3(0.40, 0.80, 0.94), vec3(0.90, 0.98, 1.0), fineStreak * 0.72 + 0.18);
                    groundCol = mix(groundCol, powderStreamCol, clamp(driftSheet * 0.68, 0.0, 0.78));
                    groundCol = mix(groundCol, vec3(0.93, 0.97, 0.99), depositedSnow * (0.20 + leeAccum * 0.34));
                    groundCol = mix(groundCol, vec3(0.58, 0.84, 0.92), crystalLoad * loosePowder * 0.42);

                    /* Contact ambient occlusion under trees, rocks & Igloo + boot compaction darkening */
                    groundCol *= mix(0.46, 1.0, contactAO);
                    groundCol = mix(groundCol, groundCol * vec3(0.72, 0.82, 0.90), vKnowmeCompact * 0.46);
                    diffuseColor.rgb = groundCol;

                    float tIceMask = iceMask;
                    float tCrystalMask = groundCrystal;
                    float tDriftMask = driftSheet;
                    float tMicroGrain = tMicro;`
                )
                .replace(
                    "#include <roughnessmap_fragment>",
                    `#include <roughnessmap_fragment>
                    float tSnowR = 0.88 + tMicroGrain * 0.08;
                    float tIceR = 0.25 + tMicroGrain * 0.14;
                    float baseR = mix(tSnowR, tIceR, tIceMask);
                    baseR = mix(baseR, 0.24 + tMicroGrain * 0.10, tCrystalMask * 0.65);
                    roughnessFactor = clamp(mix(baseR, 0.84, tDriftMask * 0.42), 0.22, 0.96);`
                );
            shader.uniforms.uIceAlbedo = { value: iceTexture };
        };
        const terrain = new THREE.Mesh(terrainGeometry, terrainMaterial);
        terrain.position.z = -62;
        terrain.frustumCulled = false;
        terrain.receiveShadow = renderer.shadowMap.enabled;
        worldGraph.terrain.add(terrain);

        /* =========================================================
           SHARED ICE & SNOW MATERIAL ARCHITECTURE (A-H)
        ========================================================= */
        const IceMaterials = {
            compactedSnow: terrainMaterial,
            solidIce: new THREE.MeshPhysicalMaterial({
                color: 0xaad3e2, map: iceTexture, normalMap: iceNormalTexture, roughnessMap: iceRoughnessTexture,
                normalScale: new THREE.Vector2(0.28, 0.28), roughness: 0.26, metalness: 0.03,
                clearcoat: 0.68, clearcoatRoughness: 0.16, envMapIntensity: isMobile ? 0.65 : 1.05
            }),
            crystalIce: new THREE.MeshPhysicalMaterial({
                color: 0x9bd2e4, map: iceTexture, normalMap: iceNormalTexture, roughnessMap: iceRoughnessTexture,
                normalScale: new THREE.Vector2(0.24, 0.24), roughness: 0.18, metalness: 0.04,
                clearcoat: 0.82, clearcoatRoughness: 0.09,
                transparent: true, opacity: 0.86, depthWrite: true,
                emissive: 0x0b2c3b, emissiveIntensity: 0.10
            }),
            fineFrost: new THREE.MeshStandardMaterial({
                color: 0xe6f1f6, map: snowTexture, normalMap: snowNormalTexture, roughnessMap: snowRoughnessTexture,
                normalScale: new THREE.Vector2(0.16, 0.16), roughness: 0.92, metalness: 0.01
            }),
            powderDrift: new THREE.MeshStandardMaterial({
                color: 0xecf4f8, map: snowTexture, normalMap: snowNormalTexture, roughnessMap: snowRoughnessTexture,
                normalScale: new THREE.Vector2(0.14, 0.14), roughness: 0.94, metalness: 0.0
            })
        };

        /* =========================================================
           REALISTIC RECONSTRUCTED WINTER PINE TREES (3 ARCHETYPES)
        ========================================================= */
        function createPineBoughTexture(size) {
            const c = document.createElement("canvas");
            c.width = size; c.height = size;
            const ctx = c.getContext("2d");
            ctx.clearRect(0, 0, size, size);
            const s = size / 512;
            ctx.save();
            ctx.scale(s, s);
            let rng = 193847;
            const rnd = () => { rng = (rng * 1664525 + 1013904223) >>> 0; return rng / 4294967296; };

            const drawNeedleSpray = (ox, oy, ang, len, thick, shade) => {
                const steps = Math.max(12, Math.round(len * 0.22));
                for (let k = 0; k < steps; k += 1) {
                    const t = k / steps;
                    const bx = ox + Math.cos(ang) * (t * len);
                    const by = oy + Math.sin(ang) * (t * len);
                    const nLen = (18 + rnd() * 24) * (1.0 - t * 0.48) * thick;
                    for (const side of [-1, 1]) {
                        const nAng = ang + side * (0.48 + rnd() * 0.34);
                        const tx = bx + Math.cos(nAng) * nLen;
                        const ty = by + Math.sin(nAng) * nLen;
                        const frostTip = rnd() > 0.72;
                        const g = Math.round(46 + shade * 24 + t * 14 + rnd() * 14);
                        ctx.strokeStyle = frostTip
                            ? `rgba(${g + 125}, ${g + 145}, ${g + 150}, 0.95)`
                            : `rgba(${Math.round(g * 0.56)}, ${g + 18}, ${Math.round(g * 0.78)}, 0.98)`;
                        ctx.lineWidth = 2.0 + rnd() * 1.4;
                        ctx.lineCap = "round";
                        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(tx, ty); ctx.stroke();
                    }
                }
                ctx.strokeStyle = "#4b382c";
                ctx.lineWidth = 4.2 * thick;
                ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + Math.cos(ang) * len * 0.88, oy + Math.sin(ang) * len * 0.88); ctx.stroke();
            };

            /* Main central bough stem pointing up (+y to top of UV) with rich angled sub-branchlets */
            drawNeedleSpray(256, 485, -Math.PI / 2, 420, 1.15, 0.25);
            for (let b = 0; b < 7; b += 1) {
                const frac = 0.14 + b * 0.115;
                const sy = 485 - frac * 410;
                const subLen = (155 - b * 14) * (0.85 + rnd() * 0.3);
                for (const side of [-1, 1]) {
                    const ang = -Math.PI / 2 + side * (0.58 + rnd() * 0.18);
                    drawNeedleSpray(256 + side * 4, sy, ang, subLen, 0.86 - b * 0.05, 0.55 + (b % 2) * 0.25);
                }
            }
            ctx.restore();
            const tex = new THREE.CanvasTexture(c);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), isMobile ? 2 : 4);
            tex.generateMipmaps = true;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.needsUpdate = true;
            resourceTexture.push(tex);
            return tex;
        }
        const pineBoughTexture = createPineBoughTexture(deviceTier === "mobile" ? 256 : 512);

        function createVolumetricBoughGeo() {
            const positions = [];
            const normals = [];
            const uvs = [];
            const indices = [];
            const wings = [
                { roll: 0, yaw: 0, droop: 0.16, scaleW: 0.56, len: 1.0 },
                { roll: 0.62, yaw: 0.28, droop: 0.22, scaleW: 0.44, len: 0.86 },
                { roll: -0.62, yaw: -0.28, droop: 0.22, scaleW: 0.44, len: 0.86 }
            ];
            wings.forEach(w => {
                const segL = 3;
                const segW = 2;
                const baseIdx = positions.length / 3;
                const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, w.yaw, w.roll));
                for (let il = 0; il <= segL; il += 1) {
                    const v = il / segL;
                    for (let iw = 0; iw <= segW; iw += 1) {
                        const u = iw / segW;
                        const x0 = (u - 0.5) * 2.0 * w.scaleW * (1.0 - v * 0.18);
                        const y0 = -v * v * w.droop + Math.abs(u - 0.5) * -0.08;
                        const z0 = v * w.len;
                        const pt = new THREE.Vector3(x0, y0, z0).applyQuaternion(q);
                        const nrm = new THREE.Vector3((u - 0.5) * 0.45, 0.88, 0.22).normalize().applyQuaternion(q);
                        positions.push(pt.x, pt.y, pt.z);
                        normals.push(nrm.x, nrm.y, nrm.z);
                        uvs.push(u, v);
                    }
                }
                for (let il = 0; il < segL; il += 1) {
                    for (let iw = 0; iw < segW; iw += 1) {
                        const a = baseIdx + il * (segW + 1) + iw;
                        const b = a + 1;
                        const c = a + (segW + 1);
                        const d = c + 1;
                        indices.push(a, c, b, b, c, d);
                    }
                }
            });
            const geo = new THREE.BufferGeometry();
            geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
            geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
            geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
            geo.setIndex(indices);
            return geo;
        }

        function createTreeArchetype(archIdx) {
            let rng = 40911 + archIdx * 13379;
            const rnd = () => { rng = (rng * 1664525 + 1013904223) >>> 0; return rng / 4294967296; };

            const height = archIdx === 0 ? 5.95 : (archIdx === 1 ? 5.25 : 4.75);
            const maxSpread = archIdx === 0 ? 2.05 : (archIdx === 1 ? 2.28 : 1.78);
            const leanX = (archIdx === 1 ? 0.26 : (archIdx === 0 ? -0.10 : 0.12));
            const leanZ = (archIdx === 2 ? 0.16 : -0.08);
            const trunkCurve = yNorm => new THREE.Vector3(
                leanX * Math.pow(yNorm, 1.45) + Math.sin(yNorm * 4.5 + archIdx) * 0.055,
                yNorm * height - 0.24,
                leanZ * Math.pow(yNorm, 1.45) + Math.cos(yNorm * 3.8 + archIdx) * 0.045
            );

            /* 1. Tapered, root-flared curved bark trunk */
            const tPos = []; const tUv = []; const tIdx = [];
            const rings = 11; const sides = isMobile ? 7 : 9;
            for (let r = 0; r <= rings; r += 1) {
                const v = r / rings;
                const center = trunkCurve(v);
                const buttress = v < 0.14 ? 1.0 + Math.pow((0.14 - v) / 0.14, 1.8) * 0.55 : 1.0;
                const rad = (0.145 * Math.pow(1.0 - v * 0.88, 0.92) + 0.012) * buttress;
                for (let s = 0; s <= sides; s += 1) {
                    const u = s / sides;
                    const ang = u * Math.PI * 2;
                    const barkJitter = 1.0 + Math.sin(ang * 5.0 + v * 14.0) * 0.065 + (rnd() - 0.5) * 0.04;
                    tPos.push(center.x + Math.cos(ang) * rad * barkJitter, center.y, center.z + Math.sin(ang) * rad * barkJitter);
                    tUv.push(u * 1.4, v * 4.2);
                }
            }
            for (let r = 0; r < rings; r += 1) {
                for (let s = 0; s < sides; s += 1) {
                    const a = r * (sides + 1) + s; const b = a + 1;
                    const c = a + (sides + 1); const d = c + 1;
                    tIdx.push(a, c, b, b, c, d);
                }
            }
            const trunkGeo = new THREE.BufferGeometry();
            trunkGeo.setAttribute("position", new THREE.Float32BufferAttribute(tPos, 3));
            trunkGeo.setAttribute("uv", new THREE.Float32BufferAttribute(tUv, 2));
            trunkGeo.setIndex(tIdx);
            trunkGeo.computeVertexNormals();

            /* 2. Organic drooping-then-upturned primary & secondary branches + bough placements */
            const bPos = []; const bIdx = [];
            function addBranchSeg(start, end, r0, r1, radial = 5) {
                const dir = end.clone().sub(start);
                if (dir.lengthSq() < 0.0001) return;
                dir.normalize();
                const helper = Math.abs(dir.y) < 0.90 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
                const tan = new THREE.Vector3().crossVectors(dir, helper).normalize();
                const bit = new THREE.Vector3().crossVectors(dir, tan).normalize();
                const base = bPos.length / 3;
                for (let ring = 0; ring < 2; ring += 1) {
                    const c = ring === 0 ? start : end;
                    const r = ring === 0 ? r0 : r1;
                    for (let side = 0; side < radial; side += 1) {
                        const a = (side / radial) * Math.PI * 2;
                        const v = c.clone().addScaledVector(tan, Math.cos(a) * r).addScaledVector(bit, Math.sin(a) * r);
                        bPos.push(v.x, v.y, v.z);
                    }
                }
                for (let side = 0; side < radial; side += 1) {
                    const next = (side + 1) % radial;
                    bIdx.push(base + side, base + radial + side, base + next, base + next, base + radial + side, base + radial + next);
                }
            }

            const boughList = [];
            const snowPadList = [];
            const tiers = deviceTier === "mobile" ? 8 : (deviceTier === "tablet" ? 10 : 12);
            for (let tier = 0; tier < tiers; tier += 1) {
                const tFrac = tier / (tiers - 1);
                const yFrac = 0.14 + tFrac * 0.80;
                const trunkCenter = trunkCurve(yFrac);
                const taper = Math.pow(1.0 - tFrac * 0.86, 0.85);
                const count = Math.max(4, Math.round((deviceTier === "mobile" ? 6 : 8) - tFrac * 3.5));
                for (let b = 0; b < count; b += 1) {
                    const angle = (b / count) * Math.PI * 2 + tier * 0.43 + (rnd() - 0.5) * 0.24;
                    const length = maxSpread * taper * (0.76 + rnd() * 0.34);
                    const start = trunkCenter.clone();
                    const droopY = (0.34 - tFrac * 0.28) * length;
                    const mid = start.clone().add(new THREE.Vector3(Math.cos(angle) * length * 0.54, -droopY * 0.78, Math.sin(angle) * length * 0.54));
                    const tip = start.clone().add(new THREE.Vector3(Math.cos(angle) * length, -droopY * 0.42 + tFrac * 0.12, Math.sin(angle) * length));
                    const rBase = 0.056 * (1.0 - tFrac * 0.65);
                    addBranchSeg(start, mid, rBase, rBase * 0.52, 5);
                    addBranchSeg(mid, tip, rBase * 0.52, 0.009, 4);

                    const boughFracList = deviceTier === "mobile" ? [0.42, 0.84] : [0.34, 0.66, 0.94];
                    boughFracList.forEach((f, bi) => {
                        const pos = f < 0.54 ? start.clone().lerp(mid, f / 0.54) : mid.clone().lerp(tip, (f - 0.54) / 0.46);
                        const dir = f < 0.54 ? mid.clone().sub(start).normalize() : tip.clone().sub(mid).normalize();
                        const bScale = (0.58 + (1.0 - tFrac) * 0.42) * (0.72 + f * 0.34);
                        boughList.push({
                            pos,
                            dir,
                            scale: bScale,
                            tipFactor: clamp01((f * length) / maxSpread) * (0.28 + tFrac * 0.72),
                            snowTier: tFrac
                        });
                        if (bi >= boughFracList.length - 1 && (tier % 2 === 0 || tFrac > 0.45) && rnd() > 0.22) {
                            snowPadList.push({
                                pos: pos.clone().add(new THREE.Vector3(0, 0.045 * bScale, 0)),
                                dir: new THREE.Vector3(dir.x, 0, dir.z).normalize(),
                                sx: 0.42 * bScale,
                                sy: 0.12 * bScale,
                                sz: 0.55 * bScale,
                                tipFactor: clamp01((f * length) / maxSpread) * (0.28 + tFrac * 0.72)
                            });
                        }
                    });

                    /* Secondary lateral twigs for complex lower/mid silhouette */
                    if (tFrac < 0.78) {
                        [-1, 1].forEach(side => {
                            const twAngle = angle + side * (0.54 + rnd() * 0.16);
                            const twStart = start.clone().lerp(mid, 0.72);
                            const twLen = length * 0.38 * (0.85 + rnd() * 0.3);
                            const twEnd = twStart.clone().add(new THREE.Vector3(Math.cos(twAngle) * twLen, -0.06, Math.sin(twAngle) * twLen));
                            addBranchSeg(twStart, twEnd, rBase * 0.38, 0.005, 4);
                            if (deviceTier === "desktop") {
                                boughList.push({
                                    pos: twStart.clone().lerp(twEnd, 0.65),
                                    dir: twEnd.clone().sub(twStart).normalize(),
                                    scale: (0.44 + (1.0 - tFrac) * 0.24),
                                    tipFactor: 0.58 + tFrac * 0.35,
                                    snowTier: tFrac
                                });
                            }
                        });
                    }
                }
            }
            /* Crown apex leader boughs */
            const crownTop = trunkCurve(0.96);
            for (let c = 0; c < 4; c += 1) {
                const a = (c / 4) * Math.PI * 2;
                boughList.push({
                    pos: crownTop.clone().add(new THREE.Vector3(Math.cos(a) * 0.06, -0.04, Math.sin(a) * 0.06)),
                    dir: new THREE.Vector3(Math.cos(a) * 0.45, 0.88, Math.sin(a) * 0.45).normalize(),
                    scale: 0.46,
                    tipFactor: 0.75,
                    snowTier: 1.0
                });
            }

            const branchGeo = new THREE.BufferGeometry();
            branchGeo.setAttribute("position", new THREE.Float32BufferAttribute(bPos, 3));
            const bUv = new Float32Array((bPos.length / 3) * 2);
            for (let v = 0; v < bPos.length / 3; v += 1) {
                bUv[v * 2] = Math.atan2(bPos[v * 3 + 2], bPos[v * 3]) / (Math.PI * 2) + 0.5;
                bUv[v * 2 + 1] = bPos[v * 3 + 1] / height;
            }
            branchGeo.setAttribute("uv", new THREE.Float32BufferAttribute(bUv, 2));
            branchGeo.setIndex(bIdx);
            branchGeo.computeVertexNormals();
            return { trunkGeo, branchGeo, boughList, snowPadList };
        }

        const treeArchCount = deviceTier === "mobile" ? 2 : 3;
        const treeArchetypes = Array.from({ length: treeArchCount }, (_, idx) => createTreeArchetype(idx));

        const applyBarkFrostShader = (material, cacheKey, withWindSway) => {
            material.customProgramCacheKey = () => cacheKey;
            material.onBeforeCompile = shader => {
                shader.uniforms.uWindDir = terrainUniforms.windDir;
                shader.uniforms.uWindStrength = terrainUniforms.windStrength;
                shader.uniforms.uGust = terrainUniforms.gust;
                shader.uniforms.uKnowmeTime = terrainUniforms.time;
                shader.vertexShader = shader.vertexShader
                    .replace(
                        "#include <common>",
                        `#include <common>
                        uniform vec2 uWindDir;
                        uniform float uWindStrength;
                        uniform float uGust;
                        uniform float uKnowmeTime;
                        varying vec3 vBarkWPos;
                        varying vec3 vBarkWNorm;`
                    )
                    .replace(
                        "#include <begin_vertex>",
                        withWindSway
                            ? `#include <begin_vertex>
                            float bTip = smoothstep(0.28, 1.85, length(position.xz)) * smoothstep(0.4, 4.5, position.y);
                            float bPhase = dot(position.xz, vec2(1.9, 2.3));
                            float bWave = sin(uKnowmeTime * 1.55 + bPhase) * (0.045 + uGust * 0.055) * uWindStrength;
                            transformed.x += uWindDir.x * bWave * bTip;
                            transformed.z += uWindDir.y * bWave * bTip;
                            transformed.y += cos(uKnowmeTime * 1.9 + bPhase) * 0.015 * bTip * uWindStrength;`
                            : "#include <begin_vertex>"
                    )
                    .replace(
                        "#include <worldpos_vertex>",
                        `#include <worldpos_vertex>
                        vec4 bwp = vec4(transformed, 1.0);
                        #ifdef USE_INSTANCING
                            bwp = instanceMatrix * bwp;
                        #endif
                        bwp = modelMatrix * bwp;
                        vBarkWPos = bwp.xyz;
                        vec3 bwn = objectNormal;
                        #ifdef USE_INSTANCING
                            bwn = mat3(instanceMatrix) * bwn;
                        #endif
                        vBarkWNorm = normalize(mat3(modelMatrix) * bwn);`
                    );
                shader.fragmentShader = shader.fragmentShader
                    .replace(
                        "#include <common>",
                        `#include <common>
                        uniform vec2 uWindDir;
                        varying vec3 vBarkWPos;
                        varying vec3 vBarkWNorm;
                        ${ICE_GLSL_COMMON}`
                    )
                    .replace(
                        "#include <color_fragment>",
                        `#include <color_fragment>
                        vec3 bkN = normalize(vBarkWNorm);
                        float bkNoise = kNoise3(vBarkWPos * 3.4);
                        float bkWindFace = clamp(dot(bkN.xz, -uWindDir), 0.0, 1.0);
                        float bkUpFace = smoothstep(0.18, 0.72, bkN.y);
                        float bkFrost = clamp((bkWindFace * 0.34 + bkUpFace * 0.62) * (0.48 + 0.52 * bkNoise), 0.0, 0.76);
                        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.84, 0.91, 0.95), bkFrost);`
                    );
            };
        };
        const trunkMaterial = new THREE.MeshStandardMaterial({
            color: 0x6f5947, map: spruceBarkTexture, normalMap: spruceBarkNormal, roughnessMap: spruceBarkRoughness,
            normalScale: new THREE.Vector2(0.38, 0.38), roughness: 0.96, metalness: 0.0
        });
        applyBarkFrostShader(trunkMaterial, "knowme-spruce-trunk-frost-v6", false);
        const branchMaterial = new THREE.MeshStandardMaterial({
            color: 0x5c4a3c, map: spruceBarkTexture, normalMap: spruceBarkNormal, roughnessMap: spruceBarkRoughness,
            normalScale: new THREE.Vector2(0.28, 0.28), roughness: 0.95, metalness: 0.0
        });
        applyBarkFrostShader(branchMaterial, "knowme-spruce-branch-frost-wind-v6", true);

        const boughGeo = createVolumetricBoughGeo();
        const boughMaterial = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            map: pineBoughTexture,
            alphaTest: 0.32,
            side: THREE.DoubleSide,
            roughness: 0.86,
            metalness: 0.02
        });
        boughMaterial.customProgramCacheKey = () => "knowme-pine-bough-wind-frost-v1";
        boughMaterial.onBeforeCompile = shader => {
            shader.uniforms.uWindDir = terrainUniforms.windDir;
            shader.uniforms.uWindStrength = terrainUniforms.windStrength;
            shader.uniforms.uGust = terrainUniforms.gust;
            shader.uniforms.uKnowmeTime = terrainUniforms.time;
            shader.vertexShader = shader.vertexShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    attribute vec2 aWindTip;
                    uniform vec2 uWindDir;
                    uniform float uWindStrength;
                    uniform float uGust;
                    uniform float uKnowmeTime;
                    varying vec3 vBoughWPos;
                    varying vec3 vBoughWNorm;
                    varying float vSnowLoad;`
                )
                .replace(
                    "#include <project_vertex>",
                    `vec4 mvPosition = vec4( transformed, 1.0 );
                    #ifdef USE_INSTANCING
                        mvPosition = instanceMatrix * mvPosition;
                    #endif
                    vec4 bwPos = modelMatrix * mvPosition;
                    float swayAmp = aWindTip.x * (0.055 + uGust * 0.075) * uWindStrength * smoothstep(0.10, 0.90, uv.y);
                    float phase = aWindTip.y + dot(bwPos.xz, vec2(0.45, 0.38));
                    float flutter = sin(uKnowmeTime * 1.85 + phase) + 0.35 * sin(uKnowmeTime * 3.1 + phase * 1.6);
                    bwPos.x += uWindDir.x * swayAmp * flutter;
                    bwPos.z += uWindDir.y * swayAmp * flutter;
                    bwPos.y += cos(uKnowmeTime * 2.1 + phase) * swayAmp * 0.25;
                    vBoughWPos = bwPos.xyz;
                    vec3 bwN = objectNormal;
                    #ifdef USE_INSTANCING
                        bwN = mat3(instanceMatrix) * bwN;
                    #endif
                    vBoughWNorm = normalize(mat3(modelMatrix) * bwN);
                    vSnowLoad = clamp(aWindTip.x * 0.8 + 0.35, 0.0, 1.0);
                    mvPosition = viewMatrix * bwPos;
                    gl_Position = projectionMatrix * mvPosition;`
                );
            shader.fragmentShader = shader.fragmentShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    varying vec3 vBoughWPos;
                    varying vec3 vBoughWNorm;
                    varying float vSnowLoad;
                    ${ICE_GLSL_COMMON}`
                )
                .replace(
                    "#include <color_fragment>",
                    `#include <color_fragment>
                    float upFace = smoothstep(-0.08, 0.62, vBoughWNorm.y);
                    float fNoise = kNoise3(vBoughWPos * 2.8);
                    float snowCover = clamp((upFace * 0.72 + fNoise * 0.32 - 0.28) * vSnowLoad, 0.0, 0.88);
                    vec3 needleSnow = mix(vec3(0.76, 0.87, 0.93), vec3(0.93, 0.97, 0.99), fNoise);
                    diffuseColor.rgb = mix(diffuseColor.rgb * 0.90, needleSnow, snowCover);`
                )
                .replace(
                    "#include <roughnessmap_fragment>",
                    `#include <roughnessmap_fragment>
                    roughnessFactor = mix(0.84, 0.92, clamp(vBoughWNorm.y, 0.0, 1.0));`
                );
        };

        /* Conforming sculpted branch snow saddles (sit directly ON top of curved upper boughs, never floating spheres). */
        const snowPadGeo = new THREE.SphereGeometry(0.5, isMobile ? 7 : 10, isMobile ? 4 : 6);
        const spPos = snowPadGeo.getAttribute("position");
        for (let i = 0; i < spPos.count; i += 1) {
            const px = spPos.getX(i);
            const py = spPos.getY(i);
            const pz = spPos.getZ(i);
            const domeY = py > 0 ? py * 0.85 : py * 0.22;
            const n = 1.0 + Math.sin(px * 11.3 + pz * 9.7) * 0.14 + Math.cos(pz * 15.1 - px * 6.4) * 0.08;
            spPos.setXYZ(i, px * n, domeY * n, pz * n);
        }
        snowPadGeo.computeVertexNormals();
        const snowPadMaterial = new THREE.MeshStandardMaterial({
            color: 0xecf3f7, map: snowTexture, normalMap: snowNormalTexture, roughnessMap: snowRoughnessTexture,
            normalScale: new THREE.Vector2(0.14, 0.14), roughness: 0.93, metalness: 0.0
        });
        snowPadMaterial.onBeforeCompile = shader => {
            shader.uniforms.uWindDir = terrainUniforms.windDir;
            shader.uniforms.uWindStrength = terrainUniforms.windStrength;
            shader.uniforms.uGust = terrainUniforms.gust;
            shader.uniforms.uKnowmeTime = terrainUniforms.time;
            shader.vertexShader = shader.vertexShader
                .replace("#include <common>", "#include <common>\nattribute vec2 aWindTip;\nuniform vec2 uWindDir;\nuniform float uWindStrength;\nuniform float uGust;\nuniform float uKnowmeTime;")
                .replace(
                    "#include <project_vertex>",
                    `vec4 mvPosition = vec4( transformed, 1.0 );
                    #ifdef USE_INSTANCING
                        mvPosition = instanceMatrix * mvPosition;
                    #endif
                    vec4 swPos = modelMatrix * mvPosition;
                    float sway = aWindTip.x * (0.048 + uGust * 0.065) * uWindStrength;
                    float ph = aWindTip.y + dot(swPos.xz, vec2(0.45, 0.38));
                    swPos.x += uWindDir.x * sway * sin(uKnowmeTime * 1.85 + ph);
                    swPos.z += uWindDir.y * sway * sin(uKnowmeTime * 1.85 + ph);
                    mvPosition = viewMatrix * swPos;
                    gl_Position = projectionMatrix * mvPosition;`
                );
        };

        const archTreeCounts = Array.from({ length: treeArchCount }, () => 0);
        let totalBoughs = 0;
        let totalSnowPads = 0;
        treeAnchors.forEach(tr => {
            archTreeCounts[tr.arch] += 1;
            totalBoughs += treeArchetypes[tr.arch].boughList.length;
            totalSnowPads += treeArchetypes[tr.arch].snowPadList.length;
        });

        const trunkMeshes = treeArchetypes.map((a, idx) => new THREE.InstancedMesh(a.trunkGeo, trunkMaterial, Math.max(1, archTreeCounts[idx])));
        const branchMeshes = treeArchetypes.map((a, idx) => new THREE.InstancedMesh(a.branchGeo, branchMaterial, Math.max(1, archTreeCounts[idx])));
        const archWrite = Array.from({ length: treeArchCount }, () => 0);

        const foliageMesh = new THREE.InstancedMesh(boughGeo, boughMaterial, totalBoughs);
        const foliageWindTips = new Float32Array(totalBoughs * 2);
        const snowPadsMesh = new THREE.InstancedMesh(snowPadGeo, snowPadMaterial, totalSnowPads);
        const snowPadWindTips = new Float32Array(totalSnowPads * 2);

        let fIdx = 0;
        let spIdx = 0;
        const zForward = new THREE.Vector3(0, 0, 1);
        treeAnchors.forEach(tr => {
            const arch = treeArchetypes[tr.arch];
            const ai = archWrite[tr.arch]++;
            const baseY = groundHeight(tr.x, tr.z) - 0.04;
            const origin = new THREE.Vector3(tr.x, baseY, tr.z);
            const rotQ = new THREE.Quaternion().setFromAxisAngle(upAxis, tr.rotation);
            const scaleVec = new THREE.Vector3(tr.scale * tr.widthFactor, tr.scale, tr.scale * tr.widthFactor);

            dummy.position.copy(origin);
            dummy.quaternion.copy(rotQ);
            dummy.scale.copy(scaleVec);
            dummy.updateMatrix();
            trunkMeshes[tr.arch].setMatrixAt(ai, dummy.matrix);
            branchMeshes[tr.arch].setMatrixAt(ai, dummy.matrix);

            const bTint = new THREE.Color().setHSL(0.08 + (tr.phase % 0.03), 0.16, 0.44 + (tr.snowCoverage - 0.5) * 0.10);
            branchMeshes[tr.arch].setColorAt(ai, bTint);

            arch.boughList.forEach(b => {
                const wp = b.pos.clone().multiply(scaleVec).applyQuaternion(rotQ).add(origin);
                const wd = b.dir.clone().multiply(scaleVec).applyQuaternion(rotQ).normalize();
                dummy.position.copy(wp);
                dummy.quaternion.setFromUnitVectors(zForward, wd);
                dummy.scale.setScalar(b.scale * tr.scale * (0.88 + tr.widthFactor * 0.16));
                dummy.updateMatrix();
                foliageMesh.setMatrixAt(fIdx, dummy.matrix);
                const fc = new THREE.Color(0x2d4e3b).lerp(new THREE.Color(0x9cb4bc), clamp01((b.snowTier * 0.65 + tr.snowCoverage * 0.35) * 0.55));
                foliageMesh.setColorAt(fIdx, fc);
                foliageWindTips[fIdx * 2] = b.tipFactor;
                foliageWindTips[fIdx * 2 + 1] = tr.phase;
                fIdx += 1;
            });

            arch.snowPadList.forEach(sp => {
                const wp = sp.pos.clone().multiply(scaleVec).applyQuaternion(rotQ).add(origin);
                const wd = sp.dir.clone().applyQuaternion(rotQ).normalize();
                dummy.position.copy(wp);
                dummy.quaternion.setFromUnitVectors(zForward, wd);
                dummy.scale.set(sp.sx * tr.scale * tr.widthFactor, sp.sy * tr.scale * (0.8 + tr.snowCoverage * 0.4), sp.sz * tr.scale);
                dummy.updateMatrix();
                snowPadsMesh.setMatrixAt(spIdx, dummy.matrix);
                snowPadsMesh.setColorAt(spIdx, new THREE.Color().setHSL(0.55, 0.12, 0.88 + (tr.snowCoverage - 0.5) * 0.08));
                snowPadWindTips[spIdx * 2] = sp.tipFactor;
                snowPadWindTips[spIdx * 2 + 1] = tr.phase;
                spIdx += 1;
            });
        });

        boughGeo.setAttribute("aWindTip", new THREE.InstancedBufferAttribute(foliageWindTips, 2));
        snowPadGeo.setAttribute("aWindTip", new THREE.InstancedBufferAttribute(snowPadWindTips, 2));
        trunkMeshes.forEach((m, i) => { m.count = archTreeCounts[i]; m.castShadow = renderer.shadowMap.enabled; m.instanceMatrix.setUsage(THREE.StaticDrawUsage); worldGraph.trees.add(m); });
        branchMeshes.forEach((m, i) => { m.count = archTreeCounts[i]; m.instanceMatrix.setUsage(THREE.StaticDrawUsage); worldGraph.trees.add(m); });
        foliageMesh.count = fIdx;
        foliageMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        if (foliageMesh.instanceColor) foliageMesh.instanceColor.needsUpdate = true;
        snowPadsMesh.count = spIdx;
        snowPadsMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        if (snowPadsMesh.instanceColor) snowPadsMesh.instanceColor.needsUpdate = true;
        worldGraph.trees.add(foliageMesh, snowPadsMesh);

        /* =========================================================
           REALISTIC FROZEN MOUNTAIN ROCKS (3 CLEAVED ARCHETYPES + LEEWARD SNOWDRIFTS)
        ========================================================= */
        function createAlpineRockGeometry(variant) {
            let rng = 91823 + variant * 7417;
            const rnd = () => { rng = (rng * 1664525 + 1013904223) >>> 0; return rng / 4294967296; };
            const geo = new THREE.IcosahedronGeometry(1.0, deviceTier === "mobile" ? 2 : 3);
            const planes = [];
            for (let p = 0; p < 7; p += 1) {
                const n = new THREE.Vector3(rnd() * 2 - 1, (rnd() * 1.4 - 0.35), rnd() * 2 - 1).normalize();
                planes.push({ n, dist: 0.68 + rnd() * 0.28 });
            }
            const pos = geo.getAttribute("position");
            for (let i = 0; i < pos.count; i += 1) {
                const v = new THREE.Vector3().fromBufferAttribute(pos, i);
                const dir = v.clone().normalize();
                let r = 0.96;
                planes.forEach(pl => {
                    const proj = dir.dot(pl.n);
                    if (proj > 0.22) r = Math.min(r, pl.dist / Math.max(0.28, proj));
                });
                const ridge = Math.abs(Math.sin(dir.x * 5.2 + dir.z * 4.1 + variant)) * 0.14
                    + Math.cos(dir.y * 7.8 - dir.x * 3.4) * 0.06;
                v.copy(dir).multiplyScalar(r + ridge);
                if (v.y < -0.22) v.y = -0.22 + (v.y + 0.22) * 0.45;
                pos.setXYZ(i, v.x, v.y, v.z);
            }
            geo.computeVertexNormals();
            return geo;
        }

        const rockMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xb7c4cb,
            map: rockTexture,
            normalMap: rockNormalTexture,
            roughnessMap: rockRoughnessTexture,
            normalScale: new THREE.Vector2(isMobile ? 0.46 : 0.64, isMobile ? 0.46 : 0.64),
            roughness: 0.90,
            metalness: 0.04,
            clearcoat: 0.28,
            clearcoatRoughness: 0.36
        });
        rockMaterial.customProgramCacheKey = () => "knowme-frosted-alpine-rock-v1";
        rockMaterial.onBeforeCompile = shader => {
            shader.uniforms.uRockSnowMap = { value: snowTexture };
            shader.uniforms.uRockIceMap = { value: iceTexture };
            shader.uniforms.uWindDir = terrainUniforms.windDir;
            shader.vertexShader = shader.vertexShader
                .replace("#include <common>", "#include <common>\nvarying vec3 vRockWPos;\nvarying vec3 vRockWNorm;")
                .replace(
                    "#include <worldpos_vertex>",
                    `#include <worldpos_vertex>
                    vec4 rwp = vec4(transformed, 1.0);
                    #ifdef USE_INSTANCING
                        rwp = instanceMatrix * rwp;
                    #endif
                    rwp = modelMatrix * rwp;
                    vRockWPos = rwp.xyz;
                    vec3 rwn = objectNormal;
                    #ifdef USE_INSTANCING
                        rwn = mat3(instanceMatrix) * rwn;
                    #endif
                    vRockWNorm = normalize(mat3(modelMatrix) * rwn);`
                );
            shader.fragmentShader = shader.fragmentShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    uniform sampler2D uRockSnowMap;
                    uniform sampler2D uRockIceMap;
                    uniform vec2 uWindDir;
                    varying vec3 vRockWPos;
                    varying vec3 vRockWNorm;
                    ${ICE_GLSL_COMMON}`
                )
                .replace(
                    "#include <map_fragment>",
                    `#ifdef USE_MAP
                        vec3 rn = normalize(vRockWNorm);
                        vec3 stoneCol = kTriplanar(map, vRockWPos, rn, 0.58) * vec3(0.46, 0.52, 0.58);
                        float rMacro = kNoise3(vRockWPos * 1.45);
                        float rMicro = kNoise3(vRockWPos * 6.8);
                        float iceCrevice = smoothstep(0.56, 0.84, rMacro * 0.65 + (1.0 - abs(rn.y)) * 0.35);
                        vec3 iceGlaze = kTriplanar(uRockIceMap, vRockWPos, rn, 0.45) * vec3(0.52, 0.78, 0.88);
                        stoneCol = mix(stoneCol, iceGlaze, iceCrevice * 0.36);

                        /* Wind-sheltered & top-ledge snow accumulation on rock surfaces */
                        float leeSlope = clamp(dot(rn.xz, uWindDir) * 0.5 + 0.5, 0.0, 1.0);
                        float topSnow = smoothstep(0.32, 0.74, rn.y + (rMacro - 0.5) * 0.28 + leeSlope * 0.14);
                        vec3 snowCol = kTriplanar(uRockSnowMap, vRockWPos, rn, 0.42) * vec3(0.92, 0.96, 0.99);
                        diffuseColor.rgb = mix(stoneCol, snowCol, clamp(topSnow * 0.92 + (rMicro - 0.5) * 0.06, 0.0, 0.94));
                        float rSnowMask = topSnow;
                        float rIceMask = iceCrevice * (1.0 - topSnow);
                    #else
                        float rSnowMask = 0.0;
                        float rIceMask = 0.0;
                    #endif`
                )
                .replace(
                    "#include <roughnessmap_fragment>",
                    `#include <roughnessmap_fragment>
                    roughnessFactor = clamp(mix(mix(0.86, 0.22, rIceMask), 0.92, rSnowMask), 0.18, 0.96);`
                );
        };
        IceMaterials.frostedRock = rockMaterial;

        const rockGeos = [0, 1, 2].map(v => createAlpineRockGeometry(v));
        const rockCounts = [0, 0, 0];
        rockAnchors.forEach(rk => { rockCounts[rk.variant] += 1; });
        const rockMeshes = rockGeos.map((g, vi) => new THREE.InstancedMesh(g, rockMaterial, Math.max(1, rockCounts[vi])));
        const rockWrite = [0, 0, 0];

        /* Wind-sheltered leeward snowdrift mounds seamlessly anchoring every rock into the snowpack. */
        const rockDriftGeo = new THREE.SphereGeometry(1.0, isMobile ? 8 : 12, isMobile ? 5 : 7);
        const rdp = rockDriftGeo.getAttribute("position");
        for (let i = 0; i < rdp.count; i += 1) {
            const x = rdp.getX(i); const y = rdp.getY(i); const z = rdp.getZ(i);
            const tail = z > 0 ? 1.0 + z * 0.65 : 1.0;
            const flatY = y > 0 ? y * (1.0 - z * 0.18) : y * 0.20;
            rdp.setXYZ(i, x * (1.0 - Math.max(0, z) * 0.35), flatY, z * tail);
        }
        rockDriftGeo.computeVertexNormals();
        const rockLeeDrifts = new THREE.InstancedMesh(rockDriftGeo, IceMaterials.powderDrift, rockAnchors.length);

        rockAnchors.forEach((rk, ri) => {
            const wi = rockWrite[rk.variant]++;
            const gy = groundHeight(rk.x, rk.z);
            dummy.position.set(rk.x, gy + rk.sy * 0.02, rk.z);
            dummy.rotation.set(0.06 * Math.sin(rk.rotation), rk.rotation, 0.05 * Math.cos(rk.rotation));
            dummy.scale.set(rk.sx, rk.sy, rk.sz);
            dummy.updateMatrix();
            rockMeshes[rk.variant].setMatrixAt(wi, dummy.matrix);
            rockMeshes[rk.variant].setColorAt(wi, new THREE.Color().setHSL(0.56, 0.10, 0.72 + (rk.frost - 0.5) * 0.18));

            const driftDist = Math.max(rk.sx, rk.sz) * 0.72;
            const dx = rk.x + windField.dirX * driftDist;
            const dz = rk.z + windField.dirZ * driftDist;
            dummy.position.set(dx, groundHeight(dx, dz) - 0.02, dz);
            dummy.rotation.set(0, Math.atan2(windField.dirX, windField.dirZ), 0);
            dummy.scale.set(rk.sx * 1.15, rk.sy * 0.42, Math.max(rk.sx, rk.sz) * 1.55);
            dummy.updateMatrix();
            rockLeeDrifts.setMatrixAt(ri, dummy.matrix);
        });
        rockMeshes.forEach((m, i) => { m.count = rockCounts[i]; m.castShadow = renderer.shadowMap.enabled; m.receiveShadow = renderer.shadowMap.enabled; m.instanceMatrix.setUsage(THREE.StaticDrawUsage); worldGraph.rocks.add(m); });
        rockLeeDrifts.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        worldGraph.rocks.add(rockLeeDrifts);

        /* =========================================================
           COHERENT IGLOO ARCHITECTURE, ENTRANCE VESTIBULE & INTERIOR LAB
        ========================================================= */
        const finalClearing = new THREE.Group();
        finalClearing.name = "FinalClearingRoot";
        finalClearing.position.set(0.8, groundHeight(0.8, -146), -146);
        worldGraph.iglooArch.add(finalClearing);

        const houseBase = new THREE.Mesh(new THREE.CylinderGeometry(6.25, 6.50, 0.42, 48), IceMaterials.fineFrost);
        houseBase.position.y = 0.12;
        finalClearing.add(houseBase);

        const iceBlockMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xd8e8ee,
            map: iceTexture,
            normalMap: iceNormalTexture,
            roughnessMap: iceRoughnessTexture,
            normalScale: new THREE.Vector2(isMobile ? 0.22 : 0.32, isMobile ? 0.22 : 0.32),
            roughness: 0.46,
            metalness: 0.01,
            clearcoat: 0.45,
            clearcoatRoughness: 0.26,
            transmission: deviceTier === "desktop" ? 0.05 : 0.0,
            thickness: 1.05,
            ior: 1.31,
            attenuationColor: new THREE.Color(0x8bc2d4),
            attenuationDistance: 3.6,
            envMapIntensity: isMobile ? 0.62 : 0.92,
            emissive: 0x092433,
            emissiveIntensity: 0.05
        });
        iceBlockMaterial.customProgramCacheKey = () => "knowme-igloo-triplanar-pbr-v3";
        iceBlockMaterial.onBeforeCompile = shader => {
            shader.uniforms.uIglooSnowMap = { value: snowTexture };
            shader.uniforms.uIglooBaseY = { value: finalClearing.position.y };
            shader.vertexShader = shader.vertexShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    varying vec3 vIglooWorldPos;
                    varying vec3 vIglooWorldNorm;
                    varying vec3 vIglooLocalPos;`
                )
                .replace(
                    "#include <worldpos_vertex>",
                    `#include <worldpos_vertex>
                    vIglooLocalPos = position;
                    vec4 iglooPos = vec4( transformed, 1.0 );
                    #ifdef USE_INSTANCING
                        iglooPos = instanceMatrix * iglooPos;
                    #endif
                    iglooPos = modelMatrix * iglooPos;
                    vIglooWorldPos = iglooPos.xyz;
                    vec3 iglooN = objectNormal;
                    #ifdef USE_INSTANCING
                        iglooN = mat3( instanceMatrix ) * iglooN;
                    #endif
                    vIglooWorldNorm = normalize( mat3( modelMatrix ) * iglooN );`
                );
            shader.fragmentShader = shader.fragmentShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    uniform sampler2D uIglooSnowMap;
                    uniform float uIglooBaseY;
                    varying vec3 vIglooWorldPos;
                    varying vec3 vIglooWorldNorm;
                    varying vec3 vIglooLocalPos;
                    ${ICE_GLSL_COMMON}`
                )
                .replace(
                    "#include <map_fragment>",
                    `#ifdef USE_MAP
                        vec3 iNorm = normalize(vIglooWorldNorm);
                        vec3 iceMacro = kTriplanar(map, vIglooWorldPos, iNorm, 0.18);
                        vec3 iceMicro = kTriplanar(map, vIglooWorldPos + vec3(3.7, 1.3, 2.1), iNorm, 0.62);
                        vec3 iceCol = mix(iceMacro, iceMicro, 0.42);
                        float macroVar = kNoise3(vIglooWorldPos * 0.56);
                        float detailVar = kNoise3(vIglooWorldPos * 2.40 + 4.1);
                        float microGrain = kNoise3(vIglooWorldPos * 10.5);
                        float crack = smoothstep(0.76, 0.92, abs(kNoise3(vIglooWorldPos * 2.15 + macroVar * 1.35) - 0.5) * 2.0);
                        vec3 deepGlacier = vec3(0.50, 0.69, 0.78);
                        vec3 paleCrystal = vec3(0.84, 0.91, 0.94);
                        iceCol = mix(iceCol * paleCrystal, deepGlacier, clamp(0.14 + (1.0 - macroVar) * 0.20 - detailVar * 0.08, 0.0, 0.42));
                        iceCol = mix(iceCol, vec3(0.92, 0.96, 0.98), crack * 0.24);
                        float edgeDist = max(abs(vIglooLocalPos.x), abs(vIglooLocalPos.y));
                        float creviceAO = 1.0 - smoothstep(0.36, 0.50, edgeDist) * 0.22;
                        float localH = vIglooWorldPos.y - uIglooBaseY;
                        float slopeSnow = smoothstep(0.24, 0.78, max(iNorm.y, 0.0)) * (0.58 + 0.42 * detailVar);
                        float baseSnow = (1.0 - smoothstep(0.10, 2.55, localH)) * (0.55 + 0.45 * macroVar);
                        float jointFrost = smoothstep(0.30, 0.49, edgeDist) * (0.38 + 0.62 * detailVar);
                        float snowMask = clamp(max(slopeSnow * 0.82, baseSnow * 0.86) + jointFrost * 0.40 + (microGrain - 0.5) * 0.08, 0.0, 0.94);
                        vec3 snowLayer = mix(kTriplanar(uIglooSnowMap, vIglooWorldPos, iNorm, 0.36), vec3(0.91, 0.94, 0.96), 0.42);
                        diffuseColor.rgb *= mix(iceCol, snowLayer, snowMask) * creviceAO;
                        float iglooSnowMask = snowMask;
                    #else
                        float iglooSnowMask = 0.0;
                    #endif`
                )
                .replace(
                    "#include <roughnessmap_fragment>",
                    `#include <roughnessmap_fragment>
                    float iRoughVar = kNoise3(vIglooWorldPos * 1.55 + 2.3);
                    roughnessFactor = mix(mix(0.26, 0.48, iRoughVar), mix(0.84, 0.96, iRoughVar), iglooSnowMask);`
                );
        };
        IceMaterials.structuralIce = iceBlockMaterial;

        const domeRows = isMobile ? 9 : 12;
        const domeBlockGeometry = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5);
        const domeBlockVertices = domeBlockGeometry.getAttribute("position");
        const bevelRadius = 0.165;
        for (let vertex = 0; vertex < domeBlockVertices.count; vertex += 1) {
            const source = new THREE.Vector3(
                domeBlockVertices.getX(vertex),
                domeBlockVertices.getY(vertex),
                domeBlockVertices.getZ(vertex)
            );
            const inner = new THREE.Vector3(
                THREE.MathUtils.clamp(source.x, -0.5 + bevelRadius, 0.5 - bevelRadius),
                THREE.MathUtils.clamp(source.y, -0.5 + bevelRadius, 0.5 - bevelRadius),
                THREE.MathUtils.clamp(source.z, -0.5 + bevelRadius, 0.5 - bevelRadius)
            );
            const bevelVector = source.clone().sub(inner);
            if (bevelVector.lengthSq() > 0.000001) inner.add(bevelVector.normalize().multiplyScalar(bevelRadius));
            const facet = Math.sin(source.x * 31.7 + source.y * 23.1 + source.z * 41.3) * 0.015
                + Math.cos(source.x * 17.2 - source.y * 29.4 + source.z * 13.8) * 0.009;
            inner.addScaledVector(source.clone().normalize(), facet);
            domeBlockVertices.setXYZ(vertex, inner.x, inner.y, inner.z);
        }
        domeBlockGeometry.computeVertexNormals();

        /* Outer blocks sit at radius=5.44 (inner face 5.16 > interior vault 4.96) so blocks NEVER pierce interior walls. */
        const domeBlockCount = isMobile ? 256 : 332;
        const domeBlocks = new THREE.InstancedMesh(domeBlockGeometry, iceBlockMaterial, domeBlockCount);
        domeBlocks.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        let domeIndex = 0;
        const domeRadius = 5.44;
        const domeHeight = 5.08;
        const domeBaseY = 0.28;
        const phiMin = 0.04;
        const phiMax = Math.PI * 0.5 - 0.12;
        const rowPhiStep = (phiMax - phiMin) / domeRows;
        const rowArcHeight = (domeRadius * 0.5 + domeHeight * 0.5) * rowPhiStep;
        dummy.rotation.order = "YXZ";
        for (let row = 0; row < domeRows; row += 1) {
            const phi = phiMin + (row + 0.5) * rowPhiStep;
            const y = domeBaseY + domeHeight * Math.sin(phi);
            const ringRadius = domeRadius * Math.cos(phi);
            const segments = Math.max(8, Math.round((Math.PI * 2 * ringRadius) / 0.96));
            const blockWidth = (Math.PI * 2 * ringRadius / segments) * 1.05;
            const blockHeight = rowArcHeight * 1.15;
            const blockDepth = 0.56 * (1 - (row / domeRows) * 0.14);
            for (let segment = 0; segment < segments; segment += 1) {
                const angle = (segment / segments) * Math.PI * 2 + (row % 2) * (Math.PI / segments);
                const doorwayAngle = Math.atan2(Math.sin(angle), Math.cos(angle));
                if (y < 3.06 && Math.abs(doorwayAngle) < 0.36) continue;
                if (domeIndex >= domeBlockCount) break;
                dummy.position.set(Math.sin(angle) * ringRadius, y, Math.cos(angle) * ringRadius);
                dummy.rotation.set(-phi + (random() - 0.5) * 0.014, angle, (random() - 0.5) * 0.012);
                dummy.scale.set(
                    blockWidth * (0.98 + random() * 0.04),
                    blockHeight * (0.98 + random() * 0.04),
                    blockDepth * (0.96 + random() * 0.06)
                );
                dummy.updateMatrix();
                domeBlocks.setMatrixAt(domeIndex, dummy.matrix);
                const sideVar = Math.sin(angle * 2.0 + row * 0.7) * 0.035;
                domeBlocks.setColorAt(domeIndex, new THREE.Color().setHSL(0.535 + random() * 0.025, 0.14 + random() * 0.10, 0.78 + sideVar + random() * 0.08));
                domeIndex += 1;
            }
        }
        dummy.rotation.order = "XYZ";
        domeBlocks.count = domeIndex;
        domeBlocks.castShadow = renderer.shadowMap.enabled;
        domeBlocks.receiveShadow = renderer.shadowMap.enabled;
        finalClearing.add(domeBlocks);
        const keystoneCap = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 1.10, 0.42, 16), iceBlockMaterial);
        keystoneCap.position.set(0, domeBaseY + domeHeight - 0.08, 0);
        finalClearing.add(keystoneCap);

        /* Sculpted interior ice-masonry dome vault (radius 4.96m) with real horizontal block relief & mortar seams. */
        const innerVaultRadius = 4.96;
        const shellRows = isMobile ? 28 : 42;
        const shellSegments = isMobile ? 68 : 98;
        const shellPositions = [];
        const shellUvs = [];
        const shellIndices = [];
        for (let row = 0; row <= shellRows; row += 1) {
            const v = row / shellRows;
            const y = 0.36 + v * (domeHeight - 0.38);
            const normH = THREE.MathUtils.clamp(y / domeHeight, 0, 0.985);
            const radius = innerVaultRadius * Math.sqrt(Math.max(0.015, 1 - normH * normH));
            const courseWave = Math.abs(Math.sin(v * Math.PI * 10.0));
            const courseBump = Math.pow(courseWave, 0.38) * 0.028 - 0.012;
            const courseRow = Math.floor(v * 10.0);
            for (let segment = 0; segment <= shellSegments; segment += 1) {
                const u = segment / shellSegments;
                const angle = u * Math.PI * 2;
                const stagger = (courseRow % 2) * 0.5;
                const vertGroove = Math.pow(Math.abs(Math.sin((u * 26.0 + stagger) * Math.PI)), 0.32);
                const blockRelief = courseBump * (0.45 + 0.55 * vertGroove) + Math.sin(angle * 9 + row * 0.41) * 0.008;
                const r = radius + blockRelief;
                shellPositions.push(Math.sin(angle) * r, y, Math.cos(angle) * r);
                shellUvs.push(u * 3.0, v * 2.5);
            }
        }
        for (let row = 0; row < shellRows; row += 1) {
            const yMid = 0.36 + ((row + 0.5) / shellRows) * (domeHeight - 0.38);
            for (let segment = 0; segment < shellSegments; segment += 1) {
                const angle = ((segment + 0.5) / shellSegments) * Math.PI * 2;
                const doorAngle = Math.atan2(Math.sin(angle), Math.cos(angle));
                const doorMaxAngle = yMid < 2.02 ? 0.31 : (yMid < 2.90 ? 0.31 * Math.sqrt(Math.max(0, 1 - Math.pow((yMid - 2.02) / 0.88, 2))) : 0);
                if (doorMaxAngle > 0.02 && Math.abs(doorAngle) < doorMaxAngle) continue;
                const a = row * (shellSegments + 1) + segment;
                const b = a + shellSegments + 1;
                shellIndices.push(a, b, a + 1, a + 1, b, b + 1);
            }
        }
        const domeInnerGeometry = new THREE.BufferGeometry();
        domeInnerGeometry.setAttribute("position", new THREE.Float32BufferAttribute(shellPositions, 3));
        domeInnerGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(shellUvs, 2));
        domeInnerGeometry.setIndex(shellIndices);
        domeInnerGeometry.computeVertexNormals();

        const domeInnerMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xd6e3e8, map: snowTexture, normalMap: snowNormalTexture,
            roughnessMap: snowRoughnessTexture,
            normalScale: new THREE.Vector2(isMobile ? 0.24 : 0.32, isMobile ? 0.24 : 0.32),
            roughness: 0.72, metalness: 0.01,
            clearcoat: 0.25, clearcoatRoughness: 0.38,
            transparent: false, depthWrite: true,
            side: THREE.BackSide, emissive: 0x0b1f29, emissiveIntensity: 0.05
        });
        domeInnerMaterial.customProgramCacheKey = () => "knowme-igloo-interior-v3";
        domeInnerMaterial.onBeforeCompile = shader => {
            shader.uniforms.uIntIceMap = { value: iceTexture };
            shader.uniforms.uIntBaseY = { value: finalClearing.position.y };
            shader.vertexShader = shader.vertexShader
                .replace("#include <common>", "#include <common>\nvarying vec3 vIntWPos;\nvarying vec3 vIntWNorm;")
                .replace(
                    "#include <worldpos_vertex>",
                    `#include <worldpos_vertex>
                    vec4 intWP = modelMatrix * vec4(transformed, 1.0);
                    vIntWPos = intWP.xyz;
                    vIntWNorm = normalize(mat3(modelMatrix) * objectNormal);`
                );
            shader.fragmentShader = shader.fragmentShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    uniform sampler2D uIntIceMap;
                    uniform float uIntBaseY;
                    varying vec3 vIntWPos;
                    varying vec3 vIntWNorm;
                    ${ICE_GLSL_COMMON}`
                )
                .replace(
                    "#include <map_fragment>",
                    `#ifdef USE_MAP
                        vec3 nInt = normalize(vIntWNorm);
                        float hInt = vIntWPos.y - uIntBaseY;
                        float nMacro = kNoise3(vIntWPos * 0.56);
                        float nStrata = kNoise3(vec3(vIntWPos.x * 0.48, vIntWPos.y * 2.2, vIntWPos.z * 0.48));
                        float nFine = kNoise3(vIntWPos * 3.8 + 1.9);
                        float intCrack = smoothstep(0.79, 0.93, abs(kNoise3(vIntWPos * 2.2 + nMacro * 1.1) - 0.5) * 2.0);
                        vec3 sLayer = kTriplanar(map, vIntWPos, nInt, 0.30);
                        vec3 iLayer = kTriplanar(uIntIceMap, vIntWPos, nInt, 0.22);
                        /* Desaturated natural architectural stratification: snow cove -> carved glacier masonry -> frosted ceiling */
                        float baseBand = 1.0 - smoothstep(0.54, 1.65, hInt);
                        float ceilingBand = smoothstep(3.15, 4.70, hInt);
                        float snowBand = clamp(baseBand * 0.84 + ceilingBand * 0.68 + (nStrata - 0.46) * 0.34, 0.18, 0.92);
                        float floorContactAO = 0.82 + 0.18 * smoothstep(0.45, 1.25, hInt);
                        vec3 denseIce = mix(iLayer * vec3(0.74, 0.84, 0.89), vec3(0.80, 0.88, 0.91), nMacro * 0.42);
                        denseIce = mix(denseIce, vec3(0.92, 0.96, 0.98), intCrack * 0.22);
                        vec3 compSnow = mix(sLayer, vec3(0.91, 0.94, 0.96), 0.48);
                        diffuseColor.rgb *= mix(denseIce, compSnow, snowBand) * floorContactAO * (0.94 + nFine * 0.09);
                        float intSnowFactor = snowBand;
                    #else
                        float intSnowFactor = 0.5;
                    #endif`
                )
                .replace(
                    "#include <roughnessmap_fragment>",
                    `#include <roughnessmap_fragment>
                    float intSpark = smoothstep(0.86, 0.98, kNoise3(vIntWPos * 11.5));
                    roughnessFactor = clamp(mix(0.38, 0.88, intSnowFactor) - intSpark * 0.16, 0.20, 0.94);`
                );
        };
        IceMaterials.interiorVault = domeInnerMaterial;

        const domeInnerShell = new THREE.Mesh(domeInnerGeometry, domeInnerMaterial);
        domeInnerShell.renderOrder = 1;
        finalClearing.add(domeInnerShell);

        /* V6: Radial frosted-ice interior vault ribs & perimeter floor frost seal */
        const vaultRibsGroup = new THREE.Group();
        vaultRibsGroup.name = "IglooVaultRibs";
        const vaultRibAngles = [0.68, 1.48, 2.28, 3.14, 4.00, 4.80, 5.60];
        const ribSegs = isMobile ? 12 : 18;
        vaultRibAngles.forEach(ang => {
            const pts = [];
            for (let i = 0; i <= ribSegs; i += 1) {
                const t = i / ribSegs;
                const y = 0.44 + t * (domeHeight - 0.52);
                const nh = THREE.MathUtils.clamp(y / domeHeight, 0, 0.96);
                const r = (innerVaultRadius - 0.06) * Math.sqrt(Math.max(0.02, 1 - nh * nh));
                pts.push(new THREE.Vector3(Math.sin(ang) * r, y, Math.cos(ang) * r));
            }
            const ribGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), ribSegs, 0.065, 6, false);
            vaultRibsGroup.add(new THREE.Mesh(ribGeo, iceBlockMaterial));
        });
        const crownCollar = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.085, 8, isMobile ? 24 : 36), iceBlockMaterial);
        crownCollar.rotation.x = Math.PI / 2;
        crownCollar.position.y = domeHeight - 0.22;
        vaultRibsGroup.add(crownCollar);
        const baseFrostSeal = new THREE.Mesh(
            new THREE.TorusGeometry(innerVaultRadius - 0.05, 0.14, 8, isMobile ? 32 : 48, Math.PI * 1.78),
            IceMaterials.fineFrost
        );
        baseFrostSeal.name = "IglooBaseSeal";
        baseFrostSeal.rotation.set(Math.PI / 2, 0, Math.PI * 0.61);
        baseFrostSeal.position.y = 0.50;
        vaultRibsGroup.add(baseFrostSeal);
        finalClearing.add(vaultRibsGroup);

        /* Sculpted Vaulted Entrance Vestibule Tunnel bridging exterior archway smoothly to interior chamber. */
        const entryFrame = new THREE.Group();
        entryFrame.name = "EntranceVestibule";
        entryFrame.position.set(0, 0.2, 5.18);
        finalClearing.add(entryFrame);

        const tunnelShape = new THREE.Shape();
        const tOuterR = 1.72;
        const tInnerR = 1.36;
        const tWallH = 1.82;
        tunnelShape.moveTo(-tOuterR, 0);
        tunnelShape.lineTo(-tOuterR, tWallH);
        tunnelShape.absarc(0, tWallH, tOuterR, Math.PI, 0, true);
        tunnelShape.lineTo(tOuterR, 0);
        tunnelShape.lineTo(tInnerR, 0);
        tunnelShape.lineTo(tInnerR, tWallH);
        tunnelShape.absarc(0, tWallH, tInnerR, 0, Math.PI, false);
        tunnelShape.lineTo(-tInnerR, 0);
        tunnelShape.closePath();
        const tunnelGeo = new THREE.ExtrudeGeometry(tunnelShape, { depth: 1.56, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.025, bevelSegments: 2, curveSegments: isMobile ? 14 : 22 });
        tunnelGeo.translate(0, 0.02, -0.68);
        const tunnelVaultMesh = new THREE.Mesh(tunnelGeo, domeInnerMaterial);
        const tunnelOuterMesh = new THREE.Mesh(tunnelGeo, iceBlockMaterial);
        tunnelOuterMesh.scale.set(1.01, 1.01, 0.98);
        entryFrame.add(tunnelVaultMesh, tunnelOuterMesh);

        const entryBlocks = new THREE.InstancedMesh(domeBlockGeometry, iceBlockMaterial, 17);
        for (let side = 0; side < 2; side += 1) {
            for (let row = 0; row < 4; row += 1) {
                dummy.position.set((side ? 1 : -1) * 1.56, 0.28 + row * 0.44, 0.78);
                dummy.rotation.set((random() - 0.5) * 0.014, (random() - 0.5) * 0.02, (random() - 0.5) * 0.014);
                dummy.scale.set(0.46, 0.46, 0.62);
                dummy.updateMatrix();
                entryBlocks.setMatrixAt(side * 4 + row, dummy.matrix);
            }
        }
        for (let i = 0; i < 9; i += 1) {
            const angle = Math.PI - (i / 8) * Math.PI;
            dummy.position.set(Math.cos(angle) * 1.54, 1.98 + Math.sin(angle) * 1.02, 0.78);
            dummy.rotation.set(0, 0, angle - Math.PI * 0.5);
            dummy.scale.set(0.56, 0.44, 0.62);
            dummy.updateMatrix();
            entryBlocks.setMatrixAt(8 + i, dummy.matrix);
        }
        entryBlocks.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        entryFrame.add(entryBlocks);

        const doorThreshold = new THREE.Mesh(new THREE.BoxGeometry(3.16, 0.16, 1.48), IceMaterials.solidIce);
        doorThreshold.position.set(0, 0.10, 5.84);
        finalClearing.add(doorThreshold);

        /* Sculpted feathered snow-and-ice pathway blending organically into surrounding terrain (zero hard ruler split). */
        const trailPoints = [];
        for (let sample = 0; sample <= 22; sample += 1) {
            const t = sample / 22;
            const z = mix(22, -139.65, t);
            const x = trailCenterAtZ(z);
            trailPoints.push(new THREE.Vector3(x, groundHeight(x, z) + 0.04, z));
        }
        trailPoints[trailPoints.length - 1].set(0.8, groundHeight(0.8, -139.65) + 0.04, -139.65);
        const approachCurve = new THREE.CatmullRomCurve3(trailPoints, false, "centripetal", 0.45);
        const approachSegments = isMobile ? 84 : 128;
        const acrossSegments = isMobile ? 8 : 12;
        const approachPositions = [];
        const approachUvs = [];
        const approachColors = [];
        const approachIndices = [];
        const approachPoint = new THREE.Vector3();
        const approachTangent = new THREE.Vector3();
        const approachSide = new THREE.Vector3();
        const trailCenter = new THREE.Color(0xc5dce6);
        const trailEdge = new THREE.Color(0xeef5f8);
        for (let i = 0; i <= approachSegments; i += 1) {
            const t = i / approachSegments;
            approachPoint.copy(approachCurve.getPoint(t));
            approachTangent.copy(approachCurve.getTangent(t)).normalize();
            approachSide.set(approachTangent.z, 0, -approachTangent.x).normalize();
            const halfWidth = 1.18 + Math.sin(t * Math.PI) * 0.12;
            for (let column = 0; column <= acrossSegments; column += 1) {
                const side = -1 + (column / acrossSegments) * 2;
                const absSide = Math.abs(side);
                const x = approachPoint.x + approachSide.x * halfWidth * side;
                const z = approachPoint.z + approachSide.z * halfWidth * side;
                const centerRise = 0.046 * (1.0 - Math.pow(absSide, 1.55));
                const centerTread = Math.exp(-(side * side) / 0.16) * 0.012;
                const wingBury = Math.pow(Math.max(0, absSide - 0.65) / 0.35, 1.6) * 0.042;
                const y = groundHeight(x, z) + centerRise - centerTread - wingBury;
                approachPositions.push(x, y, z);
                approachUvs.push(t * 54.0, (column / acrossSegments));
                const col = trailCenter.clone().lerp(trailEdge, Math.pow(absSide, 1.35) * 0.72);
                approachColors.push(col.r, col.g, col.b);
            }
            if (i < approachSegments) {
                for (let column = 0; column < acrossSegments; column += 1) {
                    const a = i * (acrossSegments + 1) + column;
                    const b = a + acrossSegments + 1;
                    approachIndices.push(a, b, a + 1, a + 1, b, b + 1);
                }
            }
        }
        const approachGeometry = new THREE.BufferGeometry();
        approachGeometry.setAttribute("position", new THREE.Float32BufferAttribute(approachPositions, 3));
        approachGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(approachUvs, 2));
        approachGeometry.setAttribute("color", new THREE.Float32BufferAttribute(approachColors, 3));
        approachGeometry.setIndex(approachIndices);
        approachGeometry.computeVertexNormals();
        const approachMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xffffff,
            map: trailTexture,
            normalMap: trailNormalTexture,
            roughnessMap: trailRoughnessTexture,
            normalScale: new THREE.Vector2(isMobile ? 0.08 : 0.12, isMobile ? 0.08 : 0.12),
            vertexColors: true,
            roughness: 0.60,
            metalness: 0.02,
            clearcoat: 0.42,
            clearcoatRoughness: 0.24,
            transparent: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -2,
            polygonOffsetUnits: -2
        });
        approachMaterial.customProgramCacheKey = () => "knowme-crystal-ice-path-v4";
        approachMaterial.onBeforeCompile = shader => {
            shader.uniforms.uPathIceMap = { value: iceTexture };
            shader.uniforms.uPathTime = terrainUniforms.time;
            shader.uniforms.uPathWindDir = terrainUniforms.windDir;
            shader.uniforms.uPathWindStrength = terrainUniforms.windStrength;
            shader.uniforms.uPathGust = terrainUniforms.gust;
            shader.vertexShader = shader.vertexShader
                .replace("#include <common>", "#include <common>\nvarying vec3 vPathWPos;\nvarying vec2 vPathUv;")
                .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvPathUv = uv;\nvPathWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
            shader.fragmentShader = shader.fragmentShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    uniform sampler2D uPathIceMap;
                    uniform float uPathTime;
                    uniform vec2 uPathWindDir;
                    uniform float uPathWindStrength;
                    uniform float uPathGust;
                    varying vec3 vPathWPos;
                    varying vec2 vPathUv;
                    ${ICE_GLSL_COMMON}`
                )
                .replace(
                    "#include <map_fragment>",
                    `#ifdef USE_MAP
                        vec3 baseTrail = texture2D(map, vMapUv).rgb;
                        vec2 wp = vPathWPos.xz;
                        float nWarp = kFbm2(wp * 0.34);
                        float nMacro = kFbm2(wp * 0.72 + vec2(nWarp * 0.65, -nWarp * 0.48));
                        float latDist = abs(vPathUv.y - 0.5) * 2.0;
                        float edgeNoised = clamp(latDist + (nMacro - 0.5) * 0.24, 0.0, 1.0);
                        float pathAlpha = 1.0 - smoothstep(0.46, 0.96, edgeNoised);
                        float coreIceMask = 1.0 - smoothstep(0.18, 0.68, edgeNoised);

                        vec3 iceCol = mix(texture2D(uPathIceMap, wp * 0.18).rgb, texture2D(uPathIceMap, mat2(0.76,-0.65,0.65,0.76) * wp * 0.11).rgb, 0.42);
                        float crackBroad = smoothstep(0.82, 0.96, 1.0 - abs(kNoise2(wp * 2.15 + nMacro * 1.15) * 2.0 - 1.0));
                        float nGrain = kNoise2(wp * 10.5);
                        vec3 crystalTint = mix(vec3(0.46, 0.68, 0.78), vec3(0.78, 0.89, 0.94), nMacro * 0.7 + nGrain * 0.3);
                        crystalTint = mix(crystalTint, vec3(0.30, 0.48, 0.58), crackBroad * 0.38);

                        vec2 pPerp = vec2(-uPathWindDir.y, uPathWindDir.x);
                        float pRate = 0.07 + uPathWindStrength * 0.16 + uPathGust * 0.18;
                        float p0 = fract(uPathTime * pRate);
                        float p1 = fract(uPathTime * pRate + 0.5);
                        float pw = abs(p0 * 2.0 - 1.0);
                        vec2 pFlowUv = vec2(dot(wp, uPathWindDir) * 0.22, dot(wp, pPerp) * 0.68);
                        float pDrift = mix(
                            kFbm2(pFlowUv - vec2(p0 * (3.4 + uPathGust * 4.0), 0.0)),
                            kFbm2(pFlowUv - vec2(p1 * (3.4 + uPathGust * 4.0), 0.0) + vec2(4.3, -1.9)),
                            pw
                        );
                        float pathSnowFlow = smoothstep(0.38, 0.76, pDrift) * (0.42 + uPathGust * 0.45);
                        vec3 iceLayered = mix(iceCol * vec3(0.88, 0.95, 0.98), crystalTint, 0.56);
                        iceLayered = mix(iceLayered, vec3(0.78, 0.94, 0.99), pathSnowFlow * 0.52);

                        diffuseColor.rgb *= mix(baseTrail, iceLayered, coreIceMask * 0.82);
                        diffuseColor.a *= pathAlpha;
                        float pathCrystalMask = coreIceMask;
                        float pathGrain = nGrain;
                    #else
                        float pathCrystalMask = 0.0;
                        float pathGrain = 0.5;
                    #endif`
                )
                .replace(
                    "#include <roughnessmap_fragment>",
                    `#include <roughnessmap_fragment>
                    roughnessFactor = clamp(mix(0.88, 0.28 + pathGrain * 0.14, pathCrystalMask), 0.24, 0.95);`
                );
        };
        const doorApproach = new THREE.Mesh(approachGeometry, approachMaterial);
        doorApproach.frustumCulled = true;
        doorApproach.renderOrder = 1;
        worldGraph.terrain.add(doorApproach);

        /* Low-profile snow-buried frozen ice shoulder plates replace the spiky cones along the path. */
        const pathCrystalCount = isMobile ? 14 : 24;
        const pathCrystalGeo = createAlpineRockGeometry(1);
        const pathCrystals = new THREE.InstancedMesh(pathCrystalGeo, IceMaterials.solidIce, pathCrystalCount);
        for (let ci = 0; ci < pathCrystalCount; ci += 1) {
            const t = 0.06 + (ci / pathCrystalCount) * 0.86;
            const pt = approachCurve.getPoint(t);
            const tan = approachCurve.getTangent(t).normalize();
            const sideDir = ci % 2 === 0 ? 1 : -1;
            const lat = sideDir * (1.06 + ((ci * 29) % 10) * 0.045);
            const cx = pt.x + tan.z * lat;
            const cz = pt.z - tan.x * lat;
            const sy = 0.14 + ((ci * 43) % 10) * 0.016;
            dummy.position.set(cx, groundHeight(cx, cz) + sy * 0.12, cz);
            dummy.rotation.set(0.06, ci * 0.95, sideDir * 0.08);
            dummy.scale.set(0.32 + (ci % 3) * 0.09, sy, 0.36 + ((ci + 1) % 3) * 0.10);
            dummy.updateMatrix();
            pathCrystals.setMatrixAt(ci, dummy.matrix);
        }
        pathCrystals.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        worldGraph.terrain.add(pathCrystals);

        /* CrystallineSurfaceDetails: flat ground-embedded 6-fold frosted snowflake patches (zero upright spikes) */
        function makeGroundSnowflakeTex() {
            const sz = 256;
            const cv = document.createElement("canvas");
            cv.width = sz; cv.height = sz;
            const cx = cv.getContext("2d");
            const mid = sz / 2;
            const halo = cx.createRadialGradient(mid, mid, sz * 0.04, mid, mid, sz * 0.48);
            halo.addColorStop(0.0, "rgba(218, 240, 248, 0.58)");
            halo.addColorStop(0.5, "rgba(165, 210, 228, 0.22)");
            halo.addColorStop(1.0, "rgba(165, 210, 228, 0.0)");
            cx.fillStyle = halo;
            cx.beginPath(); cx.arc(mid, mid, sz * 0.48, 0, Math.PI * 2); cx.fill();
            cx.save(); cx.translate(mid, mid);
            for (let arm = 0; arm < 6; arm += 1) {
                cx.save(); cx.rotate((arm / 6) * Math.PI * 2);
                const armLen = sz * (0.36 + (arm % 2) * 0.03);
                const g = cx.createLinearGradient(0, 0, armLen, 0);
                g.addColorStop(0.0, "rgba(235, 248, 255, 0.90)");
                g.addColorStop(0.65, "rgba(170, 218, 236, 0.68)");
                g.addColorStop(1.0, "rgba(170, 218, 236, 0.0)");
                cx.strokeStyle = g; cx.lineWidth = 3.0; cx.lineCap = "round";
                cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(armLen, 0); cx.stroke();
                for (let b = 0; b < 3; b += 1) {
                    const bx = armLen * (0.32 + b * 0.22);
                    const bl = sz * (0.095 - b * 0.018);
                    cx.lineWidth = 2.0 - b * 0.35;
                    for (const sgn of [-1, 1]) {
                        cx.beginPath(); cx.moveTo(bx, 0); cx.lineTo(bx + bl * 0.62, sgn * bl * 0.78); cx.stroke();
                    }
                }
                cx.restore();
            }
            cx.restore();
            const tex = new THREE.CanvasTexture(cv);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), isMobile ? 1 : 4);
            resourceTexture.push(tex);
            return tex;
        }
        const groundFlakeTex = makeGroundSnowflakeTex();
        const groundFlakeGeo = new THREE.PlaneGeometry(1, 1, 1, 1);
        groundFlakeGeo.rotateX(-Math.PI / 2);
        const groundFlakeMat = new THREE.MeshStandardMaterial({
            map: groundFlakeTex, transparent: true, opacity: 0.70, roughness: 0.44, metalness: 0.0,
            depthWrite: false, color: 0xd9eef5, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
        });
        const groundFlakeCount = isMobile ? 28 : (lowPower ? 52 : 88);
        const crystallineSurfaceDetails = new THREE.InstancedMesh(groundFlakeGeo, groundFlakeMat, groundFlakeCount);
        crystallineSurfaceDetails.name = "CrystallineSurfaceDetails";
        const gSlopeN = new THREE.Vector3(); const gUp = new THREE.Vector3(0, 1, 0);
        const gQuat = new THREE.Quaternion(); const gSpin = new THREE.Quaternion(); const gfColor = new THREE.Color();
        for (let fi = 0; fi < groundFlakeCount; fi += 1) {
            const inFront = fi < groundFlakeCount * 0.55;
            const fx = (random() - 0.5) * (inFront ? 24 : 38);
            const fz = inFront ? (18 - random() * 36) : (8 - random() * 124);
            const h0 = groundHeight(fx, fz);
            gSlopeN.set(-(groundHeight(fx + 0.25, fz) - h0) / 0.25, 1.0, -(groundHeight(fx, fz + 0.25) - h0) / 0.25).normalize();
            gQuat.setFromUnitVectors(gUp, gSlopeN);
            gSpin.setFromAxisAngle(gSlopeN, random() * Math.PI * 2);
            const sz = 0.54 + random() * 1.15;
            dummy.position.set(fx, h0 + 0.016, fz);
            dummy.quaternion.copy(gSpin).multiply(gQuat);
            dummy.scale.set(sz, 1.0, sz * (0.86 + random() * 0.28));
            dummy.updateMatrix();
            crystallineSurfaceDetails.setMatrixAt(fi, dummy.matrix);
            gfColor.setHSL(0.54 + (random() - 0.5) * 0.03, 0.28 + random() * 0.18, 0.80 + random() * 0.14);
            crystallineSurfaceDetails.setColorAt(fi, gfColor);
        }
        crystallineSurfaceDetails.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        if (crystallineSurfaceDetails.instanceColor) crystallineSurfaceDetails.instanceColor.needsUpdate = true;
        scene.add(crystallineSurfaceDetails);

        /* A snow berm masks the footing so the ice shelter sits organically in snowdrifts. */
        const snowBermMat = new THREE.MeshStandardMaterial({ map: snowTexture, normalMap: snowNormalTexture, roughnessMap: snowRoughnessTexture, color: 0xf0f5f7, roughness: 0.97 });
        const houseSnowBerm = new THREE.Mesh(
            new THREE.TorusGeometry(5.68, 0.52, 10, isMobile ? 32 : 56),
            snowBermMat
        );
        houseSnowBerm.rotation.x = Math.PI / 2;
        houseSnowBerm.scale.set(1.0, 1.0, 0.58);
        houseSnowBerm.position.set(0, 0.20, 0);
        finalClearing.add(houseSnowBerm);
        const driftGeo = new THREE.SphereGeometry(1, isMobile ? 10 : 14, isMobile ? 6 : 8);
        const driftSpecs = [
            [-4.6, 0.22, 3.6, 1.9, 0.42, 1.4],
            [4.5, 0.24, 3.5, 2.1, 0.46, 1.5],
            [-5.6, 0.26, -1.2, 1.7, 0.48, 2.2],
            [5.7, 0.28, -1.8, 1.8, 0.50, 2.0],
            [0.0, 0.30, -5.8, 3.2, 0.54, 1.6],
            [-2.2, 0.16, 5.5, 1.2, 0.30, 1.0],
            [2.2, 0.16, 5.5, 1.2, 0.30, 1.0]
        ];
        const snowDrifts = new THREE.InstancedMesh(driftGeo, snowBermMat, driftSpecs.length);
        driftSpecs.forEach(([x, y, z, sx, sy, sz], idx) => {
            dummy.position.set(x, y, z);
            dummy.rotation.set(0, idx * 0.72, 0);
            dummy.scale.set(sx, sy, sz);
            dummy.updateMatrix();
            snowDrifts.setMatrixAt(idx, dummy.matrix);
        });
        snowDrifts.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        finalClearing.add(snowDrifts);

        /* Restrained icicles hang naturally under the entrance arch voussoir lip. */
        const icicleCount = isMobile ? 8 : 13;
        const icicleGeo = new THREE.ConeGeometry(0.042, 0.46, 6);
        const icicleMat = new THREE.MeshPhysicalMaterial({
            color: 0xddeaf0, roughness: 0.18, metalness: 0.02,
            clearcoat: 0.78, clearcoatRoughness: 0.12,
            transparent: true, opacity: 0.80, depthWrite: false,
            emissive: 0x112b38, emissiveIntensity: 0.07
        });
        const entryIcicles = new THREE.InstancedMesh(icicleGeo, icicleMat, icicleCount);
        for (let i = 0; i < icicleCount; i += 1) {
            const t = icicleCount === 1 ? 0.5 : i / (icicleCount - 1);
            const archAngle = Math.PI * 0.88 - t * Math.PI * 0.76;
            const lenScale = 0.55 + ((i * 37) % 100) / 100 * 0.85;
            dummy.position.set(
                Math.cos(archAngle) * 1.44,
                2.08 + Math.sin(archAngle) * 0.82 - 0.19 * lenScale,
                0.24 + (i % 2 ? 0.04 : -0.05)
            );
            dummy.rotation.set(Math.PI, i * 0.9, 0);
            dummy.scale.set(0.7 + (i % 3) * 0.16, lenScale, 0.7 + (i % 3) * 0.16);
            dummy.updateMatrix();
            entryIcicles.setMatrixAt(i, dummy.matrix);
        }
        entryIcicles.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        entryFrame.add(entryIcicles);

        /* A restrained, believable research interior sits beyond the open entrance. */
        const interior = new THREE.Group();
        finalClearing.add(interior);
        /* Procedural wood-grain & brushed-metal PBR maps for architectural cohesion */
        const makeWoodTex = () => {
            const c = document.createElement("canvas"); c.width = 512; c.height = 512;
            const ctx = c.getContext("2d"); ctx.fillStyle = "#5d4534"; ctx.fillRect(0, 0, 512, 512);
            for (let y = 0; y < 512; y += 2) {
                const w = Math.sin(y * 0.07) * 14 + Math.cos(y * 0.023) * 8;
                const l = Math.round(62 + (Math.sin(y * 0.19 + w * 0.1) * 0.5 + 0.5) * 26);
                ctx.fillStyle = `rgb(${l + 24}, ${l + 6}, ${l - 12})`;
                ctx.fillRect(0, y, 512, 2);
            }
            const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
            t.colorSpace = THREE.SRGBColorSpace; resourceTexture.push(t); return t;
        };
        const makeBrushedTex = () => {
            const c = document.createElement("canvas"); c.width = 256; c.height = 256;
            const ctx = c.getContext("2d"); ctx.fillStyle = "#9aa4ac"; ctx.fillRect(0, 0, 256, 256);
            for (let y = 0; y < 256; y += 1) {
                const v = 140 + Math.round(((Math.sin(y * 12.9898) * 43758.5453) % 1) * 26);
                ctx.fillStyle = `rgb(${v},${v + 4},${v + 8})`; ctx.fillRect(0, y, 256, 1);
            }
            const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
            t.colorSpace = THREE.SRGBColorSpace; resourceTexture.push(t); return t;
        };
        const woodTex = makeWoodTex();
        const brushedTex = makeBrushedTex();
        const interiorMetal = new THREE.MeshStandardMaterial({
            color: 0x1b2026, roughness: 0.44, metalness: 0.78
        });
        const interiorWood = new THREE.MeshStandardMaterial({
            color: 0xc8b29e, map: woodTex, roughness: 0.68, metalness: 0.04
        });
        const interiorAlum = new THREE.MeshStandardMaterial({
            color: 0xc4cdd4, map: brushedTex, roughness: 0.28, metalness: 0.88
        });
        const interiorGlass = new THREE.MeshPhysicalMaterial({
            color: 0x89d6e6, roughness: 0.16, metalness: 0.08,
            transparent: true, opacity: 0.52,
            clearcoat: 1, clearcoatRoughness: 0.08,
            emissive: 0x083448, emissiveIntensity: 0.12
        });
        const interiorGlow = new THREE.MeshBasicMaterial({
            color: 0x45d4f5, transparent: true, opacity: 0.74,
            blending: THREE.AdditiveBlending, depthWrite: false
        });

        /* Reconstructed natural snow-and-ice floor inside organized FloorRoot scene graph */
        const floorRoot = new THREE.Group();
        floorRoot.name = "FloorRoot";
        const floorBaseGroup = new THREE.Group();
        floorBaseGroup.name = "BaseGeometry";
        const floorSnowGroup = new THREE.Group();
        floorSnowGroup.name = "SnowSurface";
        const floorTransitionsGroup = new THREE.Group();
        floorTransitionsGroup.name = "FloorTransitions";
        const floorCrystalGroup = new THREE.Group();
        floorCrystalGroup.name = "CrystalDetails";
        floorRoot.add(floorBaseGroup, floorSnowGroup, floorTransitionsGroup, floorCrystalGroup);
        interior.add(floorRoot);

        /* Layered world-space snow & glacial-ice PBR material with feathered center ice path & contact AO */
        const interiorFloorMat = new THREE.MeshPhysicalMaterial({
            color: 0xd8e1e5, map: snowTexture, normalMap: snowNormalTexture,
            roughnessMap: snowRoughnessTexture,
            normalScale: new THREE.Vector2(isMobile ? 0.22 : 0.30, isMobile ? 0.22 : 0.30),
            roughness: 0.88, metalness: 0.01,
            clearcoat: 0.28, clearcoatRoughness: 0.30
        });
        interiorFloorMat.customProgramCacheKey = () => "knowme-interior-floor-v3";
        interiorFloorMat.onBeforeCompile = shader => {
            shader.uniforms.uFloorIceMap = { value: iceTexture };
            shader.uniforms.uFloorCenter = { value: new THREE.Vector2(finalClearing.position.x, finalClearing.position.z) };
            shader.vertexShader = shader.vertexShader
                .replace("#include <common>", "#include <common>\nvarying vec3 vFloorWPos;")
                .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvFloorWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;");
            shader.fragmentShader = shader.fragmentShader
                .replace(
                    "#include <common>",
                    `#include <common>
                    uniform sampler2D uFloorIceMap;
                    uniform vec2 uFloorCenter;
                    varying vec3 vFloorWPos;
                    float flHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
                    float flNoise(vec2 p) {
                        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
                        return mix(mix(flHash(i), flHash(i + vec2(1,0)), f.x), mix(flHash(i + vec2(0,1)), flHash(i + vec2(1,1)), f.x), f.y);
                    }`
                )
                .replace(
                    "#include <map_fragment>",
                    `#ifdef USE_MAP
                        vec2 flRel = vFloorWPos.xz - uFloorCenter;
                        float flRad = length(flRel);
                        /* Dual-scale world-space snow & glacial ice sampling prevents repetition */
                        vec3 flSnowA = texture2D(map, vFloorWPos.xz * 0.34).rgb;
                        vec3 flSnowB = texture2D(map, vFloorWPos.xz * 0.88 + vec2(2.7, 1.4)).rgb;
                        vec3 flSnow = mix(flSnowA, flSnowB, 0.38);
                        vec3 flIce = texture2D(uFloorIceMap, vFloorWPos.xz * 0.24).rgb * vec3(0.79, 0.88, 0.91);
                        float nPatch = flNoise(vFloorWPos.xz * 0.68) * 0.60 + flNoise(vFloorWPos.xz * 2.15) * 0.40;
                        float nMicro = flNoise(vFloorWPos.xz * 7.8);
                        float flCrack = smoothstep(0.81, 0.95, abs(flNoise(vFloorWPos.xz * 2.95 + nPatch * 1.1) - 0.5) * 2.0);
                        /* Natural embedded frozen entry path (replaces artificial dark slate runway) */
                        float pathLateral = abs(flRel.x + sin(flRel.y * 0.7) * 0.08);
                        float pathLenMask = smoothstep(-0.3, 0.6, flRel.y) * (1.0 - smoothstep(4.7, 5.2, flRel.y));
                        float embeddedPath = (1.0 - smoothstep(0.28, 0.98 + (nPatch - 0.5) * 0.35, pathLateral)) * pathLenMask;
                        float wallFrost = smoothstep(3.55, 4.92, flRad);
                        float icePatch = smoothstep(0.42, 0.74, nPatch);
                        float iceMask = clamp(max(icePatch * 0.58, embeddedPath * 0.66) * (1.0 - wallFrost * 0.80), 0.0, 0.76);
                        vec3 snowBase = mix(flSnow, vec3(0.90, 0.92, 0.94), 0.38 + wallFrost * 0.24);
                        vec3 iceBase = mix(flIce, vec3(0.92, 0.95, 0.97), flCrack * 0.30);
                        /* Soft contact AO under perimeter wall, desks, PC towers & recessed projector collar */
                        float aoWall = 1.0 - smoothstep(4.15, 5.02, flRad) * 0.26;
                        float aoDesk = 1.0 - smoothstep(2.15, 0.75, length((flRel - vec2(0.0, -2.50)) * vec2(0.52, 1.0))) * 0.20;
                        float aoLeftPC = 1.0 - smoothstep(0.76, 0.28, length(flRel - vec2(-3.08, -1.78))) * 0.26;
                        float aoRightPC = 1.0 - smoothstep(0.76, 0.28, length(flRel - vec2(3.08, -1.78))) * 0.26;
                        float aoProj = 1.0 - smoothstep(0.68, 0.36, length(flRel - vec2(0.0, 0.28))) * 0.18;
                        float flAO = min(min(aoWall, aoDesk), min(min(aoLeftPC, aoRightPC), aoProj));
                        diffuseColor.rgb *= mix(snowBase, iceBase, iceMask) * flAO * (0.96 + (nMicro - 0.5) * 0.06);
                        float flIceMask = iceMask;
                    #else
                        float flIceMask = 0.0;
                    #endif`
                )
                .replace(
                    "#include <roughnessmap_fragment>",
                    `#include <roughnessmap_fragment>
                    float flGrain = flHash(floor(vFloorWPos.xz * 28.0));
                    roughnessFactor = clamp(mix(0.89, 0.26, flIceMask) + (flGrain - 0.5) * 0.08, 0.18, 0.96);`
                );
        };

        /* Solid base skirt prevents any side gap between floor surface and dome foundation */
        const floorSkirt = new THREE.Mesh(
            new THREE.CylinderGeometry(5.24, 5.38, 0.14, 48, 1),
            new THREE.MeshStandardMaterial({ color: 0xc8d5db, roughness: 0.92, metalness: 0.02 })
        );
        floorSkirt.position.set(0, 0.468, 0);
        floorBaseGroup.add(floorSkirt);

        /* Subdivided walkable floor surface with subtle sculpted snow undulations near outer walls (level at furniture/center) */
        const floorGeo = new THREE.RingGeometry(0.001, 5.20, isMobile ? 48 : 72, isMobile ? 10 : 16);
        floorGeo.rotateX(-Math.PI / 2);
        const fPos = floorGeo.attributes.position;
        for (let vi = 0; vi < fPos.count; vi += 1) {
            const fx = fPos.getX(vi);
            const fz = fPos.getZ(vi);
            const fr = Math.hypot(fx, fz);
            /* Keep center, doorway corridor, desks & PC footprints completely flat at y=0.54 */
            const outerWeight = THREE.MathUtils.smoothstep(fr, 3.35, 5.05);
            const doorClear = (fz > 2.0 && Math.abs(fx) < 1.35) ? 0.12 : 1.0;
            const wave = (Math.sin(fx * 1.45 + fz * 0.9) * 0.018 + Math.cos(fx * 0.85 - fz * 1.6) * 0.014) * outerWeight * doorClear;
            const wallLip = THREE.MathUtils.smoothstep(fr, 4.35, 5.18) * 0.055 * doorClear;
            fPos.setY(vi, 0.54 + wave + wallLip);
        }
        floorGeo.computeVertexNormals();
        const interiorFloor = new THREE.Mesh(floorGeo, interiorFloorMat);
        interiorFloor.name = "WalkableSnowIceFloor";
        floorSnowGroup.add(interiorFloor);

        /* Natural perimeter snow-drift transition collar blending floor organically into curved lower walls */
        const collarMat = new THREE.MeshStandardMaterial({
            color: 0xe6edf0, map: snowTexture, normalMap: snowNormalTexture,
            roughnessMap: snowRoughnessTexture, roughness: 0.95, metalness: 0.01
        });
        const driftMoundGeo = new THREE.SphereGeometry(1, isMobile ? 8 : 10, isMobile ? 5 : 6);
        const collarCount = isMobile ? 14 : 22;
        const collarDrifts = new THREE.InstancedMesh(driftMoundGeo, collarMat, collarCount);
        let cIdx = 0;
        for (let ci = 0; ci < collarCount; ci += 1) {
            const ang = (ci / collarCount) * Math.PI * 2;
            /* Keep entrance doorway physically clear */
            const normAng = Math.atan2(Math.sin(ang), Math.cos(ang));
            if (Math.abs(normAng) < 0.38) continue;
            const r = 4.86 + ((ci * 17) % 7) * 0.025;
            dummy.position.set(Math.sin(ang) * r, 0.535, Math.cos(ang) * r);
            dummy.rotation.set(0, ang, 0);
            dummy.scale.set(0.68 + (ci % 3) * 0.16, 0.08 + (ci % 2) * 0.035, 0.42 + (ci % 3) * 0.09);
            dummy.updateMatrix();
            collarDrifts.setMatrixAt(cIdx++, dummy.matrix);
        }
        collarDrifts.count = cIdx;
        collarDrifts.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        floorTransitionsGroup.add(collarDrifts);

        /* Restrained translucent ice-crystal clusters strictly at outer wall frost edge */
        const flCrystalCount = isMobile ? 8 : 14;
        const flCrystalGeo = new THREE.OctahedronGeometry(0.11, 0);
        const flCrystalMat = new THREE.MeshPhysicalMaterial({
            color: 0xb6e3ef, roughness: 0.20, metalness: 0.04,
            clearcoat: 0.9, clearcoatRoughness: 0.10,
            transparent: true, opacity: 0.68, depthWrite: false
        });
        const flCrystals = new THREE.InstancedMesh(flCrystalGeo, flCrystalMat, flCrystalCount);
        let fcIdx = 0;
        for (let i = 0; i < flCrystalCount; i += 1) {
            const ang = ((i + 0.35) / flCrystalCount) * Math.PI * 2;
            const normAng = Math.atan2(Math.sin(ang), Math.cos(ang));
            if (Math.abs(normAng) < 0.42) continue;
            const r = 4.52 + (i % 3) * 0.14;
            const sy = 0.65 + (i % 4) * 0.25;
            dummy.position.set(Math.sin(ang) * r, 0.55 + sy * 0.04, Math.cos(ang) * r);
            dummy.rotation.set(0.15, i * 1.1, (i % 2 ? 1 : -1) * 0.22);
            dummy.scale.set(0.65, sy, 0.55);
            dummy.updateMatrix();
            flCrystals.setMatrixAt(fcIdx++, dummy.matrix);
        }
        flCrystals.count = fcIdx;
        flCrystals.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        floorCrystalGroup.add(flCrystals);

        /* Architectural timber-and-aluminum structural ribs tie walls, floor, and ceiling apex together */
        const ribAngles = [0.85, 1.65, 2.48, -0.85, -1.65, -2.48];
        ribAngles.forEach(ang => {
            const pts = [];
            for (let s = 0; s <= 10; s += 1) {
                const phi = 0.05 + (s / 10) * (Math.PI * 0.47);
                const rr = 4.90 * Math.cos(phi);
                const yy = 0.50 + 4.46 * Math.sin(phi);
                pts.push(new THREE.Vector3(Math.sin(ang) * rr, yy, Math.cos(ang) * rr));
            }
            const ribCurve = new THREE.CatmullRomCurve3(pts);
            const ribMesh = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 14, 0.09, 6, false), interiorWood);
            const spinePts = pts.map(p => new THREE.Vector3(p.x * 0.978, p.y - 0.015, p.z * 0.978));
            const ribSpine = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spinePts), 14, 0.028, 6, false), interiorAlum);
            interior.add(ribMesh, ribSpine);
        });
        const apexRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.065, 8, 28), interiorAlum);
        apexRing.rotation.x = Math.PI / 2;
        apexRing.position.set(0, 4.94, 0);
        interior.add(apexRing);
        const baseboardRing = new THREE.Mesh(new THREE.TorusGeometry(4.92, 0.075, 6, 40), interiorMetal);
        baseboardRing.rotation.x = Math.PI / 2;
        baseboardRing.position.set(0, 0.56, 0);
        interior.add(baseboardRing);

        /* Rebuilt architectural workstation desks (WorkstationRoot scene graph; obsolete consoleDesk overlap removed) */
        const workstationGroup = new THREE.Group();
        workstationGroup.name = "WorkstationRoot";
        const monitorsGroup = new THREE.Group();
        monitorsGroup.name = "MonitorsGroup";
        const pcHardwareGroup = new THREE.Group();
        pcHardwareGroup.name = "PCHardwareGroup";
        interior.add(workstationGroup, monitorsGroup, pcHardwareGroup);

        /* Calibrated furniture materials: matte dark composite top, coated structural steel, brushed aluminum */
        const deskTopCompositeMat = new THREE.MeshPhysicalMaterial({
            color: 0x1b2127, map: brushedTex, roughness: 0.62, metalness: 0.14,
            clearcoat: 0.18, clearcoatRoughness: 0.52
        });
        const deskUndersideMat = new THREE.MeshStandardMaterial({ color: 0x13171b, roughness: 0.72, metalness: 0.42 });
        const deskFrameMat = new THREE.MeshStandardMaterial({ color: 0x1e252c, roughness: 0.44, metalness: 0.78 });
        const deskBracketMat = interiorAlum;
        const deskAccentMat = new THREE.MeshBasicMaterial({
            color: 0x48d0f0, transparent: true, opacity: 0.34,
            blending: THREE.AdditiveBlending, depthWrite: false
        });
        const darkTrimMat = new THREE.MeshStandardMaterial({ color: 0x151b21, roughness: 0.44, metalness: 0.72 });
        const mattePadMat = new THREE.MeshStandardMaterial({ color: 0x11171d, roughness: 0.92, metalness: 0.04 });
        const keycapMat = new THREE.MeshStandardMaterial({ color: 0x222a32, roughness: 0.62, metalness: 0.16 });

        /* Shared rounded-edge tabletop ExtrudeGeometry & reusable structural primitives */
        const makeDeskSlabGeo = (w, d, r, thick) => {
            const hw = w * 0.5, hd = d * 0.5;
            const sh = new THREE.Shape();
            sh.moveTo(-hw + r, -hd);
            sh.lineTo(hw - r, -hd);
            sh.quadraticCurveTo(hw, -hd, hw, -hd + r);
            sh.lineTo(hw, hd - r);
            sh.quadraticCurveTo(hw, hd, hw - r, hd);
            sh.lineTo(-hw + r, hd);
            sh.quadraticCurveTo(-hw, hd, -hw, hd - r);
            sh.lineTo(-hw, -hd + r);
            sh.quadraticCurveTo(-hw, -hd, -hw + r, -hd);
            const g = new THREE.ExtrudeGeometry(sh, {
                depth: thick, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: isMobile ? 1 : 2
            });
            g.center();
            g.rotateX(Math.PI / 2);
            return g;
        };

        const sharedDeskTopGeo = makeDeskSlabGeo(1.62, 0.88, 0.036, 0.032);
        const sharedSubPlateGeo = new THREE.BoxGeometry(1.52, 0.016, 0.78);
        const sharedBeamLongGeo = new THREE.BoxGeometry(1.42, 0.048, 0.044);
        const sharedBeamSideGeo = new THREE.BoxGeometry(0.044, 0.048, 0.68);
        const sharedLegColGeo = new THREE.BoxGeometry(0.068, 0.455, 0.092);
        const sharedFootRunnerGeo = new THREE.BoxGeometry(0.088, 0.034, 0.74);
        const sharedLevelFootGeo = new THREE.CylinderGeometry(0.034, 0.040, 0.018, 12);
        const sharedMountPlateGeo = new THREE.BoxGeometry(0.16, 0.014, 0.18);
        const sharedBracketGeo = new THREE.BoxGeometry(0.095, 0.095, 0.012);
        const sharedBoltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.012, 6);

        const workstationPositions = [-2.28, 2.28];
        workstationPositions.forEach((x, index) => {
            const deskYaw = index === 0 ? 0.12 : -0.12;
            const deskRoot = new THREE.Group();
            deskRoot.name = index === 0 ? "LeftDesk" : "RightDesk";
            deskRoot.position.set(x, 0, -2.40);
            deskRoot.rotation.y = deskYaw;
            workstationGroup.add(deskRoot);

            /* Tabletop (top surface flush at y=1.14 so existing monitor bases sit exact with zero clipping) */
            const tabletop = new THREE.Group();
            tabletop.name = "Tabletop";
            const topSlab = new THREE.Mesh(sharedDeskTopGeo, deskTopCompositeMat);
            topSlab.position.set(0, 1.116, 0);
            const subPlate = new THREE.Mesh(sharedSubPlateGeo, deskUndersideMat);
            subPlate.position.set(0, 1.084, 0);
            const frontEdgeTrim = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.014, 0.010), deskBracketMat);
            frontEdgeTrim.position.set(0, 1.114, 0.448);
            const accentHairline = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.006, 0.006), deskAccentMat);
            accentHairline.position.set(0, 1.082, 0.415);
            tabletop.add(topSlab, subPlate, frontEdgeTrim, accentHairline);
            deskRoot.add(tabletop);

            /* StructuralFrame (longitudinal beams & side rails beneath sub-plate) */
            const structuralFrame = new THREE.Group();
            structuralFrame.name = "StructuralFrame";
            const beamFront = new THREE.Mesh(sharedBeamLongGeo, deskFrameMat);
            beamFront.position.set(0, 1.052, 0.30);
            const beamRear = new THREE.Mesh(sharedBeamLongGeo, deskFrameMat);
            beamRear.position.set(0, 1.052, -0.30);
            const railLeft = new THREE.Mesh(sharedBeamSideGeo, deskFrameMat);
            railLeft.position.set(-0.68, 1.052, 0);
            const railRight = new THREE.Mesh(sharedBeamSideGeo, deskFrameMat);
            railRight.position.set(0.68, 1.052, 0);
            structuralFrame.add(beamFront, beamRear, railLeft, railRight);
            deskRoot.add(structuralFrame);

            /* Legs (heavy T-leg columns, top mounting plates, bottom runners, leveling feet flush at y=0.54) */
            const legsGroup = new THREE.Group();
            legsGroup.name = "Legs";
            [-0.68, 0.68].forEach((lx) => {
                const col = new THREE.Mesh(sharedLegColGeo, deskFrameMat);
                col.position.set(lx, 0.818, -0.02);
                const topPlate = new THREE.Mesh(sharedMountPlateGeo, deskBracketMat);
                topPlate.position.set(lx, 1.069, -0.02);
                const runner = new THREE.Mesh(sharedFootRunnerGeo, deskFrameMat);
                runner.position.set(lx, 0.575, 0);
                legsGroup.add(col, topPlate, runner);
                [-0.31, 0.31].forEach((lz) => {
                    const foot = new THREE.Mesh(sharedLevelFootGeo, deskBracketMat);
                    foot.position.set(lx, 0.549, lz);
                    legsGroup.add(foot);
                });
            });
            deskRoot.add(legsGroup);

            /* CrossSupports (lower rear rigid crossbar + corner gusset brackets) */
            const crossSupports = new THREE.Group();
            crossSupports.name = "CrossSupports";
            const lowerBar = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.044, 0.044), deskFrameMat);
            lowerBar.position.set(0, 0.70, -0.26);
            crossSupports.add(lowerBar);
            [[-0.62, -0.26], [0.62, -0.26]].forEach(([bx, bz]) => {
                const gusset = new THREE.Mesh(sharedBracketGeo, deskBracketMat);
                gusset.position.set(bx, 1.005, bz);
                gusset.rotation.z = Math.PI / 4;
                crossSupports.add(gusset);
            });
            deskRoot.add(crossSupports);

            /* CableManagement (under-desk tray, vertical cable spine, desktop grommet) */
            const cableMgmt = new THREE.Group();
            cableMgmt.name = "CableManagement";
            const trayBase = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.014, 0.16), deskUndersideMat);
            trayBase.position.set(0, 0.948, -0.26);
            const trayLipRear = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.056, 0.012), deskFrameMat);
            trayLipRear.position.set(0, 0.976, -0.34);
            const trayLipFront = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.036, 0.012), deskFrameMat);
            trayLipFront.position.set(0, 0.966, -0.18);
            const cableSpine = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.38, 0.036), deskUndersideMat);
            cableSpine.position.set(index === 0 ? -0.68 : 0.68, 0.78, -0.10);
            const grommetRing = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.008, 16), deskBracketMat);
            grommetRing.position.set(0, 1.140, -0.32);
            const grommetCore = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.010, 16), deskUndersideMat);
            grommetCore.position.set(0, 1.140, -0.32);
            cableMgmt.add(trayBase, trayLipRear, trayLipFront, cableSpine, grommetRing, grommetCore);
            deskRoot.add(cableMgmt);

            /* MountingDetails (instanced hex fasteners along structural beam junctions) */
            const mountingDetails = new THREE.Group();
            mountingDetails.name = "MountingDetails";
            const boltCount = 8;
            const bolts = new THREE.InstancedMesh(sharedBoltGeo, deskBracketMat, boltCount);
            [
                [-0.64, 1.052, 0.324], [0.64, 1.052, 0.324], [-0.64, 1.052, -0.324], [0.64, 1.052, -0.324],
                [-0.28, 1.052, 0.324], [0.28, 1.052, 0.324], [-0.28, 1.052, -0.324], [0.28, 1.052, -0.324]
            ].forEach(([bx, by, bz], bi) => {
                dummy.position.set(bx, by, bz);
                dummy.rotation.set(Math.PI / 2, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                bolts.setMatrixAt(bi, dummy.matrix);
            });
            bolts.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            mountingDetails.add(bolts);
            deskRoot.add(mountingDetails);
        });

        /* Sleek non-overlapping center structural bridge console connecting LeftDesk & RightDesk cleanly */
        const centerBridge = new THREE.Group();
        centerBridge.name = "CenterBridgeDesk";
        const bridgeSlab = new THREE.Mesh(makeDeskSlabGeo(2.86, 0.80, 0.030, 0.032), deskTopCompositeMat);
        bridgeSlab.position.set(0, 1.116, -2.52);
        const bridgeSub = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.016, 0.70), deskUndersideMat);
        bridgeSub.position.set(0, 1.084, -2.52);
        const bridgeBeamFront = new THREE.Mesh(new THREE.BoxGeometry(2.70, 0.044, 0.042), deskFrameMat);
        bridgeBeamFront.position.set(0, 1.054, -2.22);
        const bridgeBeamRear = new THREE.Mesh(new THREE.BoxGeometry(2.70, 0.044, 0.042), deskFrameMat);
        bridgeBeamRear.position.set(0, 1.054, -2.82);
        const bridgeEdge = new THREE.Mesh(new THREE.BoxGeometry(2.76, 0.012, 0.010), deskBracketMat);
        bridgeEdge.position.set(0, 1.114, -2.114);
        const bridgeAccent = new THREE.Mesh(new THREE.BoxGeometry(2.40, 0.006, 0.006), deskAccentMat);
        bridgeAccent.position.set(0, 1.082, -2.14);
        centerBridge.add(bridgeSlab, bridgeSub, bridgeBeamFront, bridgeBeamRear, bridgeEdge, bridgeAccent);
        [-1.12, 1.12].forEach((bx) => {
            const leg = new THREE.Mesh(sharedLegColGeo, deskFrameMat);
            leg.position.set(bx, 0.818, -2.54);
            const runner = new THREE.Mesh(new THREE.BoxGeometry(0.084, 0.034, 0.68), deskFrameMat);
            runner.position.set(bx, 0.575, -2.52);
            centerBridge.add(leg, runner);
            [-2.22, -2.82].forEach((bz) => {
                const foot = new THREE.Mesh(sharedLevelFootGeo, deskBracketMat);
                foot.position.set(bx, 0.549, bz);
                centerBridge.add(foot);
            });
        });
        const bridgeCross = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.040, 0.040), deskFrameMat);
        bridgeCross.position.set(0, 0.70, -2.76);
        centerBridge.add(bridgeCross);
        workstationGroup.add(centerBridge);

        /* Live-animated complementary KNOWME AI dashboards (throttled CanvasTexture updates, zero texture recreation) */
        const monitorDashboards = [];
        const monitorRigs = [];
        const monitorHitMeshes = [];
        const monitorRaycaster = new THREE.Raycaster();
        let monAnimAccum = 0;

        const drawMonitorDashboard = (dash, t) => {
            const { ctx, canvas, variant } = dash;
            const s = canvas.width / 1024;
            ctx.save();
            ctx.scale(s, s);

            ctx.fillStyle = "#06111a"; ctx.fillRect(0, 0, 1024, 576);
            ctx.fillStyle = "#0c2030"; ctx.fillRect(0, 0, 1024, 54);
            ctx.fillStyle = "#18374d"; ctx.fillRect(0, 53, 1024, 2);
            ctx.fillStyle = "#e63950"; ctx.beginPath(); ctx.arc(28, 27, 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#48d9ff"; ctx.beginPath(); ctx.arc(50, 27, 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#5ef2b8"; ctx.beginPath(); ctx.arc(72, 27, 6.5, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "#e6f4fb"; ctx.font = "700 20px 'Space Grotesk', 'Segoe UI', sans-serif";
            ctx.fillText(
                variant === 0 ? "KNOWME AI  //  NEURAL TOPOLOGY" : "KNOWME AI  //  INFERENCE ANALYTICS",
                98, 34
            );
            const cpuPct = Math.round(62 + Math.sin(t * 0.9) * 8);
            const gpuPct = Math.round(82 + Math.cos(t * 0.7) * 6);
            const memPct = Math.round(70 + Math.sin(t * 0.5 + 1.2) * 4);
            const netPct = Math.round(54 + Math.cos(t * 1.1 + 0.5) * 10);
            const tempC = (40.5 + Math.sin(t * 0.4) * 1.1).toFixed(1);
            const latMs = (4.1 + Math.sin(t * 0.85) * 0.35).toFixed(1);

            ctx.fillStyle = "#83bdd0"; ctx.font = "600 14px monospace";
            ctx.fillText(
                variant === 0
                    ? `NODE-01: ONLINE   ${tempC}?C   SYNC 99.8%`
                    : `CLUSTER: ACTIVE   LAT ${latMs}ms   BATCH 64`,
                638, 33
            );

            const drawCard = (cx, cy, cw, ch, title) => {
                ctx.fillStyle = "rgba(10, 29, 44, 0.90)"; ctx.fillRect(cx, cy, cw, ch);
                ctx.strokeStyle = "rgba(76, 198, 232, 0.28)"; ctx.lineWidth = 1.5; ctx.strokeRect(cx, cy, cw, ch);
                ctx.fillStyle = "#91c6d9"; ctx.font = "700 14px 'Space Grotesk', monospace";
                ctx.fillText(title, cx + 18, cy + 28);
                ctx.fillStyle = "rgba(76, 198, 232, 0.14)"; ctx.fillRect(cx + 18, cy + 39, cw - 36, 1.5);
            };

            if (variant === 0) {
                drawCard(28, 76, 330, 260, "SYSTEM TELEMETRY");
                [["CPU", cpuPct, "#48d9ff"], ["GPU", gpuPct, "#5ef2b8"], ["MEM", memPct, "#7cb5ff"], ["NET", netPct, "#e63950"]].forEach(([lbl, pct, col], idx) => {
                    const y = 140 + idx * 48;
                    ctx.fillStyle = "#cce6f0"; ctx.font = "600 15px monospace"; ctx.fillText(lbl, 48, y + 12);
                    ctx.fillStyle = "rgba(32, 68, 92, 0.55)"; ctx.fillRect(98, y, 186, 15);
                    ctx.fillStyle = col; ctx.fillRect(98, y, Math.round(186 * (pct / 100)), 15);
                    ctx.fillStyle = "#9ed0e0"; ctx.fillText(`${pct}%`, 296, y + 12);
                });

                drawCard(378, 76, 312, 260, "SPHERE TOPOLOGY (L1/L2)");
                const cx = 534, cy = 222;
                ctx.strokeStyle = "rgba(72, 217, 255, 0.28)"; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.arc(cx, cy, 80, 0, Math.PI * 2); ctx.stroke();
                ctx.beginPath(); ctx.arc(cx, cy, 50, 0, Math.PI * 2); ctx.stroke();
                const rot = t * 0.28;
                const pts = [];
                for (let k = 0; k < 7; k += 1) {
                    const a = rot + (k / 7) * Math.PI * 2;
                    pts.push([cx + Math.cos(a) * 76, cy + Math.sin(a) * 76]);
                }
                pts.push([cx, cy]);
                ctx.strokeStyle = "rgba(94, 228, 255, 0.52)";
                for (let k = 0; k < 7; k += 1) {
                    ctx.beginPath(); ctx.moveTo(pts[k][0], pts[k][1]); ctx.lineTo(cx, cy); ctx.stroke();
                    ctx.beginPath(); ctx.moveTo(pts[k][0], pts[k][1]); ctx.lineTo(pts[(k + 1) % 7][0], pts[(k + 1) % 7][1]); ctx.stroke();
                }
                const activeIdx = Math.floor(t * 2.2) % 7;
                pts.forEach(([px, py], idx) => {
                    const isHot = idx === 7 || idx === activeIdx;
                    ctx.fillStyle = idx === 7 ? "#e63950" : (isHot ? "#ffffff" : "#96f2ff");
                    ctx.beginPath(); ctx.arc(px, py, isHot ? 7 : 4.5, 0, Math.PI * 2); ctx.fill();
                });

                drawCard(710, 76, 286, 260, "CORE STATUS");
                const pktRate = (2.3 + Math.sin(t * 1.3) * 0.3).toFixed(1);
                const pwrW = Math.round(208 + Math.sin(t * 0.9) * 18);
                [["OUTER NODES", "116 ACTIVE"], ["INNER NODES", "36 ACTIVE"], ["PACKET RATE", `${pktRate}k / s`], ["TEMP / PWR", `${tempC}?C / ${pwrW}W`]].forEach(([k, v], idx) => {
                    const ry = 148 + idx * 44;
                    ctx.fillStyle = "#7fb4c7"; ctx.font = "600 13px monospace"; ctx.fillText(k, 730, ry);
                    ctx.fillStyle = "#e6f5fc"; ctx.font = "700 16px monospace"; ctx.fillText(v, 834, ry);
                });

                drawCard(28, 356, 968, 192, "REAL-TIME THROUGHPUT (GB/s)");
                ctx.strokeStyle = "rgba(72, 217, 255, 0.12)";
                for (let gy = 418; gy <= 520; gy += 34) { ctx.beginPath(); ctx.moveTo(48, gy); ctx.lineTo(976, gy); ctx.stroke(); }
                ctx.strokeStyle = "#48d9ff"; ctx.lineWidth = 3; ctx.beginPath();
                for (let gx = 0; gx <= 42; gx += 1) {
                    const px = 48 + gx * 22.1;
                    const py = 516 - Math.abs(Math.sin(gx * 0.42 + t * 1.4)) * 84 - ((gx + Math.floor(t * 2)) % 3) * 10;
                    if (gx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
                ctx.stroke();
            } else {
                drawCard(28, 76, 968, 118, "ACTIVE DATA-FLOW PIPELINE");
                const stages = [["INGEST", "98.4k/s", "#48d9ff"], ["EMBED", "12.8k vec", "#5ef2b8"], ["ATTENTION", `${latMs}ms`, "#7cb5ff"], ["OUTPUT", "SYNC OK", "#e63950"]];
                const hotStage = Math.floor(t * 1.2) % 4;
                stages.forEach(([lbl, val, col], si) => {
                    const sx = 54 + si * 238;
                    ctx.fillStyle = si === hotStage ? "rgba(32, 72, 98, 0.96)" : "rgba(18, 42, 62, 0.90)";
                    ctx.fillRect(sx, 128, 196, 50);
                    ctx.strokeStyle = col; ctx.lineWidth = si === hotStage ? 3 : 1.5; ctx.strokeRect(sx, 128, 196, 50);
                    ctx.fillStyle = "#dceff7"; ctx.font = "700 14px monospace"; ctx.fillText(lbl, sx + 14, 150);
                    ctx.fillStyle = col; ctx.font = "600 13px monospace"; ctx.fillText(val, sx + 14, 169);
                    if (si < stages.length - 1) {
                        ctx.strokeStyle = "#5dcce8"; ctx.lineWidth = 2;
                        ctx.beginPath(); ctx.moveTo(sx + 196, 153); ctx.lineTo(sx + 238, 153); ctx.stroke();
                    }
                });

                drawCard(28, 214, 474, 334, "INFERENCE LATENCY HISTOGRAM (ms)");
                const baseBars = [48, 92, 168, 210, 178, 124, 86, 54, 38];
                baseBars.forEach((baseH, bi) => {
                    const bh = Math.max(20, Math.round(baseH + Math.sin(t * 1.7 + bi * 0.9) * 14));
                    const bx = 56 + bi * 46;
                    ctx.fillStyle = bi === 3 ? "#e63950" : (bi < 5 ? "#48d9ff" : "#5ef2b8");
                    ctx.fillRect(bx, 514 - bh, 32, bh);
                });

                drawCard(522, 214, 474, 334, "MODEL ACCURACY & LOSS CONVERGENCE");
                ctx.strokeStyle = "rgba(72, 217, 255, 0.12)";
                for (let gy = 290; gy <= 500; gy += 42) { ctx.beginPath(); ctx.moveTo(542, gy); ctx.lineTo(976, gy); ctx.stroke(); }
                ctx.strokeStyle = "#5ef2b8"; ctx.lineWidth = 3; ctx.beginPath();
                for (let k = 0; k <= 24; k += 1) {
                    const px = 542 + k * 18.0;
                    const py = 502 - (1 - Math.exp(-k * 0.16)) * 188 + Math.sin(t * 1.2 + k * 0.5) * 3;
                    if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
                ctx.stroke();
                ctx.strokeStyle = "#e63950"; ctx.lineWidth = 2.5; ctx.beginPath();
                for (let k = 0; k <= 24; k += 1) {
                    const px = 542 + k * 18.0;
                    const py = 310 + (1 - Math.exp(-k * 0.19)) * 180 + Math.cos(t * 1.1 + k * 0.4) * 3;
                    if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                }
                ctx.stroke();
            }

            /* Subtle restrained vertical scan band */
            const scanY = 58 + ((t * 58) % 500);
            ctx.fillStyle = "rgba(110, 224, 255, 0.035)";
            ctx.fillRect(0, scanY, 1024, 10);

            ctx.restore();
            dash.tex.needsUpdate = true;
        };

        /* Shared calibrated monitor materials (matte graphite chassis, brushed metal, controlled glass) */
        const monHousingMat = new THREE.MeshStandardMaterial({ color: 0x161b20, roughness: 0.58, metalness: 0.36 });
        const monRearMat = new THREE.MeshStandardMaterial({ color: 0x1c2228, roughness: 0.64, metalness: 0.28 });
        const monBezelMat = new THREE.MeshStandardMaterial({ color: 0x101418, roughness: 0.44, metalness: 0.52 });
        const monFrameTrimMat = interiorAlum;
        const monGlassMat = new THREE.MeshPhysicalMaterial({
            color: 0xdff2f8, roughness: 0.06, metalness: 0.08,
            transparent: true, opacity: 0.07, clearcoat: 1.0, clearcoatRoughness: 0.04,
            depthWrite: false
        });
        const monLedMat = new THREE.MeshBasicMaterial({ color: 0x48d9ff });
        const monScreenMats = [0, 1].map((idx) => {
            const c = document.createElement("canvas");
            c.width = isMobile ? 512 : 1024;
            c.height = isMobile ? 288 : 576;
            const ctx = c.getContext("2d");
            const tex = new THREE.CanvasTexture(c);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
            resourceTexture.push(tex);
            const dash = { canvas: c, ctx, tex, variant: idx };
            drawMonitorDashboard(dash, 0);
            monitorDashboards.push(dash);
            return new THREE.MeshPhysicalMaterial({
                map: tex, emissiveMap: tex, emissive: 0x7fd8f0, emissiveIntensity: 0.36,
                roughness: 0.18, metalness: 0.06, clearcoat: 0.78, clearcoatRoughness: 0.10
            });
        });

        /* Reusable chamfered rounded-rect ExtrudeGeometry helper for chassis & stand base */
        const makeRoundedSlabGeo = (w, h, r, depth) => {
            const hw = w * 0.5, hh = h * 0.5;
            const sh = new THREE.Shape();
            sh.moveTo(-hw + r, -hh);
            sh.lineTo(hw - r, -hh);
            sh.quadraticCurveTo(hw, -hh, hw, -hh + r);
            sh.lineTo(hw, hh - r);
            sh.quadraticCurveTo(hw, hh, hw - r, hh);
            sh.lineTo(-hw + r, hh);
            sh.quadraticCurveTo(-hw, hh, -hw, hh - r);
            sh.lineTo(-hw, -hh + r);
            sh.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
            const g = new THREE.ExtrudeGeometry(sh, {
                depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: isMobile ? 1 : 2
            });
            g.center();
            return g;
        };

        const monW = 1.48;
        const monH = 0.85;
        const monY = 1.72;
        const pivotY = monY - 0.01;
        const pivotZ = -0.118;
        const sharedChassisGeo = makeRoundedSlabGeo(monW, monH, 0.028, 0.026);
        const sharedRearShellGeo = makeRoundedSlabGeo(1.12, 0.56, 0.045, 0.044);
        const sharedBaseGeo = makeRoundedSlabGeo(0.46, 0.27, 0.032, 0.014);
        sharedBaseGeo.rotateX(Math.PI / 2);
        const sharedVentSlotGeo = new THREE.BoxGeometry(0.065, 0.010, 0.008);
        const sharedBtnGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.012, 10);
        const sharedScrewGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.008, 8);
        sharedScrewGeo.rotateX(Math.PI / 2);

        /* Articulated MonitorRoot -> StandBase / StandNeck / MountJoint / DisplayPivot scene graph */
        workstationPositions.forEach((x, index) => {
            const facing = index === 0 ? 0.18 : -0.18;
            const deskTopY = 1.14;

            const monitorRoot = new THREE.Group();
            monitorRoot.name = index === 0 ? "LeftMonitorRoot" : "RightMonitorRoot";
            monitorRoot.position.set(x, 0, -2.68);
            monitorRoot.rotation.y = facing;
            monitorsGroup.add(monitorRoot);

            /* StandBase (anchored flush on deskTopY=1.14) */
            const standBase = new THREE.Group();
            standBase.name = "StandBase";
            const baseMetal = new THREE.Mesh(sharedBaseGeo, monFrameTrimMat);
            baseMetal.position.set(0, deskTopY + 0.015, -0.025);
            const basePad = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.005, 0.24), monBezelMat);
            basePad.position.set(0, deskTopY + 0.0025, -0.025);
            standBase.add(baseMetal, basePad);
            monitorRoot.add(standBase);

            /* StandNeck (anchored firmly between StandBase and MountJoint) */
            const standNeck = new THREE.Group();
            standNeck.name = "StandNeck";
            const neckColLeft = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.56, 0.044), monFrameTrimMat);
            neckColLeft.position.set(-0.028, deskTopY + 0.285, -0.122);
            neckColLeft.rotation.x = 0.06;
            const neckColRight = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.56, 0.044), monFrameTrimMat);
            neckColRight.position.set(0.028, deskTopY + 0.285, -0.122);
            neckColRight.rotation.x = 0.06;
            const neckBridgeTop = new THREE.Mesh(new THREE.BoxGeometry(0.080, 0.08, 0.046), monFrameTrimMat);
            neckBridgeTop.position.set(0, monY - 0.04, -0.114);
            const neckBridgeBot = new THREE.Mesh(new THREE.BoxGeometry(0.080, 0.09, 0.048), monFrameTrimMat);
            neckBridgeBot.position.set(0, deskTopY + 0.065, -0.104);
            const standCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.062, 0.034, 18), monHousingMat);
            standCollar.position.set(0, deskTopY + 0.032, -0.098);
            standNeck.add(neckColLeft, neckColRight, neckBridgeTop, neckBridgeBot, standCollar);
            monitorRoot.add(standNeck);

            /* MountJoint (physical tilt hinge barrel & swivel pin) */
            const mountJoint = new THREE.Group();
            mountJoint.name = "MountJoint";
            mountJoint.position.set(0, pivotY, pivotZ);
            const hingeCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.14, 14), monBezelMat);
            hingeCyl.rotation.z = Math.PI / 2;
            const swivelPin = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.055, 12), monFrameTrimMat);
            swivelPin.position.set(0, 0, 0.018);
            swivelPin.rotation.x = Math.PI / 2;
            mountJoint.add(hingeCyl, swivelPin);
            monitorRoot.add(mountJoint);

            /* DisplayPivot (rotates cleanly within mechanical limits around MountJoint) */
            const displayPivot = new THREE.Group();
            displayPivot.name = "DisplayPivot";
            mountJoint.add(displayPivot);

            /* All display children positioned relative to (0, pivotY, pivotZ) */
            const offY = -pivotY;
            const offZ = -pivotZ;

            const displayHousing = new THREE.Group();
            displayHousing.name = "DisplayHousing";
            const chassisMesh = new THREE.Mesh(sharedChassisGeo, monHousingMat);
            chassisMesh.position.set(0, monY + offY, -0.024 + offZ);
            const metalTrimRim = new THREE.Mesh(new THREE.BoxGeometry(monW + 0.012, 0.006, 0.034), monFrameTrimMat);
            metalTrimRim.position.set(0, monY + monH * 0.5 + 0.004 + offY, -0.022 + offZ);
            displayHousing.add(chassisMesh, metalTrimRim);
            displayPivot.add(displayHousing);

            const bezel = new THREE.Group();
            bezel.name = "Bezel";
            const bTop = new THREE.Mesh(new THREE.BoxGeometry(monW, 0.022, 0.018), monBezelMat);
            bTop.position.set(0, monY + monH * 0.5 - 0.011 + offY, 0.002 + offZ);
            const bBot = new THREE.Mesh(new THREE.BoxGeometry(monW, 0.042, 0.022), monBezelMat);
            bBot.position.set(0, monY - monH * 0.5 + 0.021 + offY, 0.003 + offZ);
            const bLeft = new THREE.Mesh(new THREE.BoxGeometry(0.022, monH - 0.064, 0.018), monBezelMat);
            bLeft.position.set(-monW * 0.5 + 0.011, monY + 0.010 + offY, 0.002 + offZ);
            const bRight = new THREE.Mesh(new THREE.BoxGeometry(0.022, monH - 0.064, 0.018), monBezelMat);
            bRight.position.set(monW * 0.5 - 0.011, monY + 0.010 + offY, 0.002 + offZ);
            bezel.add(bTop, bBot, bLeft, bRight);
            displayPivot.add(bezel);

            const screenSurface = new THREE.Group();
            screenSurface.name = "ScreenSurface";
            const screenW = monW - 0.048;
            const screenH = monH - 0.068;
            const screenPanel = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), monScreenMats[index]);
            screenPanel.position.set(0, monY + 0.010 + offY, -0.001 + offZ);
            screenPanel.userData.monitorIndex = index;
            const screenGlass = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), monGlassMat);
            screenGlass.position.set(0, monY + 0.010 + offY, 0.005 + offZ);
            screenGlass.renderOrder = 3;
            screenSurface.add(screenPanel, screenGlass);
            displayPivot.add(screenSurface);
            monitorHitMeshes.push(screenPanel);

            const controlButtons = new THREE.Group();
            controlButtons.name = "ControlButtons";
            const powerLed = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.005, 0.005), monLedMat);
            powerLed.position.set(monW * 0.5 - 0.075, monY - monH * 0.5 + 0.018 + offY, 0.015 + offZ);
            controlButtons.add(powerLed);
            [0.52, 0.56, 0.60, 0.65].forEach((bx, bi) => {
                const btn = new THREE.Mesh(sharedBtnGeo, bi === 3 ? monFrameTrimMat : monHousingMat);
                btn.position.set(bx, monY - monH * 0.5 - 0.003 + offY, -0.006 + offZ);
                controlButtons.add(btn);
            });
            displayPivot.add(controlButtons);

            const rearPanel = new THREE.Group();
            rearPanel.name = "RearPanel";
            const rearShell = new THREE.Mesh(sharedRearShellGeo, monRearMat);
            rearShell.position.set(0, monY + offY, -0.058 + offZ);
            const vesaPlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.024), monFrameTrimMat);
            vesaPlate.position.set(0, monY - 0.01 + offY, -0.092 + offZ);
            const vesaScrews = new THREE.InstancedMesh(sharedScrewGeo, monHousingMat, 4);
            [[-0.068, -0.068], [0.068, -0.068], [-0.068, 0.068], [0.068, 0.068]].forEach(([sx, sy], si) => {
                dummy.position.set(sx, monY - 0.01 + sy + offY, -0.106 + offZ);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                vesaScrews.setMatrixAt(si, dummy.matrix);
            });
            vesaScrews.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            const ioRecess = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.068, 0.016), monBezelMat);
            ioRecess.position.set(0.24, monY - 0.16 + offY, -0.082 + offZ);
            const ioPorts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.032, 0.018, 0.010), monFrameTrimMat, 4);
            [-0.10, -0.035, 0.03, 0.095].forEach((px, pi) => {
                dummy.position.set(0.24 + px, monY - 0.16 + offY, -0.090 + offZ);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                ioPorts.setMatrixAt(pi, dummy.matrix);
            });
            ioPorts.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            rearPanel.add(rearShell, vesaPlate, vesaScrews, ioRecess, ioPorts);
            displayPivot.add(rearPanel);

            const ventilationDetails = new THREE.Group();
            ventilationDetails.name = "VentilationDetails";
            const slotCount = isMobile ? 6 : 10;
            const ventMesh = new THREE.InstancedMesh(sharedVentSlotGeo, monBezelMat, slotCount);
            for (let vi = 0; vi < slotCount; vi += 1) {
                dummy.position.set(-0.42 + (vi / (slotCount - 1)) * 0.84, monY + 0.21 + offY, -0.086 + offZ);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                ventMesh.setMatrixAt(vi, dummy.matrix);
            }
            ventMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            ventilationDetails.add(ventMesh);
            displayPivot.add(ventilationDetails);

            /* Static routed display/power cable passing through the neck cutout */
            const cable = new THREE.Mesh(
                new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
                    new THREE.Vector3(0.14, monY - 0.16, -0.092),
                    new THREE.Vector3(0.02, monY - 0.28, -0.145),
                    new THREE.Vector3(0, deskTopY + 0.18, -0.125),
                    new THREE.Vector3(0, deskTopY - 0.02, -0.16)
                ]), 12, 0.009, 6, false),
                monBezelMat
            );
            monitorRoot.add(cable);

            /* Desk mat, mechanical keyboard with instanced keycaps & contoured ergonomic mouse */
            const deskMat = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.008, 0.44), mattePadMat);
            deskMat.position.set(0, deskTopY + 0.004, 0.42);
            const kbFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.020, 0.165), darkTrimMat);
            kbFrame.position.set(-0.08, deskTopY + 0.016, 0.44);
            kbFrame.rotation.x = 0.06;
            const keyCols = isMobile ? 10 : 14;
            const keyRows = isMobile ? 3 : 4;
            const keyGeo = new THREE.BoxGeometry(0.026, 0.010, 0.024);
            const keyMesh = new THREE.InstancedMesh(keyGeo, keycapMat, keyCols * keyRows);
            let ki = 0;
            for (let r = 0; r < keyRows; r += 1) {
                for (let c = 0; c < keyCols; c += 1) {
                    dummy.position.set(
                        -0.08 - 0.19 + (c / Math.max(1, keyCols - 1)) * 0.38,
                        deskTopY + 0.029 + (keyRows - 1 - r) * 0.002,
                        0.44 - 0.052 + (r / Math.max(1, keyRows - 1)) * 0.104
                    );
                    dummy.rotation.set(0.06, 0, 0);
                    dummy.scale.set(1, 1, 1);
                    dummy.updateMatrix();
                    keyMesh.setMatrixAt(ki++, dummy.matrix);
                }
            }
            keyMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            const mouseBody = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 8), darkTrimMat);
            mouseBody.scale.set(0.88, 0.54, 1.48);
            mouseBody.position.set(0.28, deskTopY + 0.018, 0.45);
            const mouseWheel = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.012, 8), interiorAlum);
            mouseWheel.rotation.z = Math.PI / 2;
            mouseWheel.position.set(0.28, deskTopY + 0.032, 0.425);
            monitorRoot.add(deskMat, kbFrame, keyMesh, mouseBody, mouseWheel);

            monitorRigs.push({
                index,
                pivot: displayPivot,
                baseYaw: 0,
                basePitch: 0,
                curYaw: 0,
                curPitch: 0
            });
        });

        /* Premium architectural KNOWME STUDIO typographic wordmark (2048x512 crisp canvas with depth layer). */
        const signScale = isMobile
            ? (window.innerWidth < 480 ? 0.42 : 0.50)
            : 0.62;
        const signCenterY = 3.22;
        const signCenterZ = -1.65;
        const signW = 5.60 * signScale;
        const signH = 1.40 * signScale;

        const signFrameMat = new THREE.MeshStandardMaterial({
            color: 0x0c1b28, roughness: 0.28, metalness: 0.72,
            transparent: true, opacity: 0.46, depthWrite: false,
            emissive: 0x041a29, emissiveIntensity: 0.14
        });
        const studioSignFrame = new THREE.Mesh(new THREE.BoxGeometry(signW + 0.18, signH + 0.16, 0.06), signFrameMat);
        studioSignFrame.position.set(0, signCenterY, signCenterZ);
        interior.add(studioSignFrame);

        const signTrimMat = new THREE.MeshStandardMaterial({
            color: 0xb7c6d4, roughness: 0.26, metalness: 0.88,
            emissive: 0x16465c, emissiveIntensity: 0.22
        });
        const signTrimTop = new THREE.Mesh(new THREE.BoxGeometry(signW + 0.20, 0.022, 0.075), signTrimMat);
        signTrimTop.position.set(0, signCenterY + (signH + 0.16) * 0.5, signCenterZ + 0.008);
        const signTrimBot = new THREE.Mesh(new THREE.BoxGeometry(signW + 0.20, 0.022, 0.075), signTrimMat);
        signTrimBot.position.set(0, signCenterY - (signH + 0.16) * 0.5, signCenterZ + 0.008);
        interior.add(signTrimTop, signTrimBot);

        const signSuspension = new THREE.InstancedMesh(
            new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8), signTrimMat, 2
        );
        [-signW * 0.42, signW * 0.42].forEach((x, index) => {
            dummy.position.set(x, signCenterY + (signH + 0.16) * 0.5 + 0.21, signCenterZ);
            dummy.rotation.set(0, 0, 0);
            dummy.scale.set(1, 1, 1);
            dummy.updateMatrix();
            signSuspension.setMatrixAt(index, dummy.matrix);
        });
        signSuspension.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        interior.add(signSuspension);

        const createWordmarkTexture = (isShadow) => {
            const c = document.createElement("canvas");
            c.width = isMobile ? 1024 : 2048;
            c.height = isMobile ? 256 : 512;
            const ctx = c.getContext("2d");
            ctx.clearRect(0, 0, c.width, c.height);
            const sx = c.width / 2048;
            const sy = c.height / 512;
            ctx.save();
            ctx.scale(sx, sy);

            const fontMain = "600 184px 'Space Grotesk', 'Inter', 'Segoe UI', system-ui, sans-serif";
            const mainChars = ["K", "N", "O", "W", "M", "E"];
            const mainKerning = [22, 22, 20, 22, 22, 0];
            ctx.font = fontMain;
            ctx.textBaseline = "middle";
            ctx.textAlign = "left";

            let totalMainW = 0;
            const charWidths = mainChars.map((ch, idx) => {
                const w = ctx.measureText(ch).width;
                totalMainW += w + mainKerning[idx];
                return w;
            });
            let cursorX = (2048 - totalMainW) * 0.5;
            const mainY = 216;

            mainChars.forEach((ch, idx) => {
                if (isShadow) {
                    ctx.fillStyle = ch === "K" ? "rgba(155, 22, 42, 0.72)" : "rgba(14, 58, 78, 0.75)";
                    ctx.shadowColor = ch === "K" ? "rgba(230, 57, 80, 0.35)" : "rgba(88, 200, 235, 0.30)";
                    ctx.shadowBlur = 18;
                } else {
                    ctx.fillStyle = ch === "K" ? "#e63950" : "#edf7fc";
                    ctx.shadowColor = ch === "K" ? "rgba(230, 57, 80, 0.55)" : "rgba(130, 224, 255, 0.32)";
                    ctx.shadowBlur = 10;
                }
                ctx.fillText(ch, cursorX, mainY);
                cursorX += charWidths[idx] + mainKerning[idx];
            });

            /* Refined wide-tracked hairline divider & STUDIO subtitle */
            ctx.shadowBlur = 0;
            const ruleW = 920;
            const ruleX = (2048 - ruleW) * 0.5;
            ctx.fillStyle = isShadow ? "rgba(18, 64, 86, 0.5)" : "rgba(158, 222, 245, 0.45)";
            ctx.fillRect(ruleX, 326, ruleW, 2.5);

            const subChars = ["S", "T", "U", "D", "I", "O"];
            const subTrack = 46;
            ctx.font = "500 54px 'Space Grotesk', 'Inter', 'Segoe UI', system-ui, sans-serif";
            let totalSubW = 0;
            const subWidths = subChars.map((ch, idx) => {
                const w = ctx.measureText(ch).width;
                totalSubW += w + (idx < subChars.length - 1 ? subTrack : 0);
                return w;
            });
            let subX = (2048 - totalSubW) * 0.5;
            const subY = 394;
            ctx.fillStyle = isShadow ? "rgba(14, 52, 70, 0.65)" : "rgba(202, 236, 248, 0.92)";
            subChars.forEach((ch, idx) => {
                ctx.fillText(ch, subX, subY);
                subX += subWidths[idx] + subTrack;
            });
            ctx.restore();

            const tex = new THREE.CanvasTexture(c);
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
            tex.needsUpdate = true;
            return tex;
        };

        const signDepthTex = createWordmarkTexture(true);
        const signWordmarkTex = createWordmarkTexture(false);
        const signDepthMat = new THREE.MeshBasicMaterial({
            map: signDepthTex, transparent: true, opacity: 0.82,
            depthWrite: false, side: THREE.FrontSide
        });
        const signWordmarkMat = new THREE.MeshStandardMaterial({
            map: signWordmarkTex, emissiveMap: signWordmarkTex,
            color: 0xffffff, emissive: 0xdff6ff, emissiveIntensity: 0.42,
            roughness: 0.24, metalness: 0.18, transparent: true,
            alphaTest: 0.04, depthWrite: false, side: THREE.DoubleSide
        });
        const signDepthPlane = new THREE.Mesh(new THREE.PlaneGeometry(signW, signH), signDepthMat);
        signDepthPlane.position.set(0, signCenterY - 0.008, signCenterZ + 0.056);
        signDepthPlane.renderOrder = 3;
        const signWordmarkPlane = new THREE.Mesh(new THREE.PlaneGeometry(signW, signH), signWordmarkMat);
        signWordmarkPlane.position.set(0, signCenterY, signCenterZ + 0.092);
        signWordmarkPlane.renderOrder = 4;
        interior.add(signDepthPlane, signWordmarkPlane);

        const signGlowLight = new THREE.PointLight(0x7beaff, isMobile ? 0.72 : 1.05, 5.8, 2);
        signGlowLight.position.set(0, signCenterY + 0.12, signCenterZ + 0.52);
        interior.add(signGlowLight);
        const signAccent = new THREE.Mesh(
            new THREE.BoxGeometry(2.58 * signScale, 0.026 * signScale, 0.055 * signScale), interiorGlow
        );
        signAccent.position.set(0, signCenterY - 0.82 * signScale, signCenterZ + 0.06);
        interior.add(signAccent);

        const hologram = new THREE.Group();
        /* Centered on the pedestal (z=0.28) directly below the KNOWME STUDIO wordmark. */
        hologram.position.set(0, 1.56, 0.28);
        hologram.scale.setScalar(0.92);
        interior.add(hologram);
        const hologramCore = new THREE.Mesh(
            new THREE.SphereGeometry(0.18, 18, 14),
            new THREE.MeshPhysicalMaterial({
                color: 0x62e5ff, emissive: 0x16a8d4, emissiveIntensity: 0.85,
                roughness: 0.14, metalness: 0.1, transparent: true, opacity: 0.72,
                depthWrite: false
            })
        );
        hologram.add(hologramCore);

        /* Mathematically exact Fibonacci sphere builder for a razor-clean spherical silhouette */
        function buildFibSphere(count, radius) {
            const pts = [];
            const goldenAngle = Math.PI * (3 - Math.sqrt(5));
            for (let i = 0; i < count; i += 1) {
                const y = 1 - ((i + 0.5) / count) * 2;
                const r = Math.sqrt(Math.max(0, 1 - y * y));
                const theta = goldenAngle * i;
                pts.push(new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius));
            }
            return pts;
        }
        function buildKnnEdges(pts, k, maxDist) {
            const seen = new Set();
            const edges = [];
            const adj = pts.map(() => []);
            for (let i = 0; i < pts.length; i += 1) {
                const dists = [];
                for (let j = 0; j < pts.length; j += 1) {
                    if (i === j) continue;
                    const d = pts[i].distanceTo(pts[j]);
                    if (d <= maxDist) dists.push([j, d]);
                }
                dists.sort((a, b) => a[1] - b[1]);
                for (let n = 0; n < Math.min(k, dists.length); n += 1) {
                    const j = dists[n][0];
                    const key = i < j ? `${i}_${j}` : `${j}_${i}`;
                    if (seen.has(key)) continue;
                    seen.add(key);
                    edges.push([i, j]);
                    adj[i].push(j);
                    adj[j].push(i);
                }
            }
            return { edges, adj };
        }

        /* Outer primary neural sphere (exact radius 0.72) */
        const nnOuterGroup = new THREE.Group();
        hologram.add(nnOuterGroup);
        const nnNodeCount = isMobile ? 64 : 116;
        const nnNodes = buildFibSphere(nnNodeCount, 0.72);
        const { edges: nnEdges, adj: nnAdj } = buildKnnEdges(nnNodes, 3, isMobile ? 0.52 : 0.42);
        const nnNodeGeo = new THREE.SphereGeometry(0.017, 8, 8);
        const nnNodeMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.94 });
        const nnNodeMesh = new THREE.InstancedMesh(nnNodeGeo, nnNodeMat, nnNodeCount);
        const nnBaseColors = [];
        nnNodes.forEach((p, idx) => {
            const s = idx % 13 === 0 ? 1.32 : (0.78 + (idx % 4) * 0.12);
            dummy.position.copy(p);
            dummy.rotation.set(0, 0, 0);
            dummy.scale.setScalar(s);
            dummy.updateMatrix();
            nnNodeMesh.setMatrixAt(idx, dummy.matrix);
            const c = idx % 17 === 0
                ? new THREE.Color(0xff5a72)
                : new THREE.Color().setHSL(0.525 + (idx % 5) * 0.008, 0.72, 0.68 + (idx % 3) * 0.06);
            nnBaseColors.push(c);
            nnNodeMesh.setColorAt(idx, c);
        });
        nnNodeMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        if (nnNodeMesh.instanceColor) nnNodeMesh.instanceColor.needsUpdate = true;
        nnOuterGroup.add(nnNodeMesh);

        const nnEdgeVerts = new Float32Array(nnEdges.length * 6);
        nnEdges.forEach(([a, b], ei) => {
            nnEdgeVerts[ei * 6] = nnNodes[a].x; nnEdgeVerts[ei * 6 + 1] = nnNodes[a].y; nnEdgeVerts[ei * 6 + 2] = nnNodes[a].z;
            nnEdgeVerts[ei * 6 + 3] = nnNodes[b].x; nnEdgeVerts[ei * 6 + 4] = nnNodes[b].y; nnEdgeVerts[ei * 6 + 5] = nnNodes[b].z;
        });
        const nnEdgeGeo = new THREE.BufferGeometry();
        nnEdgeGeo.setAttribute("position", new THREE.BufferAttribute(nnEdgeVerts, 3));
        const nnEdgeLines = new THREE.LineSegments(
            nnEdgeGeo,
            new THREE.LineBasicMaterial({ color: 0x3bd2f5, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        nnOuterGroup.add(nnEdgeLines);

        /* Middle secondary sphere layer (exact radius 0.48, rotates independently) */
        const nnMidGroup = new THREE.Group();
        hologram.add(nnMidGroup);
        const nnMidCount = isMobile ? 20 : 36;
        const nnMidNodes = buildFibSphere(nnMidCount, 0.48);
        const { edges: nnMidEdges } = buildKnnEdges(nnMidNodes, 2, 0.56);
        const nnMidMesh = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 6, 6), new THREE.MeshBasicMaterial({ color: 0x8be9ff, transparent: true, opacity: 0.72 }), nnMidCount);
        nnMidNodes.forEach((p, idx) => {
            dummy.position.copy(p); dummy.scale.setScalar(1); dummy.updateMatrix(); nnMidMesh.setMatrixAt(idx, dummy.matrix);
        });
        nnMidMesh.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        nnMidGroup.add(nnMidMesh);
        const nnMidVerts = new Float32Array(nnMidEdges.length * 6);
        nnMidEdges.forEach(([a, b], ei) => {
            nnMidVerts[ei * 6] = nnMidNodes[a].x; nnMidVerts[ei * 6 + 1] = nnMidNodes[a].y; nnMidVerts[ei * 6 + 2] = nnMidNodes[a].z;
            nnMidVerts[ei * 6 + 3] = nnMidNodes[b].x; nnMidVerts[ei * 6 + 4] = nnMidNodes[b].y; nnMidVerts[ei * 6 + 5] = nnMidNodes[b].z;
        });
        const nnMidGeo = new THREE.BufferGeometry();
        nnMidGeo.setAttribute("position", new THREE.BufferAttribute(nnMidVerts, 3));
        nnMidGroup.add(new THREE.LineSegments(nnMidGeo, new THREE.LineBasicMaterial({ color: 0x62d9f5, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false })));

        /* Subtle node-based data packets with 2-dot trails hopping across valid KNN edges */
        const nnPulseCount = isMobile ? 12 : 24;
        const nnTrailLen = 3;
        const nnPulsePos = new Float32Array(nnPulseCount * nnTrailLen * 3);
        const nnPulseMeta = [];
        for (let i = 0; i < nnPulseCount; i += 1) {
            const start = Math.floor((i / nnPulseCount) * nnNodeCount);
            const nbrs = nnAdj[start] || [0];
            nnPulseMeta.push({
                from: start,
                to: nbrs[0] !== undefined ? nbrs[0] : (start + 1) % nnNodeCount,
                u: (i * 0.37) % 1,
                speed: 0.55 + (i % 5) * 0.14
            });
        }
        const nnPulseGeo = new THREE.BufferGeometry();
        nnPulseGeo.setAttribute("position", new THREE.BufferAttribute(nnPulsePos, 3));
        const nnPulsePoints = new THREE.Points(
            nnPulseGeo,
            new THREE.PointsMaterial({ color: 0xe6fbff, size: 0.044, transparent: true, opacity: 0.94, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true })
        );
        nnOuterGroup.add(nnPulsePoints);

        /* Delicate counter-rotating orbital energy rings */
        const holoRingMat = new THREE.MeshBasicMaterial({ color: 0x42d8f8, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false });
        const holoRingA = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.006, 6, 48), holoRingMat);
        holoRingA.rotation.x = Math.PI * 0.38;
        const holoRingB = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.005, 6, 44), holoRingMat);
        holoRingB.rotation.set(Math.PI * 0.56, 0.42, 0.35);
        hologram.add(holoRingA, holoRingB);
        /* Low-profile floor-integrated neural projector collar (replaces chunky tall cylinder) */
        const hologramPedestal = new THREE.Mesh(
            new THREE.CylinderGeometry(0.36, 0.44, 0.065, 28),
            interiorMetal
        );
        hologramPedestal.position.set(0, 0.572, 0.28);
        const hologramCollarTrim = new THREE.Mesh(
            new THREE.TorusGeometry(0.355, 0.014, 8, 32),
            interiorAlum
        );
        hologramCollarTrim.rotation.x = Math.PI / 2;
        hologramCollarTrim.position.set(0, 0.604, 0.28);
        const hologramPedestalRing = new THREE.Mesh(
            new THREE.TorusGeometry(0.31, 0.008, 6, 32),
            new THREE.MeshBasicMaterial({ color: 0x4ad5f5, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false })
        );
        hologramPedestalRing.rotation.x = Math.PI / 2;
        hologramPedestalRing.position.set(0, 0.608, 0.28);
        interior.add(hologramPedestal, hologramCollarTrim, hologramPedestalRing);

        /* Rebuilt professional ATX workstation PC towers inside pcHardwareGroup */
        const makeMeshGrilleTex = () => {
            const c = document.createElement("canvas"); c.width = 256; c.height = 512;
            const ctx = c.getContext("2d");
            ctx.fillStyle = "rgba(18, 24, 30, 0.90)"; ctx.fillRect(0, 0, 256, 512);
            ctx.globalCompositeOperation = "destination-out";
            for (let y = 10; y < 504; y += 12) {
                for (let x = 10; x < 248; x += 12) {
                    const ox = (Math.floor(y / 12) % 2) * 6;
                    ctx.beginPath(); ctx.arc(x + ox, y, 4.1, 0, Math.PI * 2); ctx.fill();
                }
            }
            ctx.globalCompositeOperation = "source-over";
            const t = new THREE.CanvasTexture(c);
            t.colorSpace = THREE.SRGBColorSpace; resourceTexture.push(t); return t;
        };
        const makeMoboPcbTex = () => {
            const c = document.createElement("canvas"); c.width = 512; c.height = 512;
            const ctx = c.getContext("2d");
            ctx.fillStyle = "#111920"; ctx.fillRect(0, 0, 512, 512);
            /* Subtle copper/slate PCB traces */
            ctx.strokeStyle = "rgba(74, 118, 138, 0.32)"; ctx.lineWidth = 2;
            for (let i = 0; i < 28; i += 1) {
                const ty = 24 + i * 16;
                ctx.beginPath(); ctx.moveTo(16, ty); ctx.lineTo(140 + (i % 5) * 32, ty); ctx.lineTo(180 + (i % 5) * 32, ty + 20); ctx.lineTo(490, ty + 20); ctx.stroke();
            }
            /* Silkscreen markings, DIMM/PCIe slot outlines, M.2 armor label */
            ctx.strokeStyle = "rgba(170, 210, 224, 0.25)"; ctx.lineWidth = 2;
            ctx.strokeRect(18, 18, 476, 476);
            ctx.fillStyle = "#1a2631"; ctx.fillRect(150, 96, 152, 152); // CPU socket silkscreen
            ctx.fillStyle = "#2b3945"; ctx.fillRect(172, 118, 108, 108);
            ctx.fillStyle = "#1a252f"; ctx.fillRect(96, 300, 320, 32);   // M.2 heatsink graphic
            ctx.fillStyle = "#7ba2b3"; ctx.font = "600 18px monospace";
            ctx.fillText("KNOWME // X870-AI PRO", 112, 322);
            ctx.fillStyle = "#9aa7b0"; ctx.fillRect(356, 86, 12, 184); ctx.fillRect(376, 86, 12, 184);
            ctx.fillRect(396, 86, 12, 184); ctx.fillRect(416, 86, 12, 184);
            ctx.fillStyle = "#485866"; ctx.fillRect(68, 368, 286, 18);  // PCIe x16 slot
            ctx.fillRect(68, 422, 220, 14);
            /* Small surface-mount capacitors */
            ctx.fillStyle = "#b8c4cc";
            for (let k = 0; k < 14; k += 1) { ctx.fillRect(40 + (k % 2) * 14, 72 + k * 24, 8, 8); }
            const t = new THREE.CanvasTexture(c);
            t.colorSpace = THREE.SRGBColorSpace; resourceTexture.push(t); return t;
        };
        const grilleTex = makeMeshGrilleTex();
        const moboPcbTex = makeMoboPcbTex();

        const pcChassisMat = new THREE.MeshStandardMaterial({ color: 0x1b2128, roughness: 0.44, metalness: 0.78 });
        const pcChassisDarkMat = new THREE.MeshStandardMaterial({ color: 0x11161b, roughness: 0.56, metalness: 0.62 });
        const pcAlumMat = new THREE.MeshStandardMaterial({ color: 0xbac4cc, map: brushedTex, roughness: 0.28, metalness: 0.88 });
        const pcCopperMat = new THREE.MeshStandardMaterial({ color: 0xc27b56, roughness: 0.30, metalness: 0.86 });
        const pcPcbMat = new THREE.MeshStandardMaterial({ color: 0xd0dce2, map: moboPcbTex, roughness: 0.70, metalness: 0.22 });
        const pcMeshFrontMat = new THREE.MeshStandardMaterial({
            color: 0xffffff, map: grilleTex, roughness: 0.52, metalness: 0.64,
            transparent: true, alphaTest: 0.25, side: THREE.DoubleSide
        });
        const pcGlassMat = new THREE.MeshPhysicalMaterial({
            color: 0x8bb6c4, roughness: 0.08, metalness: 0.14,
            transparent: true, opacity: 0.20, clearcoat: 1.0, clearcoatRoughness: 0.05,
            depthWrite: false, side: THREE.DoubleSide
        });
        const pcLedCyan = new THREE.MeshBasicMaterial({ color: 0x56d8f5 });
        const pcLedWhite = new THREE.MeshBasicMaterial({ color: 0xdbeeff });
        const pcLedRed = new THREE.MeshBasicMaterial({ color: 0xe63950 });

        const pcFanRotors = [];
        const makeFan = (radius, withLedRing = true) => {
            const g = new THREE.Group();
            const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.26, radius * 0.26, 0.020, 10), pcChassisDarkMat);
            hub.rotation.x = Math.PI / 2;
            g.add(hub);
            const bladeGeo = new THREE.BoxGeometry(radius * 0.92, radius * 0.24, 0.006);
            const bladeCount = isMobile ? 5 : 7;
            for (let b = 0; b < bladeCount; b += 1) {
                const blade = new THREE.Mesh(bladeGeo, pcAlumMat);
                const a = (b / bladeCount) * Math.PI * 2;
                blade.position.set(Math.cos(a) * radius * 0.54, Math.sin(a) * radius * 0.54, 0);
                blade.rotation.set(0.30, 0, a);
                g.add(blade);
            }
            const frameRing = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.007, 6, 18), withLedRing ? pcLedCyan : pcChassisMat);
            g.add(frameRing);
            pcFanRotors.push(g);
            return g;
        };

        [-3.08, 3.08].forEach((x, index) => {
            const pc = new THREE.Group();
            pc.name = index === 0 ? "LeftWorkstationPC" : "RightWorkstationPC";
            const facingIn = index === 0 ? 1 : -1;
            /* Machined rubberized feet flush on floorTop (y=0.54) */
            pc.position.set(x, 0.54, -1.78);
            pc.rotation.y = facingIn * 0.42;
            pcHardwareGroup.add(pc);

            /* 4 machined aluminum-ring case feet */
            const feetBody = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.036, 0.042, 0.036, 12), pcChassisDarkMat, 4);
            const feetTrim = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.038, 0.038, 0.010, 12), pcAlumMat, 4);
            [[-0.14, -0.26], [0.14, -0.26], [-0.14, 0.26], [0.14, 0.26]].forEach(([fx, fz], fi) => {
                dummy.position.set(fx, 0.018, fz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                feetBody.setMatrixAt(fi, dummy.matrix);
                dummy.position.set(fx, 0.034, fz); dummy.updateMatrix();
                feetTrim.setMatrixAt(fi, dummy.matrix);
            });
            feetBody.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            feetTrim.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            pc.add(feetBody, feetTrim);

            /* Hollowed metal chassis with physical thickness */
            const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.78, 0.022), pcChassisMat);
            backPanel.position.set(0, 0.43, -0.305);
            const topPanel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.024, 0.62), pcChassisMat);
            topPanel.position.set(0, 0.81, 0);
            const topVent = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.44), pcMeshFrontMat);
            topVent.rotation.x = -Math.PI / 2;
            topVent.position.set(0, 0.824, -0.02);
            const bottomPanel = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.024, 0.62), pcChassisMat);
            bottomPanel.position.set(0, 0.052, 0);
            const solidSide = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.78, 0.62), pcChassisMat);
            solidSide.position.set(-facingIn * 0.17, 0.43, 0);

            /* Open-frame front bezel so spinning intake fans are visibly seen through perforated mesh */
            const fTop = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.10, 0.032), pcChassisMat);
            fTop.position.set(0, 0.77, 0.304);
            const fBot = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.032), pcChassisMat);
            fBot.position.set(0, 0.082, 0.304);
            const fLeft = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.64, 0.032), pcChassisMat);
            fLeft.position.set(-0.158, 0.42, 0.304);
            const fRight = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.64, 0.032), pcChassisMat);
            fRight.position.set(0.158, 0.42, 0.304);
            const frontMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.272, 0.61), pcMeshFrontMat);
            frontMesh.position.set(0, 0.425, 0.320);
            frontMesh.renderOrder = 3;

            /* Tempered-glass side panel with dark frame border & 4 machined thumbscrews */
            const glassSide = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.70), pcGlassMat);
            glassSide.rotation.y = Math.PI / 2;
            glassSide.position.set(facingIn * 0.178, 0.43, 0);
            glassSide.renderOrder = 4;
            const gBorderTop = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.028, 0.60), pcChassisDarkMat);
            gBorderTop.position.set(facingIn * 0.176, 0.785, 0);
            const gBorderBot = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.028, 0.60), pcChassisDarkMat);
            gBorderBot.position.set(facingIn * 0.176, 0.075, 0);
            const gBorderFront = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.72, 0.028), pcChassisDarkMat);
            gBorderFront.position.set(facingIn * 0.176, 0.43, 0.285);
            const gBorderRear = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.72, 0.028), pcChassisDarkMat);
            gBorderRear.position.set(facingIn * 0.176, 0.43, -0.285);
            const thumbScrews = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.009, 0.009, 0.014, 8), pcAlumMat, 4);
            [[-0.27, 0.76], [0.27, 0.76], [-0.27, 0.10], [0.27, 0.10]].forEach(([sz, sy], ti) => {
                dummy.position.set(facingIn * 0.184, sy, sz); dummy.rotation.set(0, 0, Math.PI / 2); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                thumbScrews.setMatrixAt(ti, dummy.matrix);
            });
            thumbScrews.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            pc.add(
                backPanel, topPanel, topVent, bottomPanel, solidSide,
                fTop, fBot, fLeft, fRight, frontMesh,
                glassSide, gBorderTop, gBorderBot, gBorderFront, gBorderRear, thumbScrews
            );

            /* Front I/O panel: power button, reset button, 2x USB-A, 1x USB-C, audio jack & status bar */
            const pwrBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.010, 12), pcLedRed);
            pwrBtn.rotation.x = Math.PI / 2; pwrBtn.position.set(-0.11, 0.77, 0.322);
            const rstBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.009, 10), pcAlumMat);
            rstBtn.rotation.x = Math.PI / 2; rstBtn.position.set(-0.072, 0.77, 0.322);
            const usbA1 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.012, 0.008), pcAlumMat);
            usbA1.position.set(-0.01, 0.77, 0.322);
            const usbA2 = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.012, 0.008), pcAlumMat);
            usbA2.position.set(0.024, 0.77, 0.322);
            const usbC = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.008, 0.008), pcLedCyan);
            usbC.position.set(0.056, 0.77, 0.322);
            const audioJack = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 0.008, 8), pcAlumMat);
            audioJack.rotation.x = Math.PI / 2; audioJack.position.set(0.088, 0.77, 0.322);
            const statusStrip = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.56, 0.006), pcLedCyan);
            statusStrip.position.set(facingIn * 0.146, 0.425, 0.322);
            pc.add(pwrBtn, rstBtn, usbA1, usbA2, usbC, audioJack, statusStrip);

            /* Internal hardware: PSU shroud & badge, ATX motherboard PCB, VRM heatsinks, I/O cover */
            const psuShroud = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.155, 0.56), pcChassisDarkMat);
            psuShroud.position.set(-facingIn * 0.01, 0.142, -0.01);
            const psuBadge = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.048, 0.22), pcAlumMat);
            psuBadge.position.set(facingIn * 0.146, 0.142, -0.08);
            const mobo = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.48, 0.40), pcPcbMat);
            mobo.position.set(-facingIn * 0.132, 0.48, -0.055);
            const vrmTop = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.044, 0.22), pcAlumMat);
            vrmTop.position.set(-facingIn * 0.105, 0.68, -0.10);
            const ioShroud = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.18, 0.068), pcChassisMat);
            ioShroud.position.set(-facingIn * 0.098, 0.57, -0.225);
            pc.add(psuShroud, psuBadge, mobo, vrmTop, ioShroud);

            /* Dual-tower finned CPU air cooler + copper heatpipes + spinning cooler fan */
            const cpuBase = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.075, 0.075), pcCopperMat);
            cpuBase.position.set(-facingIn * 0.10, 0.57, -0.085);
            const finCount = isMobile ? 6 : 9;
            const finGeo = new THREE.BoxGeometry(0.115, 0.007, 0.115);
            const cpuFins = new THREE.InstancedMesh(finGeo, pcAlumMat, finCount);
            for (let fn = 0; fn < finCount; fn += 1) {
                dummy.position.set(-facingIn * 0.055, 0.515 + (fn / (finCount - 1)) * 0.125, -0.085);
                dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
                cpuFins.setMatrixAt(fn, dummy.matrix);
            }
            cpuFins.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            const cpuFan = makeFan(0.058, false);
            cpuFan.rotation.y = Math.PI / 2;
            cpuFan.position.set(-facingIn * 0.055, 0.575, -0.018);
            const heatPipe1 = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.14, 6), pcCopperMat);
            heatPipe1.position.set(-facingIn * 0.07, 0.575, -0.12);
            const heatPipe2 = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.14, 6), pcCopperMat);
            heatPipe2.position.set(-facingIn * 0.07, 0.575, -0.05);
            pc.add(cpuBase, cpuFins, cpuFan, heatPipe1, heatPipe2);

            /* 4 DDR5 RAM modules seated accurately in DIMM slots */
            for (let r = 0; r < 4; r += 1) {
                const ram = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.14, 0.010), pcAlumMat);
                ram.position.set(-facingIn * 0.104, 0.575, 0.032 + r * 0.020);
                const ramLight = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.132, 0.008), pcLedWhite);
                ramLight.position.set(-facingIn * 0.080, 0.575, 0.032 + r * 0.020);
                pc.add(ram, ramLight);
            }

            /* Realistic Triple-Fan Graphics Card (GPU) with backplate, shroud, fins & 3 cooling fans */
            const gpuGroup = new THREE.Group();
            gpuGroup.position.set(-facingIn * 0.045, 0.365, -0.02);
            const gpuBackplate = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.010, 0.345), pcAlumMat);
            gpuBackplate.position.set(0, 0.032, 0);
            const gpuShroud = new THREE.Mesh(new THREE.BoxGeometry(0.162, 0.052, 0.340), pcChassisMat);
            gpuShroud.position.set(0, 0, 0);
            const gpuFinCore = new THREE.Mesh(new THREE.BoxGeometry(0.152, 0.040, 0.326), pcAlumMat);
            gpuFinCore.position.set(0, 0.002, 0);
            const gpuLine = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.010, 0.25), pcLedCyan);
            gpuLine.position.set(facingIn * 0.082, 0.006, 0);
            gpuGroup.add(gpuBackplate, gpuShroud, gpuFinCore, gpuLine);
            [-0.105, 0, 0.105].forEach(gz => {
                const gFan = makeFan(0.044, false);
                gFan.rotation.x = Math.PI / 2;
                gFan.position.set(0, -0.030, gz);
                gpuGroup.add(gFan);
            });
            pc.add(gpuGroup);

            /* Routed braided 24-pin ATX & GPU PCIe power cables (anchored cleanly, never floating) */
            const cableAtx = new THREE.Mesh(
                new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-facingIn * 0.06, 0.22, 0.12),
                    new THREE.Vector3(facingIn * 0.00, 0.36, 0.15),
                    new THREE.Vector3(-facingIn * 0.09, 0.49, 0.12)
                ]), 8, 0.013, 6, false),
                pcChassisDarkMat
            );
            const cablePcie = new THREE.Mesh(
                new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
                    new THREE.Vector3(-facingIn * 0.02, 0.21, 0.06),
                    new THREE.Vector3(facingIn * 0.06, 0.28, 0.08),
                    new THREE.Vector3(facingIn * 0.02, 0.36, 0.04)
                ]), 8, 0.010, 6, false),
                pcChassisDarkMat
            );
            pc.add(cableAtx, cablePcie);

            /* 3 rotating chassis cooling fans (2 front intake behind perforated mesh, 1 rear exhaust) */
            const fanFrontTop = makeFan(0.096, true); fanFrontTop.position.set(0, 0.545, 0.286);
            const fanFrontBot = makeFan(0.096, true); fanFrontBot.position.set(0, 0.315, 0.286);
            const fanRear = makeFan(0.084, true); fanRear.position.set(-facingIn * 0.03, 0.575, -0.278);
            pc.add(fanFrontTop, fanFrontBot, fanRear);

            /* Controlled cool-white internal case lighting (desktop only) */
            if (!isMobile) {
                const caseLight = new THREE.PointLight(0xc8ecff, 0.55, 1.35, 2);
                caseLight.position.set(facingIn * 0.06, 0.58, 0.06);
                pc.add(caseLight);
            }

            /* V6: Routed external rear DisplayPort + power cable loom anchoring PC to monitor workstation */
            const dpCurve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(-facingIn * 0.06, 0.36, -0.32),
                new THREE.Vector3(-facingIn * 0.14, 0.24, -0.46),
                new THREE.Vector3(-facingIn * 0.30, 0.42, -0.50),
                new THREE.Vector3(-facingIn * 0.44, 0.92, -0.44)
            ]);
            const pwrCurve = new THREE.CatmullRomCurve3([
                new THREE.Vector3(-facingIn * 0.02, 0.16, -0.32),
                new THREE.Vector3(-facingIn * 0.10, 0.04, -0.48),
                new THREE.Vector3(-facingIn * 0.52, 0.03, -0.52)
            ]);
            pc.add(
                new THREE.Mesh(new THREE.TubeGeometry(dpCurve, isMobile ? 8 : 12, 0.011, 6, false), pcChassisDarkMat),
                new THREE.Mesh(new THREE.TubeGeometry(pwrCurve, isMobile ? 6 : 10, 0.014, 6, false), pcChassisDarkMat)
            );
        });

        /* V6: Shared floor cable raceway & grounded aluminum power-conditioning strip behind desks */
        const labRaceway = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.048, 0.18), pcChassisDarkMat);
        labRaceway.name = "WorkstationCableRaceway";
        labRaceway.position.set(0, 0.564, -2.32);
        pcHardwareGroup.add(labRaceway);
        const powerStrip = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.056, 0.12), pcAlumMat);
        powerStrip.position.set(0, 0.592, -2.32);
        pcHardwareGroup.add(powerStrip);
        const stripLed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.012, 0.016), pcLedCyan);
        stripLed.position.set(-0.36, 0.622, -2.26);
        pcHardwareGroup.add(stripLed);

        /* Removed 7 unnecessary decorative interiorCrystal octahedrons for clean workstation composition */

        const interiorLight = new THREE.PointLight(0x55dfff, isMobile ? 3.2 : 5.2, 11, 2);
        interiorLight.position.set(0, 3.25, -1.5);
        interior.add(interiorLight);

        const warmInterior = new THREE.PointLight(0xffba78, isMobile ? 8 : 13, 14, 2);
        warmInterior.position.set(0, 2.0, 4.15);
        finalClearing.add(warmInterior);
        const domeBounceLight = new THREE.PointLight(0xfff1e0, isMobile ? 3.8 : 5.6, 13.5, 1.5);
        domeBounceLight.position.set(0, 4.15, 0.45);
        finalClearing.add(domeBounceLight);
        const cyanRimLight = new THREE.PointLight(0x38d9ff, isMobile ? 3.5 : 5.0, 18, 2);
        cyanRimLight.position.set(-4.5, 3.0, -1.6);
        finalClearing.add(cyanRimLight);

        const houseFooting = new THREE.Mesh(
            new THREE.CylinderGeometry(5.95, 6.2, 0.18, 48),
            new THREE.MeshStandardMaterial({ color: 0xe4f0f4, map: snowTexture, roughness: 1.0 })
        );
        houseFooting.position.y = 0.37;
        finalClearing.add(houseFooting);

        const crystalMaterial = new THREE.MeshPhysicalMaterial({
            color: 0x67d9f1,
            map: iceTexture,
            normalMap: iceNormalTexture,
            roughnessMap: iceRoughnessTexture,
            normalScale: new THREE.Vector2(0.34, 0.34),
            roughness: 0.18,
            metalness: 0.10,
            clearcoat: 1.0,
            clearcoatRoughness: 0.045,
            emissive: 0x063f61,
            emissiveIntensity: 0.28
        });
        const crystalGeometry = new THREE.IcosahedronGeometry(0.64, 1);
        const crystalVertex = crystalGeometry.getAttribute("position");
        for (let i = 0; i < crystalVertex.count; i += 1) {
            const v = new THREE.Vector3().fromBufferAttribute(crystalVertex, i);
            const facetNoise = 1 + Math.sin(v.x * 19 + v.y * 23 + v.z * 13) * 0.085
                + Math.cos(v.y * 31 - v.z * 17) * 0.035;
            const taper = 1 - Math.max(0, v.y) * 0.15;
            v.x *= facetNoise * taper;
            v.y *= facetNoise;
            v.z *= facetNoise * taper;
            crystalVertex.setXYZ(i, v.x, v.y, v.z);
        }
        crystalGeometry.computeVertexNormals();
        const crystalCount = isMobile ? 10 : 18;
        const glacierCrystals = new THREE.InstancedMesh(crystalGeometry, crystalMaterial, crystalCount);
        glacierCrystals.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        let crystalIndex = 0;
        for (let i = 0; i < crystalCount * 3 && crystalIndex < crystalCount; i += 1) {
            const angle = (i / (crystalCount * 3)) * Math.PI * 2;
            if (Math.cos(angle) > 0.80 && Math.abs(Math.sin(angle)) < 0.38) continue;
            const radius = 6.35 + random() * 1.18;
            const worldX = finalClearing.position.x + Math.sin(angle) * radius;
            const worldZ = finalClearing.position.z + Math.cos(angle) * radius;
            const localSnow = groundHeight(worldX, worldZ) - finalClearing.position.y;
            const sx = 0.38 + random() * 0.22;
            const sy = 0.92 + random() * 0.90;
            const sz = 0.34 + random() * 0.20;
            dummy.position.set(Math.sin(angle) * radius, localSnow + sy * 0.64 - 0.12, Math.cos(angle) * radius);
            dummy.rotation.set((random() - 0.5) * 0.18, angle + (random() - 0.5) * 0.38, (random() - 0.5) * 0.16);
            dummy.scale.set(sx, sy, sz);
            dummy.updateMatrix();
            glacierCrystals.setMatrixAt(crystalIndex, dummy.matrix);
            const tint = new THREE.Color().setHSL(0.52 + random() * 0.025, 0.48, 0.55 + random() * 0.10);
            glacierCrystals.setColorAt(crystalIndex, tint);
            crystalIndex += 1;
        }
        glacierCrystals.count = crystalIndex;
        finalClearing.add(glacierCrystals);

        /* A real 3D network globe sits farther along the same valley path. */
        const globeGroup = new THREE.Group();
        globeGroup.position.set(-2.2, groundHeight(-2.2, -83) + 5.1, -83);
        scene.add(globeGroup);

        const globeRadius = 2.22;
        const globeCore = new THREE.Mesh(
            new THREE.SphereGeometry(globeRadius, isMobile ? 22 : 32, isMobile ? 14 : 22),
            new THREE.MeshBasicMaterial({ color: 0x0e78a4, transparent: true, opacity: 0.12, depthWrite: false })
        );
        globeGroup.add(globeCore);

        const globeWire = new THREE.Mesh(
            new THREE.SphereGeometry(globeRadius * 1.015, isMobile ? 20 : 30, isMobile ? 12 : 18),
            new THREE.MeshBasicMaterial({ color: 0x42d9ff, wireframe: true, transparent: true, opacity: 0.62, depthWrite: false })
        );
        globeGroup.add(globeWire);

        const nodeCount = isMobile ? 24 : 42;
        const nodeGeometry = new THREE.SphereGeometry(0.055, 6, 5);
        const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0xa9f3ff });
        const globeNodes = new THREE.InstancedMesh(nodeGeometry, nodeMaterial, nodeCount);
        const nodePoints = [];
        for (let i = 0; i < nodeCount; i += 1) {
            const y = 1 - (i / Math.max(1, nodeCount - 1)) * 2;
            const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
            const angle = i * 2.399963229728653;
            const point = new THREE.Vector3(
                Math.cos(angle) * radiusAtY * globeRadius,
                y * globeRadius,
                Math.sin(angle) * radiusAtY * globeRadius
            );
            nodePoints.push(point);
            dummy.position.copy(point);
            dummy.scale.setScalar(0.72 + (i % 4) * 0.12);
            dummy.updateMatrix();
            globeNodes.setMatrixAt(i, dummy.matrix);
        }
        globeNodes.instanceMatrix.setUsage(THREE.StaticDrawUsage);
        globeGroup.add(globeNodes);

        const networkPositions = [];
        for (let i = 0; i < nodePoints.length; i += 1) {
            const next = (i + 7) % nodePoints.length;
            const third = (i + 13) % nodePoints.length;
            networkPositions.push(
                nodePoints[i].x, nodePoints[i].y, nodePoints[i].z,
                nodePoints[next].x, nodePoints[next].y, nodePoints[next].z,
                nodePoints[i].x, nodePoints[i].y, nodePoints[i].z,
                nodePoints[third].x, nodePoints[third].y, nodePoints[third].z
            );
        }
        const networkGeometry = new THREE.BufferGeometry();
        networkGeometry.setAttribute("position", new THREE.Float32BufferAttribute(networkPositions, 3));
        const networkLinesMaterial = new THREE.LineBasicMaterial({ color: 0x3edcff, transparent: true, opacity: 0.42, depthWrite: false });
        globeGroup.add(new THREE.LineSegments(networkGeometry, networkLinesMaterial));

        /* Project chapter: an organic neural-cell network reacts to pointer movement on the GPU. */
        const neuralGroup = new THREE.Group();
        neuralGroup.position.set(1.15, groundHeight(1.15, -68) + 5.0, -68);
        scene.add(neuralGroup);
        const neuralCount = isMobile ? 280 : (lowPower ? 460 : 760);
        const neuralPositions = new Float32Array(neuralCount * 3);
        const neuralPhases = new Float32Array(neuralCount);
        const neuralSizes = new Float32Array(neuralCount);
        const neuralColors = new Float32Array(neuralCount * 3);
        const neuralLinks = [];
        for (let i = 0; i < neuralCount; i += 1) {
            const lobe = i % 4;
            const centers = [
                [-1.35, 0.35, 0.15], [1.15, 0.75, -0.35], [-0.2, -0.82, 0.45], [0.15, 0.15, -1.4]
            ];
            const theta = random() * Math.PI * 2;
            const phi = Math.acos(2 * random() - 1);
            const radius = 0.35 + Math.pow(random(), 0.72) * 1.75;
            const offset = i * 3;
            neuralPositions[offset] = centers[lobe][0] + Math.sin(phi) * Math.cos(theta) * radius;
            neuralPositions[offset + 1] = centers[lobe][1] + Math.cos(phi) * radius * 0.82;
            neuralPositions[offset + 2] = centers[lobe][2] + Math.sin(phi) * Math.sin(theta) * radius;
            neuralPhases[i] = random() * Math.PI * 2;
            neuralSizes[i] = 1.3 + random() * 2.7;
            const hot = random() > 0.84;
            neuralColors[offset] = hot ? 0.96 : 0.24 + random() * 0.18;
            neuralColors[offset + 1] = hot ? 0.25 : 0.72 + random() * 0.18;
            neuralColors[offset + 2] = hot ? 0.36 : 0.98;
            if (i > 5 && i % 4 === 0) {
                const previous = (i - 1) * 3;
                neuralLinks.push(
                    neuralPositions[offset], neuralPositions[offset + 1], neuralPositions[offset + 2],
                    neuralPositions[previous], neuralPositions[previous + 1], neuralPositions[previous + 2]
                );
            }
        }
        const neuralGeometry = new THREE.BufferGeometry();
        neuralGeometry.setAttribute("position", new THREE.BufferAttribute(neuralPositions, 3));
        neuralGeometry.setAttribute("aPhase", new THREE.BufferAttribute(neuralPhases, 1));
        neuralGeometry.setAttribute("aSize", new THREE.BufferAttribute(neuralSizes, 1));
        neuralGeometry.setAttribute("aColor", new THREE.BufferAttribute(neuralColors, 3));
        const neuralUniforms = {
            time: { value: 0 },
            pointer: { value: new THREE.Vector2(0, 0) },
            pointerStrength: { value: 0 },
            activation: { value: 0 },
            pixelRatio: { value: profile.dpr }
        };
        const neuralMaterial = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms: neuralUniforms,
            vertexShader: `
                attribute float aPhase;
                attribute float aSize;
                attribute vec3 aColor;
                uniform float time;
                uniform vec2 pointer;
                uniform float pointerStrength;
                uniform float activation;
                uniform float pixelRatio;
                varying vec3 vColor;
                varying float vAlpha;
                void main() {
                    vec3 p = position;
                    float pulse = sin(time * 0.92 + aPhase) * 0.11 + sin(time * 0.43 + aPhase * 1.7) * 0.07;
                    p += normalize(position + vec3(0.001)) * pulse;
                    vec4 mv = modelViewMatrix * vec4(p, 1.0);
                    vec4 clip = projectionMatrix * mv;
                    vec2 screen = clip.xy / max(clip.w, 0.0001);
                    vec2 away = screen - pointer;
                    float influence = exp(-dot(away, away) * 19.0) * pointerStrength * activation;
                    p += normalize(position + vec3(0.001)) * influence * 1.25;
                    p.x += sin(time * 0.8 + aPhase) * 0.07 * activation;
                    mv = modelViewMatrix * vec4(p, 1.0);
                    gl_Position = projectionMatrix * mv;
                    gl_PointSize = clamp(aSize * pixelRatio * (240.0 / max(1.0, -mv.z)), 1.0, 12.0);
                    vColor = aColor;
                    vAlpha = activation * (0.50 + 0.38 * (0.5 + 0.5 * sin(time * 1.25 + aPhase)));
                }
            `,
            fragmentShader: `
                varying vec3 vColor;
                varying float vAlpha;
                void main() {
                    vec2 p = gl_PointCoord - 0.5;
                    float r = length(p);
                    float core = 1.0 - smoothstep(0.06, 0.34, r);
                    float halo = 1.0 - smoothstep(0.12, 0.50, r);
                    float alpha = max(core, halo * 0.35) * vAlpha;
                    if (alpha < 0.02) discard;
                    gl_FragColor = vec4(vColor, alpha);
                }
            `
        });
        const neuralNodes = new THREE.Points(neuralGeometry, neuralMaterial);
        neuralNodes.frustumCulled = false;
        neuralGroup.add(neuralNodes);
        const neuralLinkGeometry = new THREE.BufferGeometry();
        neuralLinkGeometry.setAttribute("position", new THREE.Float32BufferAttribute(neuralLinks, 3));
        const neuralLinkMaterial = new THREE.LineBasicMaterial({ color: 0x44dfff, transparent: true, opacity: 0.24, depthWrite: false });
        neuralGroup.add(new THREE.LineSegments(neuralLinkGeometry, neuralLinkMaterial));

        /* GPU snow: each point renders as a branching six-arm ice crystal, in one draw call. */
        const snowCount = isMobile ? 150 : (lowPower ? 300 : 480);
        const snowPositions = new Float32Array(snowCount * 3);
        const snowSizes = new Float32Array(snowCount);
        const snowSpeeds = new Float32Array(snowCount);
        const snowPhases = new Float32Array(snowCount);
        const snowShapes = new Float32Array(snowCount);
        for (let i = 0; i < snowCount; i += 1) {
            const offset = i * 3;
            snowPositions[offset] = (random() - 0.5) * 60;
            snowPositions[offset + 1] = random() * 19;
            snowPositions[offset + 2] = 28 - random() * 182;
            snowSizes[i] = 0.34 + random() * 0.52;
            snowSpeeds[i] = 0.28 + random() * 0.58;
            snowPhases[i] = random() * 34;
            snowShapes[i] = random() * 0.42;
        }
        const snowGeometry = new THREE.BufferGeometry();
        snowGeometry.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));
        snowGeometry.setAttribute("aSnowSize", new THREE.BufferAttribute(snowSizes, 1));
        snowGeometry.setAttribute("aSnowSpeed", new THREE.BufferAttribute(snowSpeeds, 1));
        snowGeometry.setAttribute("aSnowPhase", new THREE.BufferAttribute(snowPhases, 1));
        snowGeometry.setAttribute("aSnowShape", new THREE.BufferAttribute(snowShapes, 1));
        snowGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, -70), 260);
        const snowUniforms = {
            time: { value: 0 },
            pixelRatio: { value: profile.dpr },
            visibility: { value: 0.82 },
            windDir: { value: new THREE.Vector2(windField.dirX, windField.dirZ) },
            windStrength: { value: windField.strength },
            gust: { value: windField.gust },
            turbulence: { value: windField.turbulence },
            camXZ: { value: new THREE.Vector2(0, 24) },
            exteriorFactor: { value: 1.0 }
        };
        function updateWindField(time, deltaSeconds) {
            const calmScale = reducedMotion ? 0.25 : 1.0;
            const targetAngle = 0.42 + Math.sin(time * 0.065) * 0.26 + Math.cos(time * 0.031) * 0.14;
            const easeAngle = 1 - Math.exp(-deltaSeconds * 0.55);
            windField.angle += (targetAngle - windField.angle) * easeAngle;
            windField.dirX = Math.cos(windField.angle);
            windField.dirZ = Math.sin(windField.angle);

            windField.gustTimer -= deltaSeconds;
            if (windField.gustTimer <= 0) {
                const wave = Math.sin(time * 0.19) * 0.5 + 0.5;
                windField.gustTarget = reducedMotion ? 0.05 : (wave > 0.58 ? 0.42 + wave * 0.52 : 0.04 + wave * 0.18);
                windField.gustTimer = 2.6 + (Math.sin(time * 1.13) * 0.5 + 0.5) * 3.4;
            }
            const easeGust = 1 - Math.exp(-deltaSeconds * 0.75);
            windField.gust += (windField.gustTarget - windField.gust) * easeGust;
            windField.strength = (0.62 + windField.gust * 0.95) * calmScale;
            windField.turbulence = (0.18 + windField.gust * 0.28) * calmScale;

            const groundAdvSpeed = deltaSeconds * (0.85 + windField.strength * 2.1) * (0.35 + windField.gust * 0.65);
            terrainUniforms.windDir.value.set(windField.dirX, windField.dirZ);
            terrainUniforms.windOffset.value.x += windField.dirX * groundAdvSpeed;
            terrainUniforms.windOffset.value.y += windField.dirZ * groundAdvSpeed;
            const wo = terrainUniforms.windOffset.value;
            wo.x = ((wo.x % 96) + 96) % 96;
            wo.y = ((wo.y % 96) + 96) % 96;
            stepGroundTransport(deltaSeconds);
            terrainUniforms.windStrength.value = windField.strength;
            terrainUniforms.gust.value = windField.gust;
            window.__KNOWME_WIND_DEBUG__ = {
                angleRad: +windField.angle.toFixed(3),
                strength: +windField.strength.toFixed(3),
                gust: +windField.gust.toFixed(3),
                flowVelocity: +groundAdvSpeed.toFixed(4),
                advectionTime: +time.toFixed(2),
                activeGroundMaterial: terrainMaterial.customProgramCacheKey(),
                flowMapSize: flowMapSize,
                flowScales: 3,
                transportThreshold: 0.26,
                transportMap: `${transportW}x${transportH}`,
                depositedPersistent: true,
                iglooShelterEnabled: true,
                branchSnowEnabled: true
            };

            snowUniforms.windDir.value.set(windField.dirX, windField.dirZ);
            snowUniforms.windStrength.value = windField.strength;
            snowUniforms.gust.value = windField.gust;
            snowUniforms.turbulence.value = windField.turbulence;
        }
        const snowMaterial = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms: {
                uTime: snowUniforms.time,
                uPixelRatio: snowUniforms.pixelRatio,
                uVisibility: snowUniforms.visibility,
                uWindDir: snowUniforms.windDir,
                uWindStrength: snowUniforms.windStrength,
                uGust: snowUniforms.gust,
                uTurbulence: snowUniforms.turbulence
            },
            vertexShader: `
                attribute float aSnowSize;
                attribute float aSnowSpeed;
                attribute float aSnowPhase;
                attribute float aSnowShape;
                uniform float uTime;
                uniform float uPixelRatio;
                uniform vec2 uWindDir;
                uniform float uWindStrength;
                uniform float uGust;
                uniform float uTurbulence;
                varying float vSnowAlpha;
                varying float vSnowRotation;
                varying float vSnowShape;
                void main() {
                    vec3 p = position;
                    float travel = mod(uTime * aSnowSpeed + aSnowPhase, 27.0);
                    p.y = 15.0 - travel + position.y * 0.18;
                    /* Height-scaled coherent wind transport + soft cross-turbulence */
                    float heightFactor = mix(0.45, 1.32, clamp(p.y / 14.0, 0.0, 1.0));
                    float localWave = sin(uTime * 0.28 + aSnowPhase * 0.7 + p.z * 0.025 + p.x * 0.02);
                    float localCross = cos(uTime * 0.21 + aSnowPhase * 1.13 + p.x * 0.032);
                    vec2 perpDir = vec2(-uWindDir.y, uWindDir.x);
                    float driftDist = (1.35 + uGust * 1.25) * uWindStrength * heightFactor;
                    float swayAlong = localWave * (0.34 + uTurbulence * 0.45);
                    float swayCross = localCross * (0.28 + uTurbulence * 0.52);
                    vec2 windOffset = uWindDir * (driftDist + swayAlong) + perpDir * swayCross;
                    p.x += windOffset.x;
                    p.z += windOffset.y;
                    p.y += sin(uTime * 0.31 + aSnowPhase + p.x * 0.045) * (0.08 + uTurbulence * 0.06);
                    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                    float depth = max(5.0, -mvPosition.z);
                    gl_PointSize = clamp(aSnowSize * (165.0 / depth) * uPixelRatio, 1.4, 6.2);
                    gl_Position = projectionMatrix * mvPosition;
                    vSnowAlpha = 0.22 + 0.26 * (0.5 + 0.5 * sin(uTime * 1.12 + aSnowPhase));
                    vSnowRotation = aSnowPhase + uTime * (0.11 + aSnowSpeed * 0.10);
                    vSnowShape = aSnowShape;
                }
            `,
            fragmentShader: `
                uniform float uVisibility;
                varying float vSnowAlpha;
                varying float vSnowRotation;
                varying float vSnowShape;
                float snowLine(vec2 p, vec2 a, vec2 b, float width) {
                    vec2 pa = p - a;
                    vec2 ba = b - a;
                    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
                    float d = length(pa - ba * h);
                    return 1.0 - smoothstep(width * 0.72, width * 1.35, d);
                }
                void main() {
                    vec2 p = gl_PointCoord - 0.5;
                    float c = cos(vSnowRotation);
                    float sn = sin(vSnowRotation);
                    p = vec2(p.x * c - p.y * sn, p.x * sn + p.y * c);
                    float mask = 0.0;
                    if (vSnowShape < 0.16) {
                        float grain = 1.0 - smoothstep(0.12, 0.44, length(p));
                        float glint = 1.0 - smoothstep(0.018, 0.075, abs(p.x) * abs(p.y));
                        mask = max(grain, glint * 0.22);
                    } else {
                        float branchCount = vSnowShape < 0.56 ? 1.0 : 3.0;
                        for (int arm = 0; arm < 6; arm++) {
                            float angle = float(arm) * 1.0471975512;
                            float cs = cos(angle);
                            float sn = sin(angle);
                            vec2 q = vec2(p.x * cs + p.y * sn, -p.x * sn + p.y * cs);
                            mask = max(mask, snowLine(q, vec2(0.0), vec2(0.44, 0.0), 0.036));
                            for (int fork = 0; fork < 3; fork++) {
                                if (float(fork) < branchCount) {
                                    float t = 0.16 + float(fork) * 0.115;
                                    float branch = vSnowShape < 0.56 ? 0.075 : 0.095;
                                    vec2 base = vec2(t, 0.0);
                                    mask = max(mask, snowLine(q, base, base + vec2(-branch, branch * 0.88), 0.024));
                                    mask = max(mask, snowLine(q, base, base + vec2(-branch, -branch * 0.88), 0.024));
                                }
                            }
                        }
                        mask = max(mask, 1.0 - smoothstep(0.06, 0.16, length(p)));
                    }
                    float alpha = mask * vSnowAlpha * uVisibility;
                    if (alpha < 0.025) discard;
                    vec3 crystalTint = mix(vec3(0.78, 0.91, 0.98), vec3(0.94, 0.99, 1.0), vSnowShape);
                    gl_FragColor = vec4(crystalTint, alpha);
                    #include <tonemapping_fragment>
                    #include <colorspace_fragment>
                }
            `
        });
        const snowFlakes = new THREE.Points(snowGeometry, snowMaterial);
        snowFlakes.frustumCulled = false;
        scene.add(snowFlakes);

        /* BranchSnowSystem: gust-triggered snow shedding from actual spruce snow-pad positions */
        const branchSnowCap = deviceTier === "mobile" ? 84 : (deviceTier === "tablet" ? 140 : (lowPower ? 160 : 240));
        const bsSeeds = [];
        for (let ti = 0; ti < treeAnchors.length && bsSeeds.length < branchSnowCap * 2; ti += 1) {
            const tr = treeAnchors[ti];
            const arch = treeArchetypes[tr.arch];
            if (!arch || !arch.snowPadList.length) continue;
            const baseY = groundHeight(tr.x, tr.z) - 0.04;
            const rotQ = new THREE.Quaternion().setFromAxisAngle(upAxis, tr.rotation);
            const scaleVec = new THREE.Vector3(tr.scale * tr.widthFactor, tr.scale, tr.scale * tr.widthFactor);
            const stride = Math.max(1, Math.floor(arch.snowPadList.length / 5));
            for (let si = 0; si < arch.snowPadList.length; si += stride) {
                const sp = arch.snowPadList[si];
                const wp = sp.pos.clone().multiply(scaleVec).applyQuaternion(rotQ);
                const wx = tr.x + wp.x;
                const wy = baseY + wp.y + 0.04;
                const wz = tr.z + wp.z;
                bsSeeds.push({ x: wx, y: wy, z: wz, gy: groundHeight(wx, wz) });
            }
        }
        const branchSnowCount = Math.min(branchSnowCap, bsSeeds.length);
        if (branchSnowCount > 0) {
            const bsPos = new Float32Array(branchSnowCount * 3);
            const bsGround = new Float32Array(branchSnowCount);
            const bsMeta = new Float32Array(branchSnowCount * 3);
            for (let i = 0; i < branchSnowCount; i += 1) {
                const s = bsSeeds[(i * 7) % bsSeeds.length];
                bsPos[i * 3] = s.x;
                bsPos[i * 3 + 1] = s.y;
                bsPos[i * 3 + 2] = s.z;
                bsGround[i] = s.gy;
                bsMeta[i * 3] = ((i * 0.6180339887) % 1) * 5.2;
                bsMeta[i * 3 + 1] = 0.72 + ((i * 0.3719) % 1) * 0.55;
                bsMeta[i * 3 + 2] = 0.55 + ((i * 0.2931) % 1) * 0.95;
            }
            const branchSnowGeo = new THREE.BufferGeometry();
            branchSnowGeo.setAttribute("position", new THREE.BufferAttribute(bsPos, 3));
            branchSnowGeo.setAttribute("aGroundY", new THREE.BufferAttribute(bsGround, 1));
            branchSnowGeo.setAttribute("aBsMeta", new THREE.BufferAttribute(bsMeta, 3));
            const branchSnowMat = new THREE.ShaderMaterial({
                transparent: true,
                depthWrite: false,
                uniforms: {
                    uTime: snowUniforms.time,
                    uPixelRatio: snowUniforms.pixelRatio,
                    uVisibility: snowUniforms.visibility,
                    uWindDir: snowUniforms.windDir,
                    uWindStrength: snowUniforms.windStrength,
                    uGust: snowUniforms.gust
                },
                vertexShader: `
                    attribute float aGroundY;
                    attribute vec3 aBsMeta;
                    uniform float uTime;
                    uniform float uPixelRatio;
                    uniform vec2 uWindDir;
                    uniform float uWindStrength;
                    uniform float uGust;
                    varying float vBsAlpha;
                    void main() {
                        float gustMask = smoothstep(0.26, 0.78, uGust);
                        float cycle = 2.8 + aBsMeta.y * 1.4;
                        float age = mod(uTime * (0.85 + uGust * 0.45) + aBsMeta.x, cycle);
                        float fallT = age / cycle;
                        float drop = 0.5 * 2.1 * age * age * aBsMeta.y;
                        float drift = age * (0.65 + uWindStrength * 1.35) * (0.55 + fallT * 0.65);
                        float flutter = sin(uTime * 3.4 + aBsMeta.x * 4.0) * 0.14 * fallT;
                        vec3 p = position;
                        p.x += uWindDir.x * drift - uWindDir.y * flutter;
                        p.z += uWindDir.y * drift + uWindDir.x * flutter;
                        p.y = max(aGroundY + 0.03, p.y - drop);
                        float heightAbove = max(0.0, p.y - aGroundY);
                        float fadeIn = smoothstep(0.0, 0.14, fallT);
                        float fadeOut = 1.0 - smoothstep(0.68, 0.98, fallT);
                        float groundFade = smoothstep(0.03, 0.28, heightAbove);
                        vBsAlpha = gustMask * fadeIn * fadeOut * groundFade * 0.58;
                        vec4 mv = modelViewMatrix * vec4(p, 1.0);
                        gl_Position = projectionMatrix * mv;
                        gl_PointSize = clamp((2.6 + aBsMeta.z * 2.4) * uPixelRatio * (18.0 / max(4.0, -mv.z)), 1.3, 6.4);
                    }
                `,
                fragmentShader: `
                    uniform float uVisibility;
                    varying float vBsAlpha;
                    void main() {
                        float d = length(gl_PointCoord - 0.5);
                        float mask = 1.0 - smoothstep(0.14, 0.48, d);
                        float alpha = mask * vBsAlpha * uVisibility;
                        if (alpha < 0.02) discard;
                        gl_FragColor = vec4(vec3(0.86, 0.95, 1.0), alpha);
                        #include <tonemapping_fragment>
                        #include <colorspace_fragment>
                    }
                `
            });
            const branchSnow = new THREE.Points(branchSnowGeo, branchSnowMat);
            branchSnow.name = "BranchSnowSystem";
            branchSnow.frustumCulled = false;
            worldGraph.trees.add(branchSnow);
        }

        /* SurfaceSnowDrift: ground-hugging translucent snow-powder streams conforming to groundHeight(x, z) */
        const wispCount = isMobile ? 28 : (lowPower ? 54 : 96);
        const wispSegs = 8;
        const wispVerts = wispCount * (wispSegs + 1) * 2;
        const wispPos = new Float32Array(wispVerts * 3);
        const wispUv = new Float32Array(wispVerts * 2);
        const wispMeta = new Float32Array(wispVerts * 4); // phase, speed, layer, widthScale
        const wispAnchor = new Float32Array(wispVerts * 3);
        const wispIdx = [];
        let wv = 0;
        for (let wi = 0; wi < wispCount; wi += 1) {
            const layer = wi < wispCount * 0.34 ? 0 : (wi < wispCount * 0.72 ? 1 : 2);
            const ax = (random() - 0.5) * (layer === 0 ? 28 : layer === 1 ? 46 : 68);
            const az = layer === 0 ? (22 - random() * 34) : (layer === 1 ? (10 - random() * 76) : (-20 - random() * 115));
            const ay = groundHeight(ax, az) + 0.06 + layer * 0.06 + random() * 0.18;
            const wLen = layer === 0 ? (2.8 + random() * 2.4) : (layer === 1 ? (4.4 + random() * 3.4) : (6.5 + random() * 4.5));
            const wHalf = layer === 0 ? (0.18 + random() * 0.18) : (layer === 1 ? (0.28 + random() * 0.24) : (0.42 + random() * 0.30));
            const wPhase = random() * 20.0;
            const wSpeed = (layer === 0 ? 1.15 : (layer === 1 ? 0.92 : 0.68)) + random() * 0.55;
            const baseV = wv;
            for (let s = 0; s <= wispSegs; s += 1) {
                const u = s / wispSegs;
                const xLocal = (u - 0.5) * wLen;
                const yCurve = Math.sin(u * Math.PI * 2.0 + wi * 0.7) * (0.16 + layer * 0.08);
                for (let side = 0; side < 2; side += 1) {
                    const v = side === 0 ? -1.0 : 1.0;
                    const o3 = wv * 3;
                    const o2 = wv * 2;
                    const o4 = wv * 4;
                    wispPos[o3] = xLocal;
                    wispPos[o3 + 1] = yCurve + v * wHalf;
                    wispPos[o3 + 2] = 0;
                    wispUv[o2] = u;
                    wispUv[o2 + 1] = side;
                    wispMeta[o4] = wPhase;
                    wispMeta[o4 + 1] = wSpeed;
                    wispMeta[o4 + 2] = layer;
                    wispMeta[o4 + 3] = wHalf;
                    wispAnchor[o3] = ax;
                    wispAnchor[o3 + 1] = ay;
                    wispAnchor[o3 + 2] = az;
                    wv += 1;
                }
            }
            for (let s = 0; s < wispSegs; s += 1) {
                const a = baseV + s * 2;
                const b = a + 1;
                const c = a + 2;
                const d = a + 3;
                wispIdx.push(a, c, b, b, c, d);
            }
        }
        const wispGeo = new THREE.BufferGeometry();
        wispGeo.setAttribute("position", new THREE.BufferAttribute(wispPos, 3));
        wispGeo.setAttribute("uv", new THREE.BufferAttribute(wispUv, 2));
        wispGeo.setAttribute("aMeta", new THREE.BufferAttribute(wispMeta, 4));
        wispGeo.setAttribute("aAnchor", new THREE.BufferAttribute(wispAnchor, 3));
        wispGeo.setIndex(wispIdx);
        wispGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 4, -60), 220);
        const wispMat = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            uniforms: {
                uTime: snowUniforms.time,
                uWindDir: snowUniforms.windDir,
                uWindStrength: snowUniforms.windStrength,
                uGust: snowUniforms.gust,
                uVisibility: snowUniforms.visibility,
                uCamXZ: snowUniforms.camXZ,
                uExteriorFactor: snowUniforms.exteriorFactor
            },
            vertexShader: `
                attribute vec4 aMeta;
                attribute vec3 aAnchor;
                uniform float uTime;
                uniform vec2 uWindDir;
                uniform float uWindStrength;
                uniform float uGust;
                uniform vec2 uCamXZ;
                uniform float uExteriorFactor;
                varying vec2 vWispUv;
                varying float vWispAlpha;
                varying float vWispLayer;
                void main() {
                    float phase = aMeta.x;
                    float speed = aMeta.y;
                    float layer = aMeta.z;
                    float travelSpan = layer < 0.5 ? 24.0 : (layer < 1.5 ? 34.0 : 46.0);
                    float prog = mod(uTime * speed * (1.9 + uWindStrength * 2.9) + phase * 1.9, travelSpan);
                    float normP = prog / travelSpan;
                    vec2 wrapSize = vec2(44.0, 52.0);
                    vec2 advXZ = aAnchor.xz + uWindDir * (prog - travelSpan * 0.5);
                    vec2 relXZ = mod(advXZ - uCamXZ + wrapSize * 0.5, wrapSize) - wrapSize * 0.5;
                    vec3 center = vec3(uCamXZ.x + relXZ.x, aAnchor.y, uCamXZ.y + relXZ.y);
                    // Keep ribbons cleanly above local terrain height using smooth low hug
                    center.y = max(center.y, 0.16) + 0.06 + sin(normP * 3.1415926) * (0.10 + uGust * 0.14);
                    vec2 perp = vec2(-uWindDir.y, uWindDir.x);
                    vec3 worldPos = center;
                    float acrossOff = (uv.y - 0.5) * 2.0 * aMeta.w;
                    worldPos.xz += uWindDir * position.x + perp * (acrossOff + sin(uv.x * 3.1415926 + uTime * 1.15 + phase) * (0.18 + uGust * 0.26));
                    worldPos.y += sin(uv.x * 4.5 - uTime * 1.25 + phase) * 0.03;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(worldPos, 1.0);
                    vWispUv = uv;
                    vWispLayer = layer;
                    float env = smoothstep(0.0, 0.20, normP) * (1.0 - smoothstep(0.74, 1.0, normP));
                    float layerFade = layer < 0.5 ? 0.56 : (layer < 1.5 ? 0.42 : 0.30);
                    vWispAlpha = env * layerFade * (0.62 + uGust * 0.85) * uExteriorFactor;
                }
            `,
            fragmentShader: `
                uniform float uVisibility;
                varying vec2 vWispUv;
                varying float vWispAlpha;
                varying float vWispLayer;
                void main() {
                    float along = sin(vWispUv.x * 3.1415926);
                    float across = 1.0 - abs(vWispUv.y - 0.5) * 2.0;
                    float mask = pow(max(along, 0.0), 1.45) * pow(max(across, 0.0), 1.85);
                    float alpha = mask * vWispAlpha * uVisibility;
                    if (alpha < 0.008) discard;
                    vec3 wispCol = mix(vec3(0.74, 0.92, 0.98), vec3(0.56, 0.80, 0.90), vWispLayer * 0.38);
                    gl_FragColor = vec4(wispCol, alpha);
                    #include <tonemapping_fragment>
                    #include <colorspace_fragment>
                }
            `
        });
        const windWisps = new THREE.Mesh(wispGeo, wispMat);
        windWisps.name = "WindWispsSystem";
        windWisps.frustumCulled = false;
        windWisps.renderOrder = 3;
        scene.add(windWisps);

        /* Near-field snow crystals are true 3D meshes; a small instanced set keeps the cost bounded. */
        function createSnowCrystalGeometry() {
            const positions = [];
            const indices = [];
            const addPrism = (start, end, radiusA, radiusB) => {
                const direction = end.clone().sub(start);
                const length = direction.length();
                if (length < 0.0001) return;
                direction.normalize();
                const helper = Math.abs(direction.y) < 0.88 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
                const tangent = new THREE.Vector3().crossVectors(direction, helper).normalize();
                const bitangent = new THREE.Vector3().crossVectors(direction, tangent).normalize();
                const startIndex = positions.length / 3;
                const sides = 5;
                for (let ring = 0; ring < 2; ring += 1) {
                    const center = ring === 0 ? start : end;
                    const radius = ring === 0 ? radiusA : radiusB;
                    for (let side = 0; side < sides; side += 1) {
                        const angle = side / sides * Math.PI * 2;
                        const v = center.clone()
                            .addScaledVector(tangent, Math.cos(angle) * radius)
                            .addScaledVector(bitangent, Math.sin(angle) * radius);
                        positions.push(v.x, v.y, v.z);
                    }
                }
                for (let side = 0; side < sides; side += 1) {
                    const next = (side + 1) % sides;
                    indices.push(startIndex + side, startIndex + next, startIndex + sides + side,
                        startIndex + next, startIndex + sides + next, startIndex + sides + side);
                }
            };
            for (let arm = 0; arm < 6; arm += 1) {
                const angle = arm / 6 * Math.PI * 2;
                const axis = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
                const end = axis.clone().multiplyScalar(0.40);
                addPrism(new THREE.Vector3(0, 0, 0), end, 0.016, 0.0045);
                const branchBase = axis.clone().multiplyScalar(0.23);
                for (const sign of [-1, 1]) {
                    const branchAngle = angle + sign * 0.82;
                    const branchTip = branchBase.clone().add(new THREE.Vector3(Math.cos(branchAngle) * 0.14, 0.012, Math.sin(branchAngle) * 0.14));
                    addPrism(branchBase, branchTip, 0.009, 0.003);
                }
            }
            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
            geometry.setIndex(indices);
            geometry.computeVertexNormals();
            return geometry;
        }
        const nearCrystalCount = isMobile ? 7 : (lowPower ? 10 : 14);
        const nearCrystalGeometry = createSnowCrystalGeometry();
        const nearCrystalMaterial = new THREE.MeshPhysicalMaterial({
            color: 0xe7f8ff, roughness: 0.23, metalness: 0.035,
            clearcoat: 0.82, clearcoatRoughness: 0.12,
            transparent: true, opacity: 0.82, depthWrite: false,
            emissive: 0x173f58, emissiveIntensity: 0.16, side: THREE.DoubleSide
        });
        const nearSnowCrystals = new THREE.InstancedMesh(nearCrystalGeometry, nearCrystalMaterial, nearCrystalCount);
        nearSnowCrystals.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        const nearCrystalMotion = [];
        for (let i = 0; i < nearCrystalCount; i += 1) {
            nearCrystalMotion.push({
                x: (random() - 0.5) * 18, y: 2 + random() * 9, z: -12 - random() * 132,
                phase: random() * Math.PI * 2, speed: 0.30 + random() * 0.42,
                scale: 0.42 + random() * 0.52, rotate: random() * Math.PI * 2
            });
        }
        scene.add(nearSnowCrystals);
        const crystalDummy = new THREE.Object3D();
        /* SurfaceDriftSystem: pooled low-altitude snow spindrift skimming across terrain in wind gusts */
        const driftCount = isMobile ? 90 : (lowPower ? 140 : 220);
        const driftPositions = new Float32Array(driftCount * 3);
        const driftPhases = new Float32Array(driftCount);
        const driftSpeeds = new Float32Array(driftCount);
        const driftSizes = new Float32Array(driftCount);
        for (let di = 0; di < driftCount; di += 1) {
            const dx = (random() - 0.5) * 44;
            const dz = -4 - random() * 144;
            driftPositions[di * 3] = dx;
            driftPositions[di * 3 + 1] = groundHeight(dx, dz) + 0.08 + random() * 0.44;
            driftPositions[di * 3 + 2] = dz;
            driftPhases[di] = random() * Math.PI * 2;
            driftSpeeds[di] = 0.35 + random() * 0.65;
            driftSizes[di] = 2.6 + random() * 4.2;
        }
        const driftGeometry = new THREE.BufferGeometry();
        driftGeometry.setAttribute("position", new THREE.BufferAttribute(driftPositions, 3));
        driftGeometry.setAttribute("aDriftPhase", new THREE.BufferAttribute(driftPhases, 1));
        driftGeometry.setAttribute("aDriftSpeed", new THREE.BufferAttribute(driftSpeeds, 1));
        driftGeometry.setAttribute("aDriftSize", new THREE.BufferAttribute(driftSizes, 1));
        const driftMaterial = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms: {
                uTime: snowUniforms.time,
                uPixelRatio: snowUniforms.pixelRatio,
                uVisibility: snowUniforms.visibility,
                uWindDir: snowUniforms.windDir,
                uWindStrength: snowUniforms.windStrength,
                uGust: snowUniforms.gust,
                uCamXZ: snowUniforms.camXZ,
                uExteriorFactor: snowUniforms.exteriorFactor
            },
            vertexShader: `
                attribute float aDriftPhase;
                attribute float aDriftSpeed;
                attribute float aDriftSize;
                uniform float uTime;
                uniform float uPixelRatio;
                uniform vec2 uWindDir;
                uniform float uWindStrength;
                uniform float uGust;
                uniform vec2 uCamXZ;
                uniform float uExteriorFactor;
                varying float vDriftAlpha;
                void main() {
                    vec3 p = position;
                    float cycle = mod(uTime * aDriftSpeed * (0.75 + uWindStrength * 1.35) + aDriftPhase, 12.0);
                    float normCycle = cycle / 12.0;
                    vec2 perp = vec2(-uWindDir.y, uWindDir.x);
                    vec2 wrapSize = vec2(44.0, 52.0);
                    vec2 advXZ = p.xz + uWindDir * (cycle - 6.0) * 1.65 + perp * sin(uTime * 0.42 + aDriftPhase * 1.7) * (0.35 + uGust * 0.45);
                    vec2 relXZ = mod(advXZ - uCamXZ + wrapSize * 0.5, wrapSize) - wrapSize * 0.5;
                    p.xz = uCamXZ + relXZ;
                    p.y += sin(normCycle * 3.1415926) * (0.12 + uGust * 0.22);
                    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
                    float depth = max(3.5, -mvPosition.z);
                    gl_PointSize = clamp(aDriftSize * (175.0 / depth) * uPixelRatio, 2.0, 10.5);
                    gl_Position = projectionMatrix * mvPosition;
                    float fadeEnv = smoothstep(0.0, 0.18, normCycle) * (1.0 - smoothstep(0.76, 1.0, normCycle));
                    vDriftAlpha = fadeEnv * (0.28 + uGust * 0.36) * uExteriorFactor;
                }
            `,
            fragmentShader: `
                uniform float uVisibility;
                varying float vDriftAlpha;
                void main() {
                    vec2 p = gl_PointCoord - 0.5;
                    float mask = 1.0 - smoothstep(0.08, 0.48, length(p));
                    float alpha = mask * vDriftAlpha * uVisibility;
                    if (alpha < 0.015) discard;
                    gl_FragColor = vec4(vec3(0.72, 0.90, 0.97), alpha);
                    #include <tonemapping_fragment>
                    #include <colorspace_fragment>
                }
            `
        });
        const surfaceDrift = new THREE.Points(driftGeometry, driftMaterial);
        surfaceDrift.name = "SurfaceDriftSystem";
        surfaceDrift.frustumCulled = false;
        scene.add(surfaceDrift);

        function updateNearSnowCrystals(time) {
            const wx = windField.dirX;
            const wz = windField.dirZ;
            const ws = windField.strength;
            const wg = windField.gust;
            const wt = windField.turbulence;
            for (let i = 0; i < nearCrystalMotion.length; i += 1) {
                const flake = nearCrystalMotion[i];
                const wave = Math.sin(time * 0.30 + flake.phase + flake.z * 0.022);
                const cross = Math.cos(time * 0.22 + flake.phase + flake.x * 0.028);
                const along = (0.72 + wg * 0.95) * ws + wave * (0.18 + wt * 0.25);
                const driftX = wx * along - wz * cross * (0.14 + wt * 0.20);
                const driftZ = wz * along + wx * cross * (0.14 + wt * 0.20);
                const fall = (time * flake.speed + flake.phase * 1.7) % 11.5;
                crystalDummy.position.set(flake.x + driftX, 0.48 + ((flake.y - fall + 11.5) % 11.5), flake.z + driftZ);
                crystalDummy.rotation.set(
                    Math.sin(time * 0.46 + flake.phase) * (0.24 + wg * 0.22),
                    flake.rotate + time * (0.18 + ws * 0.16),
                    Math.cos(time * 0.34 + flake.phase) * (0.28 + wg * 0.18)
                );
                crystalDummy.scale.setScalar(flake.scale);
                crystalDummy.updateMatrix();
                nearSnowCrystals.setMatrixAt(i, crystalDummy.matrix);
            }
            nearSnowCrystals.instanceMatrix.needsUpdate = true;
        }

        /* Scroll progress maps to one continuous camera path through this one world. */
        const worldChapters = Array.from(document.querySelectorAll("main > section"));
        const houseEyeY = finalClearing.position.y + 1.88;
        const houseSignLookY = finalClearing.position.y + 2.65;
        const insideCameraZ = isMobile ? -141.78 : -141.95;
        const cameraWaypoints = [
            { position: [0, 6.8, 24], target: [0, 1.4, 3] },
            { position: [5.8, 6.5, -3], target: [0, 1.4, -24] },
            { position: [-5.2, 7.0, -29], target: [0, 1.5, -50] },
            { position: [4.8, 6.1, -54], target: [0, 1.4, -76] },
            { position: [-4.1, 5.9, -79], target: [0, 1.25, -100] },
            { position: [3.6, 6.1, -103], target: [0, 1.35, -124] },
            { position: [0.8, finalClearing.position.y + 1.92, -133.2], target: [0.8, finalClearing.position.y + 2.15, -145.8] },
            { position: [0.8, houseEyeY, insideCameraZ], target: [0.8, houseSignLookY, -147.8] },
            { position: [0.8, houseEyeY + 0.05, insideCameraZ - 0.25], target: [0.8, houseSignLookY + 0.12, -147.6] },
            { position: [0, 6.8, 24], target: [0, 1.4, 3] }
        ];
        const houseEntryCameraCurve = new THREE.CubicBezierCurve3(
            new THREE.Vector3(...cameraWaypoints[6].position),
            new THREE.Vector3(0.8, finalClearing.position.y + 1.82, -137.4),
            new THREE.Vector3(0.8, houseEyeY, isMobile ? -141.05 : -141.25),
            new THREE.Vector3(...cameraWaypoints[7].position)
        );
        const houseEntryLookCurve = new THREE.CubicBezierCurve3(
            new THREE.Vector3(...cameraWaypoints[6].target),
            new THREE.Vector3(0.8, finalClearing.position.y + 2.12, -144.2),
            new THREE.Vector3(0.8, houseSignLookY - 0.08, -146.9),
            new THREE.Vector3(...cameraWaypoints[7].target)
        );
        const houseToHomeCameraCurve = new THREE.CubicBezierCurve3(
            new THREE.Vector3(...cameraWaypoints[8].position),
            new THREE.Vector3(0.8, houseEyeY, isMobile ? -141.05 : -141.25),
            new THREE.Vector3(0.8, finalClearing.position.y + 1.95, -136.8),
            new THREE.Vector3(0.0, 6.8, 24.0)
        );
        const houseToHomeLookCurve = new THREE.CubicBezierCurve3(
            new THREE.Vector3(...cameraWaypoints[8].target),
            new THREE.Vector3(0.8, houseSignLookY - 0.08, -146.9),
            new THREE.Vector3(0.8, 2.08, -136.85),
            new THREE.Vector3(0.0, 1.4, 3.0)
        );
        /* WebGL text panels: section copy is rasterized once to CanvasTexture and placed as planes in this world. */
        const panelEntries = [];
        const panelWidth = isMobile ? 960 : 1280;
        const panelHeight = isMobile ? 615 : 820;
        const getPanelHeight = index => index === 5 ? (isMobile ? 1360 : 1320) : panelHeight;
        const panelRaycaster = new THREE.Raycaster();
        const panelNdc = new THREE.Vector2();
        let panelRefreshTimer = 0;

        function panelText(node) {
            return node ? String(node.innerText || node.textContent || "").replace(/\s+/g, " ").trim() : "";
        }
        function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
            const words = String(text || "").split(/\s+/).filter(Boolean);
            const lines = [];
            let line = "";
            for (const word of words) {
                const next = line ? `${line} ${word}` : word;
                if (ctx.measureText(next).width > maxWidth && line) {
                    lines.push(line);
                    line = word;
                } else {
                    line = next;
                }
            }
            if (line) lines.push(line);
            if (lines.length > maxLines) {
                lines.length = maxLines;
                let last = lines[maxLines - 1];
                while (last.length > 2 && ctx.measureText(`${last}…`).width > maxWidth) {
                    last = last.slice(0, -1);
                }
                lines[maxLines - 1] = `${last.trimEnd()}…`;
            }
            lines.forEach((value, index) => ctx.fillText(value, x, y + index * lineHeight));
            return lines.length;
        }
        function roundedPanel(ctx, x, y, w, h, radius) {
            const r = Math.min(radius, w * 0.5, h * 0.5);
            ctx.beginPath();
            ctx.moveTo(x + r, y);
            ctx.arcTo(x + w, y, x + w, y + h, r);
            ctx.arcTo(x + w, y + h, x, y + h, r);
            ctx.arcTo(x, y + h, x, y, r);
            ctx.arcTo(x, y, x + w, y, r);
            ctx.closePath();
        }
        function collectPanelData(section, index) {
            const titleNode = section.querySelector(".hero-text h1, h2");
            const title = panelText(titleNode) || section.id.toUpperCase();
            const badge = panelText(section.querySelector(".hero-badge, .section-badge")) || "KNOWME STUDIO";
            const description = panelText(section.querySelector(".hero-text p, .section-description"));
            let cards = [];
            const cardSelector = index === 1 ? ".service-card"
                : index === 2 ? ".advantage-card"
                    : index === 3 ? ".project-card"
                        : index === 4 ? ".price-card"
                            : index === 5 ? ".faq-item" : index === 6 ? ".contact-info" : "";
            if (cardSelector) {
                cards = [...section.querySelectorAll(cardSelector)].map((card, cardIndex) => {
                    const heading = card.querySelector("h3, h4, summary, .price-title, strong");
                    const copy = card.querySelector("p, .price-description, .live-project-description, li");
                    const link = card.querySelector("a[href]");
                    const details = card.matches("details") ? card : null;
                    const extra = [];
                    if (index === 4) {
                        const priceFrom = panelText(card.querySelector(".price-from"));
                        const priceValue = panelText(card.querySelector(".price strong"));
                        const features = [...card.querySelectorAll(".price-features li")].map(panelText).filter(Boolean);
                        if (priceFrom || priceValue) extra.push([priceFrom, priceValue].filter(Boolean).join(" "));
                        if (features.length) extra.push(features.join(" · "));
                    }
                    if (index === 3) {
                        const tech = [...card.querySelectorAll(".live-project-tech span")].map(panelText).filter(Boolean);
                        if (tech.length) extra.push(tech.join(" · "));
                    }
                    const bodyText = [panelText(copy), ...extra].filter(Boolean).join("  |  ");
                    const isLiveProject = index === 3 && card.classList.contains("project-card-live");
                    return {
                        title: panelText(heading) || `ITEM ${cardIndex + 1}`,
                        text: bodyText || panelText(card).replace(panelText(heading), "").slice(0, 260),
                        href: isLiveProject ? "https://knowme-studio.netlify.app/" : (link && link.getAttribute("href") !== "#" ? link.getAttribute("href") : ""),
                        isLiveProject,
                        details,
                        detailsOpen: Boolean(details && details.open),
                        element: card
                    };
                });
            }
            if (index === 6) {
                const contact = section.querySelector(".contact-info");
                const links = contact ? [...contact.querySelectorAll("a")].map(link => ({
                    title: panelText(link), text: link.href.includes("telegram") ? "TELEGRAM" : link.href.includes("wa.me") ? "WHATSAPP" : "CONTACT",
                    href: link.href
                })) : [];
                cards = links.slice(0, 3);
                if (!cards.length) cards = [{ title: "CONTACT", text: "Use the contact form to send a project request." }];
            }
            return { title, badge, description, cards, index };
        }
        const panelUiLabels = {
            en: { discuss: "DISCUSS PROJECT  →", explore: "EXPLORE  →", send: "SEND A MESSAGE  →", top: "BACK TO TOP  ↑", scroll: "SCROLL TO EXPLORE  ↓" },
            ru: { discuss: "ОБСУДИТЬ ПРОЕКТ  →", explore: "ПОДРОБНЕЕ  →", send: "ОТПРАВИТЬ  →", top: "НАВЕРХ  ↑", scroll: "ЛИСТАЙТЕ ВНИЗ  ↓" },
            hy: { discuss: "ՔՆՆԱՐԿԵԼ ՆԱԽԱԳԻԾԸ  →", explore: "ԴԻՏԵԼ  →", send: "ՈՒՂԱՐԿԵԼ  →", top: "ՎԵՐԵՎ  ↑", scroll: "ՈԼՈՐԵՔ ՆԵՐՔԵՎ  ↓" }
        };
        function drawWorldPanel(entry) {
            const { ctx, canvas } = entry;
            const ui = panelUiLabels[currentLanguage] || panelUiLabels.en;
            const data = collectPanelData(entry.section, entry.index);
            entry.data = data;
            entry.hitZones = [];
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            const panelGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
            panelGradient.addColorStop(0, "rgba(4,16,30,0.72)");
            panelGradient.addColorStop(0.52, "rgba(3,12,24,0.64)");
            panelGradient.addColorStop(1, "rgba(6,24,42,0.74)");
            roundedPanel(ctx, 18, 18, canvas.width - 36, canvas.height - 36, 30);
            ctx.fillStyle = panelGradient;
            ctx.fill();
            ctx.lineWidth = 2.4;
            ctx.strokeStyle = "rgba(94,220,248,0.74)";
            ctx.stroke();
            const topGlow = ctx.createLinearGradient(100, 20, canvas.width - 100, 20);
            topGlow.addColorStop(0, "rgba(255,67,91,0)");
            topGlow.addColorStop(0.25, "rgba(255,67,91,0.82)");
            topGlow.addColorStop(0.56, "rgba(65,220,255,0.9)");
            topGlow.addColorStop(1, "rgba(65,220,255,0)");
            ctx.fillStyle = topGlow;
            ctx.fillRect(80, 19, canvas.width - 160, 3);

            ctx.textAlign = "left";
            ctx.fillStyle = "#ff7187";
            ctx.font = "700 18px 'Segoe UI', Arial, sans-serif";
            ctx.fillText(`KNOWME / WORLD / 0${entry.index + 1}`, 62, 79);
            ctx.fillStyle = "#88eaff";
            ctx.font = "600 18px 'Segoe UI', Arial, sans-serif";
            ctx.fillText(data.badge.toUpperCase().slice(0, 58), 62, 119);

            ctx.fillStyle = "#f5fbff";
            ctx.font = "700 44px 'Segoe UI', Arial, sans-serif";
            const titleLines = wrapCanvasText(ctx, data.title, 62, 184, canvas.width - 124, 51, 3);
            const titleBottom = 184 + Math.max(1, titleLines) * 51;
            ctx.fillStyle = "#c6d9e5";
            ctx.font = "400 22px 'Segoe UI', Arial, sans-serif";
            const descLines = wrapCanvasText(ctx, data.description, 64, titleBottom + 16, canvas.width - 132, 31, 3);
            const cardsTop = Math.max(318, titleBottom + descLines * 31 + 58);

            if (entry.index === 0) {
                entry.maxScrollY = 0;
                entry.scrollY = 0;
                const buttonLabels = [...entry.section.querySelectorAll(".hero-buttons a")].slice(0, 3).map(button => ({
                    label: panelText(button),
                    href: button.getAttribute("href") || "#contact",
                    kind: "nav"
                }));
                const buttonWidth = 250;
                const gap = 24;
                const total = buttonLabels.length * buttonWidth + Math.max(0, buttonLabels.length - 1) * gap;
                const startX = (canvas.width - total) / 2;
                buttonLabels.forEach((action, i) => {
                    const x = startX + i * (buttonWidth + gap);
                    const y = Math.min(670, cardsTop + 40);
                    const buttonHovered = entry.hoveredKind === "nav" && entry.hoveredSlot === i;
                    roundedPanel(ctx, x, y, buttonWidth, 68, 18);
                    ctx.shadowColor = buttonHovered ? "rgba(75,229,255,0.86)" : (i === 0 ? "rgba(255,45,70,0.34)" : "rgba(35,205,238,0.18)");
                    ctx.shadowBlur = buttonHovered ? 26 : 10;
                    ctx.fillStyle = i === 0
                        ? (buttonHovered ? "rgba(255,48,72,0.99)" : "rgba(221,33,57,0.94)")
                        : i === 2 ? (buttonHovered ? "rgba(61,228,255,0.98)" : "rgba(27,194,224,0.90)")
                            : (buttonHovered ? "rgba(13,53,73,0.98)" : "rgba(7,24,40,0.88)");
                    ctx.fill();
                    ctx.shadowBlur = 0;
                    ctx.strokeStyle = buttonHovered ? "rgba(177,249,255,1)" : (i === 0 ? "rgba(255,120,133,0.95)" : "rgba(92,214,244,0.70)");
                    ctx.lineWidth = buttonHovered ? 2.6 : 1.5;
                    ctx.stroke();
                    ctx.fillStyle = i === 2 ? "#031824" : "#f4fbff";
                    ctx.font = "700 20px 'Segoe UI', Arial, sans-serif";
                    ctx.textAlign = "center";
                    ctx.fillText(action.label.slice(0, 23), x + buttonWidth / 2, y + 43);
                    ctx.font = "800 24px 'Segoe UI', Arial, sans-serif";
                    ctx.fillText("›", x + buttonWidth - 24, y + 43);
                    entry.hitZones.push({ x, y, w: buttonWidth, h: 68, action: { ...action, slot: i } });
                });
            } else {
                const count = Math.min(data.cards.length, entry.index === 5 ? 6 : 6);
                const cols = entry.index === 5 ? 2 : count <= 2 ? 2 : count <= 4 ? 2 : 3;
                const rows = Math.max(1, Math.ceil(count / cols));
                const gap = 18;
                const cardW = (canvas.width - 124 - gap * (cols - 1)) / cols;
                const viewportBottom = entry.index === 6 ? canvas.height - 130 : canvas.height - 62;
                const viewportH = Math.max(120, viewportBottom - cardsTop);
                const maxCardH = (viewportH - gap * (rows - 1)) / rows;
                const desiredCardHeight = entry.index === 5 ? 252 : entry.index === 4 ? 232 : entry.index === 3 ? 210 : 190;
                const minCardH = entry.index === 5 ? 210 : entry.index === 4 ? 190 : 164;
                const cardH = Math.max(minCardH, Math.min(desiredCardHeight, maxCardH));
                const contentH = rows * cardH + Math.max(0, rows - 1) * gap;
                entry.maxScrollY = Math.max(0, Math.ceil(contentH - viewportH));
                entry.scrollY = Math.max(0, Math.min(entry.scrollY || 0, entry.maxScrollY));
                const scrollOffset = entry.scrollY;
                ctx.save();
                ctx.beginPath();
                ctx.rect(52, cardsTop - 6, canvas.width - 104, viewportH + 12);
                ctx.clip();
                for (let i = 0; i < count; i += 1) {
                    const card = data.cards[i];
                    const col = i % cols;
                    const row = Math.floor(i / cols);
                    const x = 62 + col * (cardW + gap);
                    const y = cardsTop + row * (cardH + gap) - scrollOffset;
                    const cardHovered = entry.hoveredKind === (entry.index === 5 ? "faq" : "link") && entry.hoveredSlot === i;
                    roundedPanel(ctx, x, y, cardW, cardH, 18);
                    ctx.fillStyle = cardHovered ? "rgba(10,42,66,0.78)" : "rgba(6,26,44,0.58)";
                    ctx.shadowColor = cardHovered ? "rgba(75,224,255,0.68)" : "transparent";
                    ctx.shadowBlur = cardHovered ? 20 : 0;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                    ctx.strokeStyle = cardHovered ? "rgba(125,239,255,0.98)" : (i % 2 ? "rgba(255,76,100,0.58)" : "rgba(80,211,244,0.62)");
                    ctx.lineWidth = cardHovered ? 2.6 : 1.5;
                    ctx.stroke();
                    ctx.fillStyle = i % 2 ? "#ff7588" : "#53e3ff";
                    ctx.fillRect(x + 18, y + 16, 34, 3);
                    ctx.textAlign = "left";
                    ctx.fillStyle = "#f4fbff";
                    ctx.font = entry.index === 5 ? "700 20px 'Segoe UI', Arial, sans-serif" : "700 22px 'Segoe UI', Arial, sans-serif";
                    const headingLines = wrapCanvasText(ctx, card.title, x + 18, y + 57, cardW - (entry.index === 5 ? 82 : 36), 25, 2);
                    if (card.isLiveProject) {
                        const liveHovered = entry.hoveredKind === "link" && entry.hoveredSlot === "live";
                        const liveWidth = 82;
                        const liveHeight = 29;
                        const headingWidth = ctx.measureText(card.title).width;
                        const liveX = Math.min(x + cardW - liveWidth - 16, x + 22 + headingWidth + 14);
                        const liveY = y + 28;
                        roundedPanel(ctx, liveX, liveY, liveWidth, liveHeight, 14);
                        ctx.shadowColor = liveHovered ? "rgba(76,255,183,0.9)" : "rgba(55,245,170,0.30)";
                        ctx.shadowBlur = liveHovered ? 20 : 7;
                        ctx.fillStyle = liveHovered ? "rgba(7,132,83,0.99)" : "rgba(5,91,61,0.94)";
                        ctx.fill();
                        ctx.shadowBlur = 0;
                        ctx.strokeStyle = liveHovered ? "rgba(166,255,220,1)" : "rgba(78,245,177,0.90)";
                        ctx.lineWidth = liveHovered ? 2.2 : 1.4;
                        ctx.stroke();
                        ctx.beginPath();
                        ctx.arc(liveX + 15, liveY + liveHeight / 2, 3.2, 0, Math.PI * 2);
                        ctx.fillStyle = "#42f0a8";
                        ctx.fill();
                        ctx.shadowColor = "rgba(55,245,170,0.7)";
                        ctx.shadowBlur = 7;
                        ctx.fill();
                        ctx.shadowBlur = 0;
                        ctx.fillStyle = "#e2fff3";
                        ctx.font = "800 13px 'Segoe UI', Arial, sans-serif";
                        ctx.textAlign = "left";
                        ctx.fillText("LIVE", liveX + 27, liveY + 19);
                        entry.hitZones.push({
                            x: liveX, y: liveY, w: liveWidth, h: liveHeight,
                            action: { kind: "link", href: "https://knowme-studio.netlify.app/", slot: "live" }
                        });
                    }
                    ctx.fillStyle = "#d1e3ed";
                    ctx.font = entry.index === 5 ? "400 15px 'Segoe UI', Arial, sans-serif" : "400 16px 'Segoe UI', Arial, sans-serif";
                    const bodyY = y + 57 + headingLines * 25 + 8;
                    const bodyAvailable = Math.max(22, y + cardH - 42 - bodyY);
                    if (entry.index === 5) {
                        const iconX = x + cardW - 32;
                        const iconY = y + 30;
                        if (card.detailsOpen) {
                            const answerBoxY = bodyY - 7;
                            const answerBoxH = cardH - (answerBoxY - y) - 18;
                            roundedPanel(ctx, x + 12, answerBoxY, cardW - 24, answerBoxH, 12);
                            ctx.fillStyle = "rgba(4,25,40,0.62)";
                            ctx.fill();
                            ctx.strokeStyle = "rgba(89,221,248,0.20)";
                            ctx.lineWidth = 1;
                            ctx.stroke();
                            ctx.fillStyle = "#e3f5fb";
                            ctx.font = "400 15px 'Segoe UI', Arial, sans-serif";
                            const answerY = answerBoxY + 25;
                            const answerLines = Math.max(1, Math.min(4, Math.floor((answerBoxH - 26) / 20)));
                            wrapCanvasText(ctx, card.text, x + 26, answerY, cardW - 52, 20, answerLines);
                        } else {
                            ctx.fillStyle = "#b6cbd7";
                            ctx.font = "400 14px 'Segoe UI', Arial, sans-serif";
                            const preview = card.text.length > 118 ? `${card.text.slice(0, 115).trimEnd()}…` : card.text;
                            wrapCanvasText(ctx, preview, x + 18, bodyY + 2, cardW - 52, 19, 2);
                        }
                        ctx.beginPath();
                        ctx.arc(iconX, iconY, 15, 0, Math.PI * 2);
                        ctx.fillStyle = card.detailsOpen ? "rgba(255,66,91,0.30)" : "rgba(40,202,232,0.22)";
                        ctx.fill();
                        ctx.lineWidth = 1.6;
                        ctx.strokeStyle = card.detailsOpen ? "rgba(255,103,124,0.98)" : "rgba(111,232,255,0.96)";
                        ctx.stroke();
                        ctx.fillStyle = card.detailsOpen ? "#ff9cab" : "#a4f1ff";
                        ctx.font = "800 22px 'Segoe UI', Arial, sans-serif";
                        ctx.textAlign = "center";
                        ctx.fillText(card.detailsOpen ? "−" : "+", iconX, iconY + 8);
                        ctx.textAlign = "left";
                    } else {
                        const bodyLines = entry.index === 4 ? 5 : entry.index === 3 ? 4 : 3;
                        wrapCanvasText(ctx, card.text, x + 18, bodyY, cardW - 36, 21, bodyLines);
                    }
                    if (entry.index !== 5 && (card.href || card.details || entry.index === 4 || entry.index === 6)) {
                        ctx.fillStyle = "#7deaff";
                        ctx.font = "700 14px 'Segoe UI', Arial, sans-serif";
                        ctx.fillText(entry.index === 4 ? ui.discuss : ui.explore, x + 18, y + cardH - 16);
                    }
                    if (card.href || card.details || entry.index === 4 || entry.index === 6) {
                        const visTop = Math.max(cardsTop, y);
                        const visBot = Math.min(viewportBottom, y + cardH);
                        if (visBot > visTop + 8) {
                            entry.hitZones.push({ x, y: visTop, w: cardW, h: visBot - visTop, action: { kind: entry.index === 5 ? "faq" : "link", details: card.details, href: card.href || "#contact", slot: i } });
                        }
                    }
                }
                ctx.restore();
                if (entry.maxScrollY > 0) {
                    const trackX = canvas.width - 42;
                    const trackW = 5;
                    const thumbH = Math.max(36, viewportH * (viewportH / contentH));
                    const thumbY = cardsTop + (viewportH - thumbH) * (scrollOffset / entry.maxScrollY);
                    roundedPanel(ctx, trackX, cardsTop, trackW, viewportH, 3);
                    ctx.fillStyle = "rgba(88,214,244,0.18)";
                    ctx.fill();
                    roundedPanel(ctx, trackX, thumbY, trackW, thumbH, 3);
                    ctx.fillStyle = "rgba(110,234,255,0.78)";
                    ctx.fill();
                }
                if (entry.index === 6) {
                    const formY = canvas.height - 112;
                    const formX = canvas.width - 390;
                    const sendHovered = entry.hoveredKind === "form" && entry.hoveredSlot === "send";
                    roundedPanel(ctx, formX, formY, 300, 62, 16);
                    ctx.shadowColor = sendHovered ? "rgba(255,89,108,0.94)" : "rgba(224,39,59,0.30)";
                    ctx.shadowBlur = sendHovered ? 25 : 9;
                    ctx.fillStyle = sendHovered ? "rgba(255,50,72,0.99)" : "rgba(224,39,59,0.92)";
                    ctx.fill();
                    ctx.shadowBlur = 0;
                    ctx.fillStyle = "#fff";
                    ctx.font = "700 20px 'Segoe UI', Arial, sans-serif";
                    ctx.textAlign = "center";
                    ctx.fillText(ui.send, formX + 150, formY + 39);
                    entry.hitZones.push({ x: formX, y: formY, w: 300, h: 62, action: { kind: "form", href: "#contact", slot: "send" } });

                    const homeX = 62;
                    roundedPanel(ctx, homeX, formY, 230, 62, 16);
                    ctx.fillStyle = "rgba(5,25,41,0.72)";
                    ctx.fill();
                    ctx.strokeStyle = "rgba(87,217,245,0.72)";
                    ctx.stroke();
                    ctx.fillStyle = "#dff9ff";
                    ctx.fillText(ui.top, homeX + 115, formY + 39);
                    entry.hitZones.push({ x: homeX, y: formY, w: 230, h: 62, action: { kind: "nav", href: "#home", slot: "back" } });
                }
            }

            ctx.textAlign = "right";
            ctx.fillStyle = "rgba(145,224,244,0.86)";
            ctx.font = "600 15px 'Segoe UI', Arial, sans-serif";
            ctx.fillText(ui.scroll, canvas.width - 62, canvas.height - 35);
            entry.texture.needsUpdate = true;
        }

        function createWorldPanel(section, index) {
            const canvas = document.createElement("canvas");
            canvas.width = panelWidth;
            canvas.height = getPanelHeight(index);
            const texture = new THREE.CanvasTexture(canvas);
            texture.colorSpace = THREE.SRGBColorSpace;
            texture.generateMipmaps = true;
            texture.minFilter = THREE.LinearMipmapLinearFilter;
            texture.magFilter = THREE.LinearFilter;
            texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), isMobile ? 1 : 2);
            resourceTexture.push(texture);

            const material = new THREE.MeshBasicMaterial({
                map: texture,
                transparent: true,
                opacity: 0,
                side: THREE.DoubleSide,
                depthWrite: false,
                toneMapped: false
            });
            const from = cameraWaypoints[index];
            const cameraPoint = new THREE.Vector3(...from.position);
            const targetPoint = new THREE.Vector3(...from.target);
            const forward = targetPoint.clone().sub(cameraPoint);
            forward.y = 0;
            forward.normalize();
            const cameraRight = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();
            const side = index % 2 === 0 ? -1 : 1;
            const viewportAspect = window.innerWidth / Math.max(1, window.innerHeight);
            const isPortraitView = viewportAspect < 0.95;
            const baseWidth = index === 0
                ? (isMobile ? 4.88 : 7.25)
                : index === 1
                    ? (isMobile ? 4.82 : 7.15)
                    : index === 5
                        ? (isMobile ? 4.35 : 6.5)
                        : index === 6
                            ? (isMobile ? 4.45 : (deviceTier === "tablet" ? 5.45 : 6.10))
                            : (isMobile ? 4.35 : 6.4);
            const screenWidth = isPortraitView ? Math.min(baseWidth, Math.max(3.35, viewportAspect * 8.2)) : baseWidth;
            const screenHeight = screenWidth * (canvas.height / panelWidth);
            /* Panel 6 sits clearly LEFT and FORWARD of the igloo vestibule (z≈-139.26) so zero clipping or entrance obstruction occurs. */
            const distance = index === 6
                ? (isPortraitView ? 4.35 : (isMobile ? 4.55 : (deviceTier === "tablet" ? 4.70 : 4.85)))
                : index === 0
                    ? (isPortraitView ? 8.1 : (isMobile ? 7.1 : 8.2))
                    : index === 1
                        ? (isPortraitView ? 8.2 : (isMobile ? 7.2 : 8.3))
                        : (isPortraitView ? 8.2 : (isMobile ? 7.2 : 8.4));
            const lateral = index === 6
                ? (isPortraitView ? -0.55 : (isMobile ? -2.65 : (deviceTier === "tablet" ? -3.45 : -4.25)))
                : index === 0
                    ? (isPortraitView ? 0 : (isMobile ? -0.68 : -0.92))
                    : index === 1
                        ? (isPortraitView ? 0 : (isMobile ? 0.72 : 0.96))
                        : (isPortraitView ? 0 : side * (isMobile ? 0.85 : 1.15));
            const anchor = cameraPoint.clone().addScaledVector(forward, distance).addScaledVector(cameraRight, lateral);
            const root = new THREE.Group();
            const panelBaseLift = index === 6 ? 2.02 : index === 0 ? 3.05 : index === 1 ? 3.18 : 2.28;
            root.position.set(anchor.x, groundHeight(anchor.x, anchor.z) + panelBaseLift, anchor.z);
            const towardCamera = cameraPoint.clone().sub(anchor);
            towardCamera.y = 0;
            towardCamera.normalize();
            const yawOffset = isPortraitView ? (index === 6 ? 0.08 : 0) : (index === 6 ? 0.20 : -side * 0.10);
            root.rotation.set(-0.032, Math.atan2(towardCamera.x, towardCamera.z) + yawOffset, 0);

            const screenCenterY = screenHeight * 0.5;
            /* Crisp frosted glass backing without blurry transmission render-target pass. */
            const backingMaterial = new THREE.MeshPhysicalMaterial({
                color: 0x072638, roughness: 0.14, metalness: 0.28,
                clearcoat: 1.0, clearcoatRoughness: 0.08,
                emissive: 0x0c4e6b, emissiveIntensity: 0.24,
                transparent: true, opacity: 0.42,
                depthWrite: false, side: THREE.DoubleSide
            });
            const backing = new THREE.Mesh(
                new THREE.PlaneGeometry(screenWidth + 0.16, screenHeight + 0.16), backingMaterial
            );
            backing.position.set(0, screenCenterY, -0.055);
            backing.renderOrder = 3;
            root.add(backing);
            const geometry = new THREE.PlaneGeometry(screenWidth, screenHeight);
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(0, screenCenterY, 0.022);
            mesh.renderOrder = 5;
            mesh.userData.panelIndex = index;
            root.add(mesh);

            /* Four tiny emissive corner anchors make the panel read as a floating HUD, not a floor kiosk. */
            const supportMaterial = new THREE.MeshStandardMaterial({
                color: 0x48c9e5, roughness: 0.26, metalness: 0.24,
                emissive: 0x0c7895, emissiveIntensity: 0.36,
                transparent: true, opacity: 0.58, depthWrite: false
            });
            const cornerAnchors = new THREE.InstancedMesh(
                new THREE.BoxGeometry(0.10, 0.10, 0.045), supportMaterial, 4
            );
            const cornerX = screenWidth * 0.5 - 0.10;
            const cornerY = screenHeight * 0.5 - 0.10;
            [[-cornerX, -cornerY], [cornerX, -cornerY], [-cornerX, cornerY], [cornerX, cornerY]].forEach(([x, y], anchorIndex) => {
                dummy.position.set(x, screenCenterY + y, 0.03);
                dummy.scale.set(1, 1, 1);
                dummy.updateMatrix();
                cornerAnchors.setMatrixAt(anchorIndex, dummy.matrix);
            });
            cornerAnchors.instanceMatrix.setUsage(THREE.StaticDrawUsage);
            cornerAnchors.renderOrder = 6;
            root.add(cornerAnchors);
            scene.add(root);

            const entry = {
                section, index, canvas, ctx: canvas.getContext("2d"), texture, material, mesh, root,
                backing, cornerAnchors, backingMaterial, supportMaterial,
                baseY: root.position.y, baseScale: root.scale.clone(), hoverScale: 1, scrollY: 0, maxScrollY: 0, hitZones: [], data: null,
                hoveredKind: "", hoveredSlot: null, lastTapToken: ""
            };
            drawWorldPanel(entry);
            return entry;
        }
        worldChapters.forEach((section, index) => panelEntries.push(createWorldPanel(section, index)));
        const panelObserver = new MutationObserver(() => {
            if (panelRefreshTimer) window.clearTimeout(panelRefreshTimer);
            panelRefreshTimer = window.setTimeout(() => {
                panelEntries.forEach(drawWorldPanel);
                panelRefreshTimer = 0;
            }, 120);
        });
        panelObserver.observe(document.querySelector("main"), {
            subtree: true,
            childList: true,
            characterData: true
        });

        function measureScroll() {
            const probe = window.scrollY + window.innerHeight * 0.46;
            let activeIndex = 0;
            for (let i = 0; i < worldChapters.length; i += 1) {
                if (worldChapters[i].offsetTop <= probe) activeIndex = i;
                else break;
            }
            const activeChapter = worldChapters[activeIndex] || null;
            const start = activeChapter ? activeChapter.offsetTop : 0;
            const next = worldChapters[activeIndex + 1];
            const end = next ? next.offsetTop : document.documentElement.scrollHeight;
            let localProgress;
            if (activeIndex === worldChapters.length - 1) {
                const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
                localProgress = clamp01((window.scrollY - start) / Math.max(1, maxScroll - start));
                targetRouteStage = Math.min(cameraWaypoints.length - 1, activeIndex + localProgress * 3);
            } else {
                localProgress = clamp01((probe - start) / Math.max(1, end - start));
                targetRouteStage = Math.min(cameraWaypoints.length - 1, activeIndex + localProgress);
            }
            worldChapters.forEach(chapter => {
                chapter.classList.toggle("world-chapter-active", chapter === activeChapter);
            });
            if (activeChapter && activeChapter.id !== "contact") {
                const contactSection = document.getElementById("contact");
                if (contactSection) contactSection.classList.remove("world-form-open");
            }
        }
        function onScroll() {
            pointerNeedsWorldUpdate = pointerEnabled;
            measureScroll();
            if (homeReturnScrollTriggered && targetRouteStage < 8.78) {
                window.clearTimeout(homeReturnScrollTimer);
                homeReturnScrollTimer = 0;
                homeReturnScrollTriggered = false;
            }
            if (targetRouteStage < 8.50) {
                document.body.classList.remove("world-home-return");
            }
            if (window.scrollY < 120 && routeStage < 0.5) {
                homeReturnScrollTriggered = false;
            }
        }
        let hoveredPanelEntry = null;
        let hoveredPanelKey = "";
        function clearPanelHover() {
            if (hoveredPanelEntry) {
                hoveredPanelEntry.hoveredKind = "";
                hoveredPanelEntry.hoveredSlot = null;
                drawWorldPanel(hoveredPanelEntry);
                hoveredPanelEntry = null;
                hoveredPanelKey = "";
            }
            if (!isMobile) document.body.style.cursor = "";
        }
        function updatePanelHover(event) {
            if (isMobile || event.pointerType === "touch") return;
            if (event.target && event.target.closest && event.target.closest("header, .contact-container, a, button, input, select, textarea, form")) {
                clearPanelHover();
                return;
            }
            panelNdc.set((event.clientX / Math.max(1, window.innerWidth)) * 2 - 1, 1 - (event.clientY / Math.max(1, window.innerHeight)) * 2);
            panelRaycaster.setFromCamera(panelNdc, camera);
            const activePanels = panelEntries.filter(entry => entry.material.opacity > 0.52).map(entry => entry.mesh);
            const intersections = panelRaycaster.intersectObjects(activePanels, false);
            if (!intersections.length || !intersections[0].uv) {
                clearPanelHover();
                return;
            }
            const hit = intersections[0];
            const entry = panelEntries[hit.object.userData.panelIndex];
            if (!entry) { clearPanelHover(); return; }
            const px = hit.uv.x * panelWidth;
            const py = (1 - hit.uv.y) * entry.canvas.height;
            const zone = entry.hitZones.find(area => px >= area.x && px <= area.x + area.w && py >= area.y && py <= area.y + area.h);
            if (!zone) { clearPanelHover(); return; }
            const action = zone.action || {};
            const kind = action.kind || "";
            const slot = action.slot ?? null;
            const key = `${entry.index}:${kind}:${slot ?? Math.round(zone.x)}:${Math.round(zone.y)}`;
            if (hoveredPanelEntry === entry && hoveredPanelKey === key) return;
            clearPanelHover();
            hoveredPanelEntry = entry;
            hoveredPanelKey = key;
            entry.hoveredKind = kind;
            entry.hoveredSlot = slot;
            drawWorldPanel(entry);
            document.body.style.cursor = "pointer";
        }
        function onPointerMove(event) {
            const nativeControl = event.target && event.target.closest
                ? event.target.closest("header, a, button, input, select, textarea, form, .contact-container")
                : null;
            if (nativeControl) {
                pointerEnabled = false;
                pointerActiveTarget = 0;
                pointerNeedsWorldUpdate = false;
                clearPanelHover();
                return;
            }
            pointerTarget.x = clamp01(event.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
            pointerTarget.y = 1 - clamp01(event.clientY / Math.max(1, window.innerHeight)) * 2;
            pointerEnabled = true;
            pointerNeedsWorldUpdate = true;
            pointerActiveTarget = 1;
            updatePanelHover(event);
            if (hoveredPanelEntry) pointerActiveTarget = 0;
        }
        function onPointerLeave() {
            pointerEnabled = false;
            pointerActiveTarget = 0;
            pointerNeedsWorldUpdate = false;
            clearPanelHover();
        }
        function onPointerOut(event) {
            if (!event.relatedTarget) onPointerLeave();
        }
        let touchSnowScroll = 0;
        function onTouchTerrain(event) {
            if (!event.touches || !event.touches.length) return;
            const nativeControl = event.target && event.target.closest
                ? event.target.closest("header, a, button, input, select, textarea, form, .contact-container")
                : null;
            if (nativeControl) {
                onPointerLeave();
                return;
            }
            const t = event.touches[0];
            if (event.type === "touchstart") touchSnowScroll = window.scrollY;
            if (Math.abs(window.scrollY - touchSnowScroll) > 4) {
                pointerActiveTarget = 0;
                return;
            }
            pointerTarget.x = clamp01(t.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
            pointerTarget.y = 1 - clamp01(t.clientY / Math.max(1, window.innerHeight)) * 2;
            pointerEnabled = true;
            pointerNeedsWorldUpdate = true;
            pointerActiveTarget = 1;
        }
        const pointerRaycaster = new THREE.Raycaster();
        pointerRaycaster.firstHitOnly = true;
        function onWorldPanelClick(event) {
            if (event.target && event.target.closest && event.target.closest("a, button, input, select, textarea, form")) return;
            panelNdc.set((event.clientX / Math.max(1, window.innerWidth)) * 2 - 1, 1 - (event.clientY / Math.max(1, window.innerHeight)) * 2);
            panelRaycaster.setFromCamera(panelNdc, camera);
            const activePanels = panelEntries.filter(entry => entry.material.opacity > 0.58).map(entry => entry.mesh);
            const intersections = panelRaycaster.intersectObjects(activePanels, false);
            if (!intersections.length) return;
            const hit = intersections[0];
            const entry = panelEntries[hit.object.userData.panelIndex];
            if (!entry || !hit.uv) return;
            const px = hit.uv.x * panelWidth;
            const py = (1 - hit.uv.y) * entry.canvas.height;
            const zone = entry.hitZones.find(area => px >= area.x && px <= area.x + area.w && py >= area.y && py <= area.y + area.h);
            if (!zone) return;
            const action = zone.action;
            const tapKind = action.kind || "link";
            const tapSlot = action.slot ?? null;
            const tapToken = `${entry.index}:${tapKind}:${tapSlot ?? "tap"}:${Math.round(performance.now())}`;
            entry.hoveredKind = tapKind;
            entry.hoveredSlot = tapSlot;
            entry.lastTapToken = tapToken;
            drawWorldPanel(entry);
            window.setTimeout(() => {
                if (entry.lastTapToken !== tapToken) return;
                entry.hoveredKind = "";
                entry.hoveredSlot = null;
                drawWorldPanel(entry);
            }, 190);
            if (action.kind === "faq" && action.details) {
                action.details.open = !action.details.open;
                drawWorldPanel(entry);
                return;
            }
            if (action.kind === "form") {
                const contact = document.querySelector("#contact");
                if (contact) contact.classList.add("world-form-open");
                const form = document.querySelector("#contact form");
                const firstField = form && form.querySelector('input[name="name"]');
                if (firstField) firstField.focus({ preventScroll: true });
                return;
            }
            if (action.href) {
                if (action.href.startsWith("#")) {
                    const destination = document.querySelector(action.href);
                    if (destination) destination.scrollIntoView({ behavior: "smooth", block: "start" });
                } else {
                    const originalLink = entry.section.querySelector(`a[href="${CSS.escape(action.href)}"]`);
                    if (originalLink) originalLink.click();
                    else window.open(action.href, "_blank", "noopener,noreferrer");
                }
            }
        }
        function onWorldPanelWheel(event) {
            if (isMobile || !experienceStarted) return;
            if (event.target && event.target.closest && event.target.closest("header, .contact-container, form, textarea, select")) return;
            panelNdc.set((event.clientX / Math.max(1, window.innerWidth)) * 2 - 1, 1 - (event.clientY / Math.max(1, window.innerHeight)) * 2);
            panelRaycaster.setFromCamera(panelNdc, camera);
            const activePanels = panelEntries.filter(entry => entry.material.opacity > 0.52 && entry.maxScrollY > 0).map(entry => entry.mesh);
            if (!activePanels.length) return;
            const intersections = panelRaycaster.intersectObjects(activePanels, false);
            if (!intersections.length) return;
            const entry = panelEntries[intersections[0].object.userData.panelIndex];
            if (!entry || entry.maxScrollY <= 0) return;
            const delta = event.deltaY;
            const canScrollDown = delta > 0 && entry.scrollY < entry.maxScrollY - 1;
            const canScrollUp = delta < 0 && entry.scrollY > 1;
            if (!canScrollDown && !canScrollUp) return;
            event.preventDefault();
            entry.scrollY = Math.max(0, Math.min(entry.maxScrollY, entry.scrollY + delta * 0.72));
            drawWorldPanel(entry);
        }
        function onResize() {
            const width = Math.max(1, window.innerWidth);
            const height = Math.max(1, window.innerHeight);
            camera.aspect = width / height;
            camera.fov = width <= 560 ? 66 : width <= 820 ? 60 : 53;
            camera.updateProjectionMatrix();
            profile.dpr = Math.min(profile.dpr, window.devicePixelRatio || 1, profile.maxDpr);
            renderer.setPixelRatio(profile.dpr);
            renderer.setSize(width, height, false);
            measureScroll();
        }

        const navigationEntry = performance.getEntriesByType("navigation")[0];
        if (navigationEntry && navigationEntry.type !== "back_forward") {
            if ("scrollRestoration" in history) history.scrollRestoration = "manual";
            window.scrollTo(0, 0);
        }
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("pointermove", onPointerMove, { passive: true });
        window.addEventListener("pointerout", onPointerOut, { passive: true });
        window.addEventListener("touchstart", onTouchTerrain, { passive: true });
        window.addEventListener("touchmove", onTouchTerrain, { passive: true });
        window.addEventListener("touchend", onPointerLeave, { passive: true });
        window.addEventListener("pointerdown", onWorldPanelClick, { passive: true });
        window.addEventListener("wheel", onWorldPanelWheel, { passive: false });
        window.addEventListener("resize", onResize, { passive: true });
        measureScroll();

        function updateWorld(time, deltaSeconds) {
            const frameEase = 1 - Math.exp(-deltaSeconds * (isMobile ? 6.6 : 8.0));
            pointer.lerp(pointerTarget, frameEase);
            pointerStrength = mix(pointerStrength, pointerActiveTarget, 1 - Math.exp(-deltaSeconds * 7.2));
            const cameraEase = isMobile ? 0.92 : 1.42;
            routeStage = mix(routeStage, targetRouteStage, 1 - Math.exp(-deltaSeconds * cameraEase));

            const pointerScale = 1 - smooth(6.0, 8.8, routeStage) * 0.92;
            if (routeStage >= 8) {
                const returnT = smooth(8.0, 9.0, routeStage);
                const cameraPoint = houseToHomeCameraCurve.getPoint(returnT);
                const lookPoint = houseToHomeLookCurve.getPoint(returnT);
                camera.position.set(
                    cameraPoint.x + pointer.x * 0.10 * pointerScale,
                    cameraPoint.y + pointer.y * 0.055 * pointerScale,
                    cameraPoint.z
                );
                camera.lookAt(
                    lookPoint.x + pointer.x * 0.032 * pointerScale,
                    lookPoint.y + pointer.y * 0.018 * pointerScale,
                    lookPoint.z
                );
            } else if (routeStage >= 7) {
                /* A full intermediate stage is reserved inside the shelter so fast scrolls do not skip it. */
                const interiorT = smooth(7.0, 8.0, routeStage);
                const inside = cameraWaypoints[7];
                const insideLook = cameraWaypoints[8];
                camera.position.set(
                    mix(inside.position[0], insideLook.position[0], interiorT) + pointer.x * 0.025 * pointerScale,
                    mix(inside.position[1], insideLook.position[1], interiorT) + pointer.y * 0.018 * pointerScale,
                    mix(inside.position[2], insideLook.position[2], interiorT)
                );
                camera.lookAt(
                    mix(inside.target[0], insideLook.target[0], interiorT) + pointer.x * 0.018 * pointerScale,
                    mix(inside.target[1], insideLook.target[1], interiorT) + pointer.y * 0.012 * pointerScale,
                    mix(inside.target[2], insideLook.target[2], interiorT)
                );
            } else if (routeStage >= 6) {
                const entryT = smooth(6.0, 7.0, routeStage);
                const cameraPoint = houseEntryCameraCurve.getPoint(entryT);
                const lookPoint = houseEntryLookCurve.getPoint(entryT);
                camera.position.set(
                    cameraPoint.x + pointer.x * 0.08 * pointerScale,
                    cameraPoint.y + pointer.y * 0.045 * pointerScale,
                    cameraPoint.z
                );
                camera.lookAt(
                    lookPoint.x + pointer.x * 0.025 * pointerScale,
                    lookPoint.y + pointer.y * 0.015 * pointerScale,
                    lookPoint.z
                );
            } else {
                const stageIndex = Math.min(6, Math.floor(routeStage));
                const stageT = clamp01(routeStage - stageIndex);
                const easedStage = stageT * stageT * (3 - 2 * stageT);
                const from = cameraWaypoints[stageIndex];
                const to = cameraWaypoints[stageIndex + 1];
                camera.position.set(
                    mix(from.position[0], to.position[0], easedStage) + pointer.x * 0.14,
                    mix(from.position[1], to.position[1], easedStage) + pointer.y * 0.075,
                    mix(from.position[2], to.position[2], easedStage)
                );
                camera.lookAt(
                    mix(from.target[0], to.target[0], easedStage) + pointer.x * 0.045,
                    mix(from.target[1], to.target[1], easedStage) + pointer.y * 0.025,
                    mix(from.target[2], to.target[2], easedStage)
                );
            }

            const pointerStillMoving = pointer.distanceToSquared(pointerTarget) > 0.00022;
            if (pointerEnabled && pointerStillMoving) pointerNeedsWorldUpdate = true;
            const routeMovedForRay = Math.abs(routeStage - lastTerrainRaycastStage) > 0.045;
            const raycastDue = lastTerrainRaycastAt < 0 || (time - lastTerrainRaycastAt) > (isMobile ? 0.10 : 0.045);
            if (pointerEnabled && (pointerNeedsWorldUpdate || routeMovedForRay) && raycastDue) {
                camera.updateMatrixWorld();
                pointerRaycaster.setFromCamera(pointer, camera);
                const terrainHits = pointerRaycaster.intersectObject(terrain, false);
                if (terrainHits.length && !hoveredPanelEntry && routeStage < 6.3) {
                    const localHit = terrainHits[0].point;
                    const tx = localHit.x - terrain.position.x;
                    const tz = localHit.z - terrain.position.z;
                    terrainUniforms.pointerXZ.value.set(tx, tz);
                    pointerActiveTarget = 1;
                    const stepDist = Math.hypot(tx - lastFootprintWorld.x, tz - lastFootprintWorld.y);
                    if (stepDist >= 0.86) {
                        const prevX = lastFootprintWorld.x > 9000 ? tx : lastFootprintWorld.x;
                        const prevZ = lastFootprintWorld.y > 9000 ? tz - 0.1 : lastFootprintWorld.y;
                        const angle = Math.atan2(tz - prevZ, tx - prevX);
                        const ox = -Math.sin(angle) * 0.24 * footprintSide;
                        const oz = Math.cos(angle) * 0.24 * footprintSide;
                        footprintBuffer[footprintWriteIndex].set(tx + ox, tz + oz, angle, footprintSide * (isMobile ? 0.72 : 1.0));
                        footprintWriteIndex = (footprintWriteIndex + 1) % MAX_FOOTPRINTS;
                        footprintSide = -footprintSide;
                        lastFootprintWorld.set(tx, tz);
                    }
                } else {
                    pointerActiveTarget = 0;
                }
                pointerNeedsWorldUpdate = false;
                lastTerrainRaycastAt = time;
                lastTerrainRaycastStage = routeStage;
            }
            terrainUniforms.time.value = time;
            terrainUniforms.pointerStrength.value = pointerStrength * (isMobile ? 0.36 : 0.84);
            updateWindField(time, deltaSeconds);
            snowUniforms.camXZ.value.set(camera.position.x, camera.position.z);
            snowUniforms.exteriorFactor.value = 1.0 - smooth(6.45, 7.05, routeStage) * (1.0 - smooth(7.95, 8.55, routeStage));
            snowUniforms.time.value = time;
            snowUniforms.pixelRatio.value = profile.dpr;
            snowUniforms.visibility.value = (isMobile ? 0.52 : 0.68) + Math.sin(time * 0.16) * 0.03;
            updateNearSnowCrystals(time);

            const networkBlend = smooth(2.25, 3.15, routeStage);
            globeGroup.scale.setScalar(0.12 + smooth(3.1, 4.2, routeStage) * 0.92);
            globeWire.material.opacity = 0.06 + networkBlend * 0.46;
            globeCore.material.opacity = 0.025 + networkBlend * 0.10;
            networkLinesMaterial.opacity = 0.06 + networkBlend * 0.33;
            globeGroup.rotation.y = time * 0.025;

            neuralGroup.scale.setScalar(0.28 + networkBlend * 0.86);
            neuralGroup.rotation.y = Math.sin(time * 0.17) * 0.035;
            neuralUniforms.time.value = time;
            neuralUniforms.pointer.value.copy(pointer);
            neuralUniforms.pointerStrength.value = pointerStrength * (isMobile ? 0.35 : 0.8);
            neuralUniforms.activation.value = networkBlend;
            neuralUniforms.pixelRatio.value = profile.dpr;
            neuralLinkMaterial.opacity = 0.05 + networkBlend * 0.24;

            const returnHomeBlend = smooth(8.55, 8.98, routeStage);
            const houseEntryBlend = smooth(6.18, 6.92, routeStage) * (1 - smooth(8.02, 8.48, routeStage));
            if (routeStage >= 8.995 && !homeReturnScrollTriggered) {
                homeReturnScrollTriggered = true;
                homeReturnScrollTimer = window.setTimeout(() => {
                    /* At this point the camera is exactly at Home; reset scroll without a second animated page jump. */
                    const root = document.documentElement;
                    const previousBehavior = root.style.scrollBehavior;
                    homeReturnScrollTriggered = false;
                    root.style.scrollBehavior = "auto";
                    window.scrollTo(0, 0);
                    root.style.scrollBehavior = previousBehavior;
                    routeStage = 0;
                    targetRouteStage = 0;
                    measureScroll();
                    document.body.classList.remove("world-house-entry", "world-home-return");
                    homeReturnScrollTriggered = false;
                    homeReturnScrollTimer = 0;
                }, 420);
            }
            document.body.classList.toggle("world-house-entry", routeStage > 6.32 && routeStage < 8.56);
            document.body.classList.toggle("world-home-return", routeStage >= 8.56);
            const veilBlend = smooth(8.36, 8.55, routeStage) * (1 - smooth(8.72, 8.96, routeStage));
            travelVeil.style.opacity = String(0.46 * veilBlend);

            const safeRouteStage = Number.isFinite(routeStage) ? Math.max(0, Math.min(cameraWaypoints.length - 1, routeStage)) : 0;
            const insideIglooHide = smooth(6.28, 6.62, safeRouteStage) * (1 - smooth(8.46, 8.76, safeRouteStage));
            panelEntries.forEach((entry, index) => {
                if (entry.root.parent !== scene) scene.add(entry.root);
                const distance = Math.abs(safeRouteStage - index);
                let visibility = 1 - smooth(0.45, 1.12, distance);
                if (index === 0) visibility = Math.max(visibility, returnHomeBlend);
                else visibility *= (1 - returnHomeBlend * 0.98);
                /* Panel 6 remains fully visible at waypoint 6.0 and fades smoothly only as we enter the doorway. */
                if (index === 6) visibility = Math.max(visibility, 1 - smooth(0.45, 1.05, Math.abs(safeRouteStage - 6))) * (1 - smooth(6.14, 6.46, safeRouteStage));
                visibility *= (1 - insideIglooHide);
                visibility = Number.isFinite(visibility) ? clamp01(visibility) : 0;
                const isShown = visibility > 0.012;
                entry.material.opacity = visibility;
                entry.backingMaterial.opacity = visibility * 0.46;
                entry.supportMaterial.opacity = visibility * 0.78;
                entry.backingMaterial.emissiveIntensity = entry.hoveredKind ? 0.42 : 0.24;
                entry.supportMaterial.emissiveIntensity = entry.hoveredKind ? 0.42 : 0.24;
                entry.root.visible = isShown;
                entry.mesh.visible = isShown;
                if (entry.backing) entry.backing.visible = isShown;
                if (entry.cornerAnchors) entry.cornerAnchors.visible = isShown;
                const targetHoverScale = (isShown && entry.hoveredKind) ? 1.028 : 1;
                entry.hoverScale = mix(entry.hoverScale || 1, targetHoverScale, 1 - Math.exp(-deltaSeconds * 7.5));
                entry.root.position.y = entry.baseY + Math.sin(time * 0.42 + index * 0.9) * 0.045 - (1 - visibility) * 0.16;
                entry.root.scale.copy(entry.baseScale).multiplyScalar(entry.hoverScale * (0.97 + visibility * 0.03));
            });

            finalClearing.rotation.y = 0;
            signWordmarkMat.emissiveIntensity = 0.40 + Math.sin(time * 1.05) * 0.04;
            signTrimMat.emissiveIntensity = 0.20 + Math.sin(time * 1.25 + 0.7) * 0.03;
            /* Articulated monitor swivel/tilt (within mechanical limits) & throttled animated KNOWME AI dashboards */
            if (!reducedMotion && houseEntryBlend > 0.20) {
                monAnimAccum += deltaSeconds;
                const dashInterval = isMobile ? 0.32 : 0.16;
                if (monAnimAccum >= dashInterval) {
                    monAnimAccum = 0;
                    for (let di = 0; di < monitorDashboards.length; di += 1) {
                        drawMonitorDashboard(monitorDashboards[di], time);
                    }
                }
                let hoveredMonIdx = -1;
                if (pointerEnabled && typeof pointerTarget !== "undefined") {
                    monitorRaycaster.setFromCamera(pointerTarget, camera);
                    const hits = monitorRaycaster.intersectObjects(monitorHitMeshes, false);
                    if (hits.length > 0 && hits[0].object.userData && typeof hits[0].object.userData.monitorIndex === "number") {
                        hoveredMonIdx = hits[0].object.userData.monitorIndex;
                    }
                }
                const damp = 1 - Math.exp(-deltaSeconds * 5.2);
                for (let ri = 0; ri < monitorRigs.length; ri += 1) {
                    const rig = monitorRigs[ri];
                    const isActive = (ri === hoveredMonIdx);
                    /* Mechanical limits: yaw +/- 5.7 deg (0.10 rad), pitch +/- 3.4 deg (0.06 rad) */
                    const targetYaw = isActive
                        ? THREE.MathUtils.clamp((pointerTarget.x - (ri === 0 ? -0.35 : 0.35)) * 0.24, -0.10, 0.10)
                        : Math.sin(time * 0.35 + ri * 1.6) * 0.006;
                    const targetPitch = isActive
                        ? THREE.MathUtils.clamp(-pointerTarget.y * 0.08, -0.06, 0.06)
                        : 0;
                    rig.curYaw = mix(rig.curYaw, targetYaw, damp);
                    rig.curPitch = mix(rig.curPitch, targetPitch, damp);
                    rig.pivot.rotation.y = rig.curYaw;
                    rig.pivot.rotation.x = rig.curPitch;
                }
            } else if (monitorRigs.length > 0) {
                const damp = 1 - Math.exp(-deltaSeconds * 4.5);
                for (let ri = 0; ri < monitorRigs.length; ri += 1) {
                    const rig = monitorRigs[ri];
                    rig.curYaw = mix(rig.curYaw, 0, damp);
                    rig.curPitch = mix(rig.curPitch, 0, damp);
                    rig.pivot.rotation.y = rig.curYaw;
                    rig.pivot.rotation.x = rig.curPitch;
                }
            }
            nnOuterGroup.rotation.y = time * 0.15;
            nnOuterGroup.rotation.x = Math.sin(time * 0.18) * 0.05;
            nnMidGroup.rotation.y = -time * 0.22;
            nnMidGroup.rotation.z = Math.cos(time * 0.14) * 0.08;
            hologramCore.scale.setScalar(1 + Math.sin(time * 1.25) * 0.055);
            holoRingA.rotation.z = time * 0.22;
            holoRingB.rotation.z = -time * 0.28;
            const pulseArr = nnPulseGeo.attributes.position.array;
            for (let pi = 0; pi < nnPulseMeta.length; pi += 1) {
                const m = nnPulseMeta[pi];
                m.u += deltaSeconds * m.speed;
                if (m.u >= 1) {
                    m.u -= 1;
                    const prev = m.from;
                    m.from = m.to;
                    const nbrs = nnAdj[m.from] || [];
                    const choices = nbrs.filter(n => n !== prev);
                    m.to = choices.length ? choices[(pi + Math.floor(time * 3)) % choices.length] : (nbrs[0] ?? 0);
                }
                const a = nnNodes[m.from];
                const b = nnNodes[m.to];
                for (let tr = 0; tr < nnTrailLen; tr += 1) {
                    const ut = Math.max(0, m.u - tr * 0.09);
                    const base = (pi * nnTrailLen + tr) * 3;
                    pulseArr[base] = a.x + (b.x - a.x) * ut;
                    pulseArr[base + 1] = a.y + (b.y - a.y) * ut;
                    pulseArr[base + 2] = a.z + (b.z - a.z) * ut;
                }
            }
            nnPulseGeo.attributes.position.needsUpdate = true;
            for (let fi = 0; fi < pcFanRotors.length; fi += 1) {
                pcFanRotors[fi].rotation.z = time * (fi % 2 === 0 ? 7.4 : -6.8);
            }
            warmInterior.intensity = (isMobile ? 8 : 13) + Math.sin(time * 0.8) * 0.5;
            auroraLight.intensity = 0.72 + Math.sin(time * 0.24) * 0.14;
            if (houseEntryBlend > 0.01) {
                cyanRimLight.intensity = (isMobile ? 4.2 : 6.4) + houseEntryBlend * 3.0;
                warmInterior.intensity += houseEntryBlend * 2.2;
            } else {
                cyanRimLight.intensity = isMobile ? 3.5 : 5.0;
            }
        }

        let severeSlowFrames = 0;
        function adjustQuality(frameDuration) {
            const targetFrameTime = 1000 / profile.fps;
            if (frameDuration > targetFrameTime * 1.18) {
                slowFrameCount += 1;
                smoothFrameCount = 0;
            } else if (frameDuration < targetFrameTime * 0.84) {
                smoothFrameCount += 1;
                slowFrameCount = Math.max(0, slowFrameCount - 1);
            } else {
                smoothFrameCount = 0;
                slowFrameCount = Math.max(0, slowFrameCount - 1);
            }

            if (slowFrameCount >= 18 && profile.dpr > profile.minDpr) {
                profile.dpr = Math.max(profile.minDpr, profile.dpr - 0.10);
                renderer.setPixelRatio(profile.dpr);
                renderer.setSize(window.innerWidth, window.innerHeight, false);
                slowFrameCount = 0;
            } else if (smoothFrameCount >= 240 && profile.dpr < profile.maxDpr) {
                profile.dpr = Math.min(profile.maxDpr, profile.dpr + 0.04);
                renderer.setPixelRatio(profile.dpr);
                renderer.setSize(window.innerWidth, window.innerHeight, false);
                smoothFrameCount = 0;
            }

            if (profile.dpr <= profile.minDpr + 0.01 && frameDuration > targetFrameTime * 1.85) {
                severeSlowFrames += 1;
                if (severeSlowFrames >= 90) {
                    severeSlowFrames = 0;
                    if (renderer.shadowMap.enabled) {
                        renderer.shadowMap.enabled = false;
                        cap.runtimeDowngrade = "shadows-disabled";
                    } else if (profile.fps > 24) {
                        profile.fps = Math.max(24, profile.fps - 8);
                        cap.runtimeDowngrade = `fps-capped-${profile.fps}`;
                    } else if (typeof snowUniforms !== "undefined" && snowUniforms.visibility.value > 0.45) {
                        snowUniforms.visibility.value = Math.max(0.45, snowUniforms.visibility.value - 0.2);
                        cap.runtimeDowngrade = "snow-density-reduced";
                    }
                    window.__KNOWME_CAPABILITY__ = cap;
                }
            } else if (frameDuration < targetFrameTime * 1.35) {
                severeSlowFrames = Math.max(0, severeSlowFrames - 2);
            }
        }

        function animate(timestamp) {
            if (disposed || !pageVisible) return;
            const targetFrameTime = 1000 / profile.fps;
            if (timestamp - lastRenderTime < targetFrameTime) {
                animationFrame = window.requestAnimationFrame(animate);
                return;
            }
            const delta = lastRenderTime ? Math.min(50, timestamp - lastRenderTime) : targetFrameTime;
            lastRenderTime = timestamp;
            const deltaSeconds = Math.min(0.05, delta / 1000);
            const time = (performance.now() - journeyStartTime) / 1000;
            updateWorld(time, deltaSeconds);
            renderer.render(scene, camera);
            adjustQuality(delta);
            animationFrame = window.requestAnimationFrame(animate);
        }

        function startAnimation() {
            if (disposed || !pageVisible || !experienceStarted || animationFrame) return;
            lastRenderTime = 0;
            animationFrame = window.requestAnimationFrame(animate);
        }
        function stopAnimation() {
            if (!animationFrame) return;
            window.cancelAnimationFrame(animationFrame);
            animationFrame = 0;
        }
        sceneStartCallback = startAnimation;

        const onVisibilityChange = () => {
            pageVisible = !document.hidden;
            if (pageVisible) startAnimation();
            else stopAnimation();
        };
        function disposeScene() {
            if (disposed) return;
            disposed = true;
            stopAnimation();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerout", onPointerOut);
            window.removeEventListener("touchstart", onTouchTerrain);
            window.removeEventListener("touchmove", onTouchTerrain);
            window.removeEventListener("touchend", onPointerLeave);
            window.removeEventListener("pointerdown", onWorldPanelClick);
            window.removeEventListener("wheel", onWorldPanelWheel);
            window.removeEventListener("resize", onResize);
            document.removeEventListener("visibilitychange", onVisibilityChange);
            if (panelRefreshTimer) window.clearTimeout(panelRefreshTimer);
            if (homeReturnScrollTimer) window.clearTimeout(homeReturnScrollTimer);
            panelObserver.disconnect();
            if (travelVeil && travelVeil.isConnected) travelVeil.remove();
            const geometries = new Set();
            const materials = new Set();
            scene.traverse(object => {
                if (object.geometry) geometries.add(object.geometry);
                if (object.material) {
                    const list = Array.isArray(object.material) ? object.material : [object.material];
                    list.forEach(material => materials.add(material));
                }
            });
            geometries.forEach(geometry => geometry.dispose());
            materials.forEach(material => material.dispose());
            resourceTexture.forEach(texture => texture.dispose());
            renderer.dispose();
        }

        document.addEventListener("visibilitychange", onVisibilityChange);
        window.addEventListener("pagehide", disposeScene, { once: true });
        window.addEventListener("pageshow", event => {
            if (event.persisted && !disposed) {
                pageVisible = !document.hidden;
                if (pageVisible) startAnimation();
            }
        });

        /* Commit the WebGL presentation only after geometry and staged texture loading have settled. */
        updateGateProgress(88, "Finishing crystal materials and scene layout…");
        if (loadingManager.itemsTotal === 0 || loadingManager.itemsLoaded >= loadingManager.itemsTotal) {
            loadingFinished = true;
        } else {
            await Promise.race([
                assetsReady,
                new Promise(resolve => window.setTimeout(resolve, 8200))
            ]);
        }
        if (!loadingFinished && loadingManager.itemsLoaded >= loadingManager.itemsTotal) loadingFinished = true;
        document.body.classList.remove("has-knowme-fallback");
        document.body.classList.add("has-knowme-scene");
        canvas.hidden = false;
        renderer.render(scene, camera);
        enableGate("ENTER KNOWME WORLD", "World ready. Press Enter to start the scroll journey.");
    }

    void initKnowmeScrollJourney().catch(error => {
        console.error("KNOWME 3D scene initialization failed; restoring the normal website layout.", error);
        document.body.classList.remove("has-knowme-scene", "world-house-entry", "world-home-return");
        document.body.classList.add("has-knowme-fallback");
        const failedCanvas = document.getElementById("knowme-journey-canvas");
        if (failedCanvas) {
            failedCanvas.hidden = true;
            failedCanvas.remove();
        }
        const failedVeil = document.getElementById("knowme-travel-veil");
        if (failedVeil) failedVeil.remove();
        const failedGate = document.getElementById("knowme-experience-gate");
        if (failedGate) {
            if (typeof failedGate.knowmeEnableFallback === "function") failedGate.knowmeEnableFallback();
            else {
                const gateStatus = failedGate.querySelector(".knowme-gate-status");
                const gateButton = failedGate.querySelector(".knowme-gate-enter");
                if (gateStatus) gateStatus.textContent = "3D could not start on this device. The regular website is ready.";
                if (gateButton) { gateButton.disabled = false; gateButton.dataset.forceOpen = "1"; gateButton.textContent = "OPEN WEBSITE"; }
                failedGate.classList.add("is-ready");
            }
            const gateButton = failedGate.querySelector(".knowme-gate-enter");
            if (gateButton) gateButton.dataset.forceOpen = "1";
        }
        /* Reveal the site's native content and controls if a GPU/browser error occurs. */
        document.querySelectorAll("main > section").forEach(section => {
            section.classList.remove("world-chapter-active");
        });
    });

});
