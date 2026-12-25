import type { Article } from '../types.ts';

/**
 * Baziche's five games side by side: players, modes, targets and clocks, then the general rules.
 *
 * Primary keyword: "Baziche games" / «بازی آنلاین در بازیچه». The settings per game are what
 * baziche.com's public catalogue listed on 10 December 2026; the rules explained are the
 * well-known rules of each game, not anything Baziche-specific.
 */
export const article: Article = {
    slug: 'baziche-online-games',
    tags: ['baziche', 'games', 'guides'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Online Games on Baziche: Hokm, Poker, Backgammon, Ludo, Chess',
            summary: 'Five free games in the browser: Hokm, poker, backgammon, ludo and chess. Players, '
                + 'modes, targets and clocks for each one on Baziche, at a glance.'
        },
        fa: {
            title: 'بازی آنلاین در بازیچه: حکم، پوکر، تخته‌نرد، منچ و شطرنج',
            summary: 'پنج بازی رایگان در مرورگر: حکم، پوکر، تخته‌نرد، منچ و شطرنج. تعداد بازیکن، حالت‌ها، '
                + 'هدف و ساعت هر بازی در بازیچه، در یک نگاه.'
        },
        ar: {
            title: 'الألعاب على Baziche: الحكم والبوكر والطاولة واللودو والشطرنج',
            summary: 'خمس ألعاب مجانية في المتصفح: الحكم والبوكر والطاولة واللودو والشطرنج. عدد اللاعبين '
                + 'والأنماط والأهداف والساعات لكل لعبة على Baziche في لمحة.'
        },
        es: {
            title: 'Juegos online en Baziche: Hokm, póker, backgammon, ludo y ajedrez',
            summary: 'Cinco juegos gratis en el navegador: Hokm, póker, backgammon, ludo y ajedrez. '
                + 'Jugadores, modos, metas y relojes de cada uno en Baziche, de un vistazo.'
        },
        pt: {
            title: 'Jogos online no Baziche: Hokm, pôquer, gamão, ludo e xadrez',
            summary: 'Cinco jogos grátis no navegador: Hokm, pôquer, gamão, ludo e xadrez. Jogadores, '
                + 'modos, metas e relógios de cada um no Baziche, num relance.'
        },
        hi: {
            title: 'Baziche के ऑनलाइन गेम: Hokm, पोकर, बैकगैमन, लूडो और शतरंज',
            summary: 'ब्राउज़र में पाँच मुफ़्त गेम: Hokm, पोकर, बैकगैमन, लूडो और शतरंज। Baziche पर हर गेम के '
                + 'खिलाड़ी, मोड, लक्ष्य और घड़ियाँ, एक नज़र में।'
        },
        zh: {
            title: 'Baziche 上的在线游戏：Hokm、扑克、双陆棋、鲁多和国际象棋',
            summary: '浏览器里的五个免费游戏：Hokm、扑克、双陆棋、鲁多和国际象棋。一览 Baziche 上每个游戏的人数、模式、目标分和棋钟。'
        },
        ru: {
            title: 'Онлайн-игры на Baziche: хокм, покер, нарды, лудо и шахматы',
            summary: 'Пять бесплатных игр в браузере: хокм, покер, нарды, лудо и шахматы. Число игроков, '
                + 'режимы, цели и контроль времени каждой игры на Baziche — коротко.'
        },
        fr: {
            title: 'Jeux en ligne sur Baziche : Hokm, poker, backgammon, ludo, échecs',
            summary: 'Cinq jeux gratuits dans le navigateur : Hokm, poker, backgammon, ludo et échecs. '
                + "Joueurs, modes, objectifs et pendules de chacun sur Baziche, d'un coup d'œil."
        },
        tr: {
            title: "Baziche'de online oyunlar: Hokm, poker, tavla, ludo ve satranç",
            summary: "Tarayıcıda beş ücretsiz oyun: Hokm, poker, tavla, ludo ve satranç. Baziche'de her "
                + 'oyunun oyuncu sayısı, modları, hedefi ve saatleri, bir bakışta.'
        }
    }
};
