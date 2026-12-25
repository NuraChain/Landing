import type { Article } from '../types.ts';

/**
 * Ludo on Baziche: how the game goes, partner play, who you can sit down with, and the two modes.
 *
 * Primary keyword: "ludo online" / «منچ آنلاین». Player counts, the partner rule (quoted as the
 * app states it), live and turn-based, AI seats and the quiet game are from the fact sheet. The
 * house rules that vary between versions are left to the rules article beside it.
 */
export const article: Article = {
    slug: 'play-ludo-online',
    tags: ['baziche', 'games', 'ludo'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Play Ludo Online Free on Baziche, Solo or With a Partner',
            summary: 'Ludo on Baziche is free in the browser for two to four players: play on your own or '
                + 'as partners, live or turn-based, with AI players for empty seats.'
        },
        fa: {
            title: 'منچ آنلاین رایگان در بازیچه: تنها یا با هم‌تیمی',
            summary: 'منچ آنلاین در بازیچه رایگان است و در مرورگر اجرا می‌شود: ۲ تا ۴ نفر، تنها یا دونفره '
                + 'در یک تیم، زنده یا نوبتی، با بازیکن هوش مصنوعی برای صندلی خالی.'
        },
        ar: {
            title: 'العب لودو أونلاين مجانًا على Baziche، وحدك أو مع شريك',
            summary: 'لودو على Baziche مجاني في المتصفح لاثنين إلى أربعة لاعبين: العب وحدك أو مع شريك، '
                + 'مباشرة أو بالأدوار، مع لاعبي ذكاء اصطناعي للمقاعد الفارغة.'
        },
        es: {
            title: 'Ludo online gratis en Baziche, solo o con compañero',
            summary: 'En Baziche el ludo es gratis en el navegador para dos a cuatro jugadores: solo o en '
                + 'pareja, en vivo o por turnos, con jugadores IA para los asientos libres.'
        },
        pt: {
            title: 'Ludo online grátis no Baziche, sozinho ou com parceiro',
            summary: 'No Baziche, o ludo é grátis no navegador para dois a quatro jogadores: sozinho ou em '
                + 'dupla, ao vivo ou por turnos, com jogadores de IA nos lugares vazios.'
        },
        hi: {
            title: 'Baziche पर मुफ़्त ऑनलाइन लूडो: अकेले या साथी के साथ',
            summary: 'Baziche पर लूडो ब्राउज़र में मुफ़्त है, दो से चार खिलाड़ियों के लिए: अकेले या जोड़ी में, '
                + 'लाइव या बारी-बारी से, और ख़ाली सीटों के लिए AI खिलाड़ी।'
        },
        zh: {
            title: '在 Baziche 免费在线玩 Ludo 飞行棋：单打或与搭档组队',
            summary: '在 Baziche 的浏览器里免费玩 Ludo 飞行棋，2 到 4 人：单打或两人搭档，实时或回合制，空位可以由 AI 玩家补上。'
        },
        ru: {
            title: 'Лудо онлайн бесплатно на Baziche: в одиночку или с партнёром',
            summary: 'Лудо на Baziche бесплатно в браузере для двух–четырёх игроков: в одиночку или в паре, '
                + 'вживую или по ходам, а свободные места займут ИИ-игроки.'
        },
        fr: {
            title: 'Jouer au ludo en ligne gratuitement sur Baziche, seul ou à deux',
            summary: 'Sur Baziche, le ludo est gratuit dans le navigateur, de deux à quatre joueurs : seul ou '
                + 'en équipe, en direct ou au tour par tour, avec des IA aux places libres.'
        },
        tr: {
            title: "Baziche'de ücretsiz online Ludo: tek başına ya da ortakla",
            summary: "Baziche'de Ludo tarayıcıda ücretsiz, iki ila dört oyuncu için: tek başına ya da ortakla, "
                + 'canlı ya da sıra tabanlı, boş koltuklarda yapay zekâ oyuncularla.'
        }
    }
};
