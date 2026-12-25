import type { Article } from '../types.ts';

/**
 * How to sit down to a game of Hokm on Baziche: free, in the browser, with friends or AI.
 *
 * Primary keyword: "play Hokm online" / «بازی حکم آنلاین». The angle is getting to a table -
 * the rules are the game's own page on Baziche, and an article on them is still to come. Every
 * Baziche setting stated (2 to 4 players, to 7 or 13, live and turn-based, AI seats) is from
 * the site's own catalogue as read on 10 December 2026.
 */
export const article: Article = {
    slug: 'play-hokm-online',
    tags: ['baziche', 'games', 'hokm'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Play Hokm Online Free on Baziche: Live, Turn-Based or vs AI',
            summary: 'Play Hokm online for free on Baziche, in your browser: invite friends, sit as '
                + 'partners, play live or turn-based, or fill the empty seats with AI players.'
        },
        fa: {
            title: 'بازی حکم آنلاین رایگان در بازیچه: با دوستان، زنده یا نوبتی',
            summary: 'در بازیچه حکم را رایگان و در مرورگر بازی کنید: دوستانتان را دعوت کنید، یار هم شوید، '
                + 'زنده یا نوبتی بازی کنید یا صندلی‌های خالی را با هوش مصنوعی پر کنید.'
        },
        ar: {
            title: 'العب حكم أونلاين مجانًا على Baziche: مباشر أو بالأدوار',
            summary: 'العب حكم عبر الإنترنت مجانًا على Baziche من المتصفح: ادعُ أصدقاءك، والعبا شريكين، '
                + 'مباشرة أو بالأدوار، أو املأ المقاعد الفارغة بلاعبين بالذكاء الاصطناعي.'
        },
        es: {
            title: 'Juega al Hokm online gratis en Baziche: en vivo o por turnos',
            summary: 'Juega al Hokm online gratis en Baziche, desde el navegador: invita a tus amigos, '
                + 'jugad en pareja, en vivo o por turnos, o llena los asientos vacíos con IA.'
        },
        pt: {
            title: 'Jogue Hokm online grátis no Baziche: ao vivo ou por turnos',
            summary: 'Jogue Hokm online de graça no Baziche, direto no navegador: convide amigos, jogue '
                + 'em dupla, ao vivo ou por turnos, ou complete os lugares vazios com IA.'
        },
        hi: {
            title: 'Baziche पर हुक्म ऑनलाइन मुफ़्त खेलें: लाइव या टर्न-बेस्ड',
            summary: 'Baziche पर ब्राउज़र में हुक्म मुफ़्त खेलें: दोस्तों को बुलाइए, जोड़ीदार बनिए, लाइव '
                + 'या टर्न-बेस्ड खेलिए, या खाली सीटें AI खिलाड़ियों से भरिए।'
        },
        zh: {
            title: '在 Baziche 免费在线玩 Hokm：实时、回合制或与 AI 对局',
            summary: '在 Baziche 上用浏览器免费玩 Hokm：邀请朋友、结成搭档，选择实时或回合制，或者让 AI 玩家坐进空位。'
        },
        ru: {
            title: 'Хокм онлайн бесплатно на Baziche: вживую, пошагово или с ИИ',
            summary: 'Играйте в хокм онлайн бесплатно на Baziche прямо в браузере: зовите друзей, '
                + 'садитесь парой, играйте вживую или пошагово, а свободные места отдайте ИИ.'
        },
        fr: {
            title: 'Jouer au Hokm en ligne gratuitement sur Baziche, entre amis',
            summary: 'Jouez au Hokm en ligne gratuitement sur Baziche, dans le navigateur : invitez vos '
                + "amis, jouez en équipe, en direct ou au tour par tour, ou complétez avec l'IA."
        },
        tr: {
            title: "Baziche'de ücretsiz çevrim içi Hokm: canlı, sıra tabanlı ya da AI",
            summary: "Baziche'de tarayıcıdan ücretsiz Hokm oynayın: arkadaşlarınızı davet edin, eş olun, "
                + 'canlı ya da sıra tabanlı oynayın veya boş koltukları yapay zekâyla doldurun.'
        }
    }
};
