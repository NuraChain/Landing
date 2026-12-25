import type { Article } from '../types.ts';

/**
 * Ratings, leaderboards and seasons on Baziche, with the season reset worked through in numbers.
 *
 * Primary keyword: "Baziche leaderboard" / «جدول رتبه‌بندی بازیچه». The 45-day season and the
 * halfway pull to 1200 are Baziche's own; the four worked examples are that rule's arithmetic.
 * It names no rating formula and no starting rating, because the fact sheet gives neither.
 */
export const article: Article = {
    slug: 'baziche-leaderboards-and-seasons',
    tags: ['baziche', 'games', 'leaderboards'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Baziche Leaderboards and Seasons: Ratings, XP and 45-Day Boards',
            summary: 'How ratings, leaderboards and 45-day seasons work on Baziche: what moves a rating, what '
                + 'does not, and why a new season pulls everyone halfway back to 1200.'
        },
        fa: {
            title: 'جدول رتبه‌بندی بازیچه: امتیاز، فصل‌های ۴۵ روزه و سطح‌ها',
            summary: 'جدول رتبه‌بندی بازیچه چطور کار می‌کند: چه چیزی امتیاز را جابه‌جا می‌کند، چه چیزی نه، و '
                + 'چرا هر فصل ۴۵ روزه همه امتیازها را نیمی از راه به سمت ۱۲۰۰ برمی‌گرداند.'
        },
        ar: {
            title: 'لوحات الترتيب والمواسم في Baziche: التصنيف والخبرة ومواسم 45 يومًا',
            summary: 'كيف تعمل التصنيفات ولوحات الترتيب ومواسم الـ45 يومًا في Baziche: ما الذي يحرّك التصنيف، '
                + 'وما الذي لا يحرّكه، ولماذا يسحب كل موسم جديد الجميع نصف المسافة نحو 1200.'
        },
        es: {
            title: 'Clasificaciones y temporadas de Baziche: puntuación, XP y 45 días',
            summary: 'Cómo funcionan puntuaciones, clasificaciones y temporadas de 45 días en Baziche: qué '
                + 'mueve una puntuación, qué no y por qué cada temporada acerca todo a 1200.'
        },
        pt: {
            title: 'Rankings e temporadas do Baziche: pontuação, XP e quadros de 45 dias',
            summary: 'Como funcionam pontuações, rankings e temporadas de 45 dias no Baziche: o que mexe numa '
                + 'pontuação, o que não mexe, e por que cada temporada puxa todos rumo a 1200.'
        },
        hi: {
            title: 'Baziche के लीडरबोर्ड और सीज़न: रेटिंग, XP और 45 दिन के बोर्ड',
            summary: 'Baziche पर रेटिंग, लीडरबोर्ड और 45 दिन के सीज़न कैसे काम करते हैं: रेटिंग किससे बदलती है, '
                + 'किससे नहीं, और नया सीज़न सबको आधा रास्ता 1200 की ओर क्यों लौटाता है।'
        },
        zh: {
            title: 'Baziche 排行榜与赛季：等级分、经验值和 45 天榜单',
            summary: 'Baziche 的等级分、排行榜和 45 天赛季如何运作：什么会改变等级分，什么不会，以及为什么新赛季会把每个人向 1200 回拉一半。'
        },
        ru: {
            title: 'Таблицы лидеров и сезоны Baziche: рейтинг, опыт и 45 дней',
            summary: 'Как на Baziche устроены рейтинги, таблицы лидеров и 45-дневные сезоны: что меняет '
                + 'рейтинг, что нет и почему новый сезон возвращает всех на полпути к 1200.'
        },
        fr: {
            title: 'Baziche : tableaux des scores, saisons de 45 jours et classements',
            summary: 'Comment fonctionnent classements, tableaux des scores et saisons de 45 jours sur '
                + 'Baziche : ce qui fait bouger un classement, et pourquoi chaque saison ramène vers 1200.'
        },
        tr: {
            title: 'Baziche lider tabloları ve sezonlar: puan, XP ve 45 günlük tablolar',
            summary: "Baziche'de puanlar, lider tabloları ve 45 günlük sezonlar nasıl işler: puanı ne "
                + "değiştirir, ne değiştirmez ve yeni sezon herkesi neden 1200'e doğru yarı yola çeker."
        }
    }
};
