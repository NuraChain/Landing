import type { Article } from '../types.ts';

/**
 * The hub of the Baziche cluster: what the site is, in one place, and where each part leads.
 *
 * Primary keyword: "Baziche" / «بازیچه چیست» and «سایت بازیچه». Every fact about Baziche is
 * from what baziche.com itself showed on 10 December 2026; the chain underneath is named and
 * linked, not described.
 */
export const article: Article = {
    slug: 'what-is-baziche',
    tags: ['baziche', 'games', 'guides'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'What Is Baziche? Free Classic Games, Played Together',
            summary: 'Baziche is a free browser games site for Hokm, poker, backgammon, ludo and chess, '
                + 'in ten languages. What it is, how accounts work and where to start.'
        },
        fa: {
            title: 'بازیچه چیست؟ سایت بازی‌های آشنا، دورِ یک میز',
            summary: 'بازیچه سایتی رایگان برای بازی حکم، پوکر، تخته‌نرد، منچ و شطرنج در مرورگر است، به ده '
                + 'زبان. بازیچه چیست، حسابش چطور کار می‌کند و از کجا باید شروع کرد.'
        },
        ar: {
            title: 'ما هو Baziche؟ ألعاب كلاسيكية مجانية نلعبها معًا',
            summary: 'Baziche موقع ألعاب مجاني في المتصفح للحكم والبوكر والطاولة واللودو والشطرنج، بعشر '
                + 'لغات. ما هو، وكيف يعمل الحساب فيه، ومن أين تبدأ.'
        },
        es: {
            title: '¿Qué es Baziche? Juegos clásicos gratis para jugar juntos',
            summary: 'Baziche es un sitio de juegos gratuito en el navegador: Hokm, póker, backgammon, ludo '
                + 'y ajedrez, en diez idiomas. Qué es, cómo funcionan las cuentas y por dónde empezar.'
        },
        pt: {
            title: 'O que é o Baziche? Jogos clássicos grátis para jogar junto',
            summary: 'O Baziche é um site de jogos gratuito no navegador: Hokm, pôquer, gamão, ludo e '
                + 'xadrez, em dez idiomas. O que é, como funcionam as contas e por onde começar.'
        },
        hi: {
            title: 'Baziche क्या है? साथ खेलने के लिए मुफ़्त क्लासिक गेम',
            summary: 'Baziche ब्राउज़र में चलने वाली मुफ़्त गेम साइट है: Hokm, पोकर, बैकगैमन, लूडो और शतरंज, '
                + 'दस भाषाओं में। यह क्या है, खाता कैसे काम करता है और शुरुआत कहाँ से करें।'
        },
        zh: {
            title: 'Baziche 是什么？免费的经典游戏，大家一起玩',
            summary: 'Baziche 是一个在浏览器中运行的免费游戏网站，提供 Hokm、扑克、双陆棋、鲁多和国际象棋，支持十种语言。它是什么、账户如何运作、从哪里开始。'
        },
        ru: {
            title: 'Что такое Baziche? Бесплатные классические игры вместе',
            summary: 'Baziche — бесплатный игровой сайт в браузере: хокм, покер, нарды, лудо и шахматы на '
                + 'десяти языках. Что это такое, как устроен аккаунт и с чего начать.'
        },
        fr: {
            title: "Qu'est-ce que Baziche ? Des jeux classiques gratuits, à plusieurs",
            summary: 'Baziche est un site de jeux gratuit dans le navigateur : Hokm, poker, backgammon, '
                + "ludo et échecs, en dix langues. Ce que c'est, les comptes, et par où commencer."
        },
        tr: {
            title: 'Baziche nedir? Birlikte oynanan ücretsiz klasik oyunlar',
            summary: 'Baziche; Hokm, poker, tavla, ludo ve satranç için tarayıcıda çalışan, on dilde '
                + 'ücretsiz bir oyun sitesi. Nedir, hesap nasıl çalışır ve nereden başlanır.'
        }
    }
};
