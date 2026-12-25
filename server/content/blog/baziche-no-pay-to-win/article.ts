import type { Article } from '../types.ts';

/**
 * Why Baziche is not pay-to-win, argued from what the site actually does.
 *
 * Primary keyword: "Baziche no pay-to-win" / «بازی بدون پرداخت برای برد». The case is four
 * features and nothing else: the games are free, a level unlocks nothing, Diamonds buy only
 * looks, and a rating moves only on games finished against people.
 */
export const article: Article = {
    slug: 'baziche-no-pay-to-win',
    tags: ['baziche', 'games', 'fair-play'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'No Pay-to-Win on Baziche: What Levels and Diamonds Really Do',
            summary: 'On Baziche a level unlocks nothing and Diamonds buy only looks, so every game is '
                + 'free and every rating comes from games finished against real people.'
        },
        fa: {
            title: 'بازی بدون پرداخت برای برد در بازیچه: سطح و الماس چه می‌کنند',
            summary: 'در بازیچه سطح هیچ چیزی را باز نمی‌کند و الماس فقط ظاهر می‌خرد؛ همه بازی‌ها رایگان‌اند '
                + 'و رتبه فقط از بازی‌هایی می‌آید که با آدم‌های واقعی تمام می‌شوند.'
        },
        ar: {
            title: 'لا دفع للفوز على Baziche: ما الذي تفعله المستويات والماسات',
            summary: 'على Baziche لا يفتح المستوى شيئًا والماسات تشتري المظهر فقط، فكل الألعاب مجانية '
                + 'وكل تصنيف يأتي من ألعاب اكتملت أمام أشخاص حقيقيين.'
        },
        es: {
            title: 'Sin pagar para ganar en Baziche: niveles, diamantes y puntuación',
            summary: 'En Baziche un nivel no desbloquea nada y los diamantes solo compran apariencia: todos '
                + 'los juegos son gratis y cada puntuación sale de partidas contra personas.'
        },
        pt: {
            title: 'Sem pagar para vencer no Baziche: níveis, diamantes e pontuação',
            summary: 'No Baziche um nível não desbloqueia nada e diamantes só compram visual: todos os '
                + 'jogos são gratuitos e toda pontuação vem de partidas contra pessoas.'
        },
        hi: {
            title: 'Baziche पर पे-टू-विन नहीं: लेवल और डायमंड असल में क्या करते हैं',
            summary: 'Baziche पर लेवल कुछ अनलॉक नहीं करता और डायमंड से सिर्फ़ लुक मिलता है, इसलिए हर गेम मुफ़्त है '
                + 'और हर रेटिंग असली लोगों के साथ पूरे किए गए गेमों से आती है।'
        },
        zh: {
            title: 'Baziche 没有花钱买胜利：等级和钻石到底做什么',
            summary: '在 Baziche 上，等级不解锁任何东西，钻石只买外观，所以每款游戏都免费，每个等级分都来自与真人打完的对局。'
        },
        ru: {
            title: 'В Baziche нет pay-to-win: что дают уровни и алмазы',
            summary: 'В Baziche уровень ничего не открывает, а алмазы покупают только оформление: все игры '
                + 'бесплатны, а рейтинг складывается из партий, доигранных против людей.'
        },
        fr: {
            title: 'Pas de pay-to-win sur Baziche : ce que font niveaux et diamants',
            summary: "Sur Baziche, un niveau ne débloque rien et les diamants n'achètent que l'apparence : "
                + 'tous les jeux sont gratuits et chaque classement vient de parties contre des personnes.'
        },
        tr: {
            title: "Baziche'de parayla kazanma yok: seviyeler ve elmaslar ne yapar",
            summary: "Baziche'de seviye hiçbir şeyin kilidini açmaz, elmaslar yalnızca görünüm alır: tüm "
                + 'oyunlar ücretsizdir ve her puan insanlara karşı bitirilen oyunlardan gelir.'
        }
    }
};
