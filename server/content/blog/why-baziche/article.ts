import type { Article } from '../types.ts';

/**
 * The case for Baziche, made only out of features a reader can check on the site.
 *
 * Primary keyword: "why Baziche" / «چرا بازیچه». Every reason is a feature baziche.com itself
 * showed on 10 December 2026, stated with what it spares the reader; nobody else is named, and
 * the article ends on what Baziche is not.
 */
export const article: Article = {
    slug: 'why-baziche',
    tags: ['baziche', 'games', 'open-source'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Why Baziche? The Concrete Differences, One by One',
            summary: 'Free games, no download, ten languages, turn-based play, labelled AI, no pay-to-win '
                + 'and open source: why play on Baziche, feature by feature.'
        },
        fa: {
            title: 'چرا بازیچه؟ تفاوت‌هایی که خودتان می‌توانید بسنجید',
            summary: 'چرا بازیچه؟ بازی رایگان بی‌آنکه چیزی دانلود کنید، ده زبان، بازی نوبتی، هوش مصنوعیِ '
                + 'برچسب‌دار، بدون پرداخت برای برد و متن‌باز؛ تفاوت‌ها یکی‌یکی.'
        },
        ar: {
            title: 'لماذا Baziche؟ الفروق الملموسة، واحدًا تلو الآخر',
            summary: 'ألعاب مجانية، بلا تنزيل، عشر لغات، لعب بالأدوار، ذكاء اصطناعي موسوم، لا دفع مقابل '
                + 'الفوز، ومصدر مفتوح: لماذا تلعب على Baziche، ميزة بميزة.'
        },
        es: {
            title: '¿Por qué Baziche? Las diferencias concretas, una a una',
            summary: 'Juegos gratis, sin descargas, diez idiomas, partidas por turnos, IA etiquetada, sin '
                + 'pagar para ganar y código abierto: por qué jugar en Baziche.'
        },
        pt: {
            title: 'Por que o Baziche? As diferenças concretas, uma a uma',
            summary: 'Jogos grátis, sem download, dez idiomas, partidas por turnos, IA identificada, sem '
                + 'pagar para ganhar e código aberto: por que jogar no Baziche.'
        },
        hi: {
            title: 'Baziche क्यों? ठोस फ़र्क़, एक-एक करके',
            summary: 'मुफ़्त गेम, कोई डाउनलोड नहीं, दस भाषाएँ, बारी-आधारित खेल, लेबल वाला AI, पैसे से जीत '
                + 'नहीं और ओपन सोर्स: Baziche पर क्यों खेलें, एक-एक ख़ूबी के साथ।'
        },
        zh: {
            title: '为什么选择 Baziche？逐条看实实在在的不同',
            summary: '免费游戏、无需下载、十种语言、回合制对局、AI 始终标明、不能花钱买优势、开源：为什么在 Baziche 上玩，一条一条说清楚。'
        },
        ru: {
            title: 'Почему Baziche? Конкретные отличия, одно за другим',
            summary: 'Бесплатные игры, без скачивания, десять языков, игра по ходам, ИИ с пометкой, никакого '
                + 'pay-to-win и открытый код: почему стоит играть на Baziche.'
        },
        fr: {
            title: 'Pourquoi Baziche ? Les différences concrètes, une à une',
            summary: 'Jeux gratuits, rien à télécharger, dix langues, tour par tour, IA signalée, pas de '
                + 'pay-to-win et code ouvert : pourquoi jouer sur Baziche.'
        },
        tr: {
            title: 'Neden Baziche? Somut farklar, tek tek',
            summary: 'Ücretsiz oyunlar, indirme yok, on dil, sıra tabanlı oyun, etiketli yapay zekâ, parayla '
                + "kazanma yok ve açık kaynak: neden Baziche'de oynamalı."
        }
    }
};
