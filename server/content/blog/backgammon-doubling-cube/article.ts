import type { Article } from '../types.ts';

/**
 * The doubling cube as a scoring device in match play: what it is worth in points, take or drop,
 * and how the match score moves both.
 *
 * Primary keyword: "backgammon doubling cube" / «مکعب دوبل در تخته‌نرد». The cube is explained as
 * points towards a match to 1, 3 or 5 - the only form Baziche offers - and never as anything
 * else. Cube theory (the quarter, the Crawford rule, market losers) is general backgammon
 * knowledge; which conventions Baziche's tables use is left to its "Full rules" page, because
 * the fact sheet does not say.
 */
export const article: Article = {
    slug: 'backgammon-doubling-cube',
    tags: ['baziche', 'games', 'backgammon'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'The Backgammon Doubling Cube: How It Works in Match Play',
            summary: 'How the doubling cube changes what a backgammon game is worth in points: when to '
                + 'double, when to take or drop, and how the match score shifts both.'
        },
        fa: {
            title: 'مکعب دوبل در تخته‌نرد: راهنمای بازی امتیازی در بازیچه',
            summary: 'مکعب دوبل در تخته‌نرد تعیین می‌کند هر بازی چند امتیاز ارزش دارد؛ کی دوبل کنید، کی قبول '
                + 'یا رد کنید و امتیاز مسابقه در بازیچه چه اثری بر این تصمیم‌ها دارد.'
        },
        ar: {
            title: 'مكعب المضاعفة في الطاولة: كيف يعمل في مباريات النقاط',
            summary: 'كيف يغيّر مكعب المضاعفة عدد النقاط التي تساويها لعبة الطاولة: متى تضاعف، ومتى تقبل '
                + 'أو ترفض، وكيف تغيّر نتيجة المباراة القرارين.'
        },
        es: {
            title: 'El cubo doblador del backgammon en partidas a puntos',
            summary: 'Cómo cambia el cubo doblador los puntos que vale una partida de backgammon: cuándo '
                + 'doblar, cuándo aceptar o rechazar y cómo influye el marcador del match.'
        },
        pt: {
            title: 'O cubo de dobra no gamão: como funciona em partidas por pontos',
            summary: 'Como o cubo de dobra muda quantos pontos vale um jogo de gamão: quando dobrar, quando '
                + 'aceitar ou recusar e como o placar da partida muda as duas decisões.'
        },
        hi: {
            title: 'बैकगैमन का डबलिंग क्यूब: पॉइंट वाले मैच में यह कैसे काम करता है',
            summary: 'डबलिंग क्यूब बैकगैमन के एक गेम के पॉइंट कैसे बदलता है: कब डबल करें, कब स्वीकार या '
                + 'मना करें, और मैच का स्कोर इन फ़ैसलों को कैसे बदलता है।'
        },
        zh: {
            title: '双陆棋加倍骰详解：它在积分赛中如何运作',
            summary: '加倍骰如何改变一局双陆棋值多少分：什么时候加倍，什么时候接受或放弃，以及比赛比分如何改变这两个决定。'
        },
        ru: {
            title: 'Куб удвоения в бэкгаммоне: как он работает в матче на очки',
            summary: 'Как куб удвоения меняет число очков за партию в бэкгаммоне: когда удваивать, когда '
                + 'принимать или сдаваться и как счёт матча меняет оба решения.'
        },
        fr: {
            title: 'Le videau au backgammon : son rôle dans un match aux points',
            summary: "Comment le videau change le nombre de points d'une partie de backgammon : quand doubler, "
                + 'quand accepter ou refuser, et ce que le score du match y change.'
        },
        tr: {
            title: 'Tavlada katlama küpü: puanlı maçta nasıl işler?',
            summary: 'Katlama küpü bir tavla oyununun kaç puan ettiğini nasıl değiştirir: ne zaman katlanır, '
                + 'ne zaman kabul edilir ya da reddedilir ve maç skoru bunları nasıl değiştirir.'
        }
    }
};
