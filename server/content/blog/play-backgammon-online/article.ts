import type { Article } from '../types.ts';

/**
 * Backgammon on Baziche: the rules in brief, the two modes, the match lengths and who sits opposite.
 *
 * Primary keyword: "backgammon online" / «تخته‌نرد آنلاین». Every Baziche-specific setting - two
 * players, live and turn-based, matches to 1, 3 or 5 points, the doubling cube - is from the fact
 * sheet; the game's own rules are the general, well-known ones. The cube gets one paragraph here
 * and its own article beside it.
 */
export const article: Article = {
    slug: 'play-backgammon-online',
    tags: ['baziche', 'games', 'backgammon'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Play Backgammon Online Free on Baziche: Live or Turn-Based',
            summary: 'Play backgammon free in the browser on Baziche: one against one, live or turn-based, '
                + 'in matches to 1, 3 or 5 points with the doubling cube.'
        },
        fa: {
            title: 'تخته‌نرد آنلاین رایگان در بازیچه: زنده یا نوبتی',
            summary: 'در بازیچه تخته‌نرد آنلاین رایگان است و در مرورگر بازی می‌شود: یک به یک، زنده یا نوبتی، '
                + 'در مسابقه‌های ۱، ۳ یا ۵ امتیازی با مکعب دوبل.'
        },
        ar: {
            title: 'العب الطاولة أونلاين مجانًا على Baziche: مباشرة أو بالأدوار',
            summary: 'الطاولة على Baziche مجانية في المتصفح: لاعب ضد لاعب، مباشرة أو بالأدوار، في مباريات '
                + 'من 1 أو 3 أو 5 نقاط مع مكعب المضاعفة.'
        },
        es: {
            title: 'Backgammon online gratis en Baziche: en vivo o por turnos',
            summary: 'En Baziche el backgammon es gratis y se juega en el navegador: uno contra uno, en vivo '
                + 'o por turnos, a 1, 3 o 5 puntos y con cubo doblador.'
        },
        pt: {
            title: 'Gamão online grátis no Baziche: ao vivo ou por turnos',
            summary: 'No Baziche, o gamão é grátis e roda no navegador: um contra um, ao vivo ou por turnos, '
                + 'em partidas de 1, 3 ou 5 pontos com o cubo de dobra.'
        },
        hi: {
            title: 'Baziche पर मुफ़्त ऑनलाइन बैकगैमन: लाइव या बारी-बारी से',
            summary: 'Baziche पर बैकगैमन ब्राउज़र में मुफ़्त खेलें: आमने-सामने, लाइव या बारी-बारी से, 1, 3 या 5 '
                + 'पॉइंट के मैच में, डबलिंग क्यूब के साथ।'
        },
        zh: {
            title: '在 Baziche 免费在线玩双陆棋：实时或回合制',
            summary: '在 Baziche 的浏览器里免费玩双陆棋：一对一，实时或回合制，比赛打到 1、3 或 5 分，并使用加倍骰。'
        },
        ru: {
            title: 'Бэкгаммон онлайн бесплатно на Baziche: вживую или по ходам',
            summary: 'Бэкгаммон на Baziche бесплатен и работает в браузере: один на один, вживую или по ходам, '
                + 'матчи до 1, 3 или 5 очков с кубом удвоения.'
        },
        fr: {
            title: 'Jouer au backgammon en ligne gratuitement sur Baziche',
            summary: 'Sur Baziche, le backgammon est gratuit dans le navigateur : en tête-à-tête, en direct ou '
                + 'au tour par tour, en 1, 3 ou 5 points avec le videau.'
        },
        tr: {
            title: "Baziche'de ücretsiz online tavla: canlı ya da sıra tabanlı",
            summary: "Baziche'de tavla tarayıcıda ücretsiz oynanır: bire bir, canlı ya da sıra tabanlı, 1, 3 ya "
                + 'da 5 puanlık maçlarda, katlama küpüyle.'
        }
    }
};
