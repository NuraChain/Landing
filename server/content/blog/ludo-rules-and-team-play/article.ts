import type { Article } from '../types.ts';

/**
 * The rules of ludo, the house rules that vary, and partner play - what it changes and how a
 * pair plays it well.
 *
 * Primary keyword: "ludo rules" / «قوانین بازی منچ». The rules are the general, well-known ones,
 * and the house rules are named as variations rather than as what Baziche uses - the fact sheet
 * does not say, so the article points at its "Full rules" page. The partner rule is quoted as the
 * app states it.
 */
export const article: Article = {
    slug: 'ludo-rules-and-team-play',
    tags: ['baziche', 'games', 'ludo'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Ludo Rules and Team Play: How Two Partners Win Together',
            summary: 'The rules of ludo, from rolling a six to bringing all four pawns home, the house rules '
                + 'that vary, and how partner play works on Baziche, two against two.'
        },
        fa: {
            title: 'قوانین بازی منچ و بازی تیمی دونفره در بازیچه',
            summary: 'قوانین بازی منچ، از آوردن مهره با شش تا رساندن هر چهار مهره به خانه، قانون‌هایی که از '
                + 'جمعی به جمع دیگر فرق می‌کنند، و بازی تیمی دو به دو در بازیچه.'
        },
        ar: {
            title: 'قواعد لودو واللعب الثنائي: كيف يفوز الشريكان معًا',
            summary: 'قواعد لودو من رمي الستة إلى إيصال القطع الأربع إلى البيت، والقواعد التي تختلف من طاولة '
                + 'إلى أخرى، وكيف يعمل اللعب الثنائي على Baziche، اثنان ضد اثنين.'
        },
        es: {
            title: 'Reglas del ludo y juego en pareja: cómo ganan dos compañeros',
            summary: 'Las reglas del ludo, del seis que saca una ficha a llevar las cuatro a casa, las reglas '
                + 'que cambian de mesa en mesa y el juego en pareja en Baziche, dos contra dos.'
        },
        pt: {
            title: 'Regras do ludo e jogo em dupla: como dois parceiros vencem',
            summary: 'As regras do ludo, do seis que tira um peão até levar os quatro para casa, as variações '
                + 'de mesa para mesa e como funciona o jogo em dupla no Baziche, dois contra dois.'
        },
        hi: {
            title: 'लूडो के नियम और टीम खेल: दो साथी मिलकर कैसे जीतते हैं',
            summary: 'लूडो के नियम, छक्के से गोटी निकालने से चारों गोटियाँ घर पहुँचाने तक, जगह-जगह बदलने वाले '
                + 'नियम, और Baziche पर दो-बनाम-दो साथी खेल कैसे चलता है।'
        },
        zh: {
            title: 'Ludo 飞行棋规则与组队玩法：两名搭档如何一起获胜',
            summary: 'Ludo 飞行棋的规则：从掷出六点出棋到四枚棋子全部回家，各桌不同的玩法，以及 Baziche 上二对二的搭档玩法。'
        },
        ru: {
            title: 'Правила лудо и игра в паре: как побеждают два партнёра',
            summary: 'Правила лудо — от шестёрки, которая выводит фишку, до всех четырёх фишек дома, — '
                + 'домашние правила, которые различаются, и игра в паре на Baziche, два на два.'
        },
        fr: {
            title: 'Règles du ludo et jeu en équipe : gagner à deux partenaires',
            summary: "Les règles du ludo, du six qui fait sortir un pion jusqu'aux quatre pions rentrés, les "
                + 'variantes selon les tables, et le jeu en équipe sur Baziche, à deux contre deux.'
        },
        tr: {
            title: 'Ludo kuralları ve takım oyunu: iki ortak birlikte nasıl kazanır?',
            summary: 'Ludo kuralları: altı atıp piyon çıkarmaktan dört piyonu eve getirmeye, masadan masaya '
                + "değişen kurallar ve Baziche'de ikiye iki ortak oyunu."
        }
    }
};
