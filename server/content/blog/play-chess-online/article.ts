import type { Article } from '../types.ts';

/**
 * Chess on Baziche: the three live clocks, the turn-based mode, and what a game counts for.
 *
 * Primary keyword: "play chess online" / «شطرنج آنلاین». Every Baziche setting stated here -
 * 5+0, 10+0, 30+0, the AI seat, the 45-day season - is from the site's own catalogue; the
 * flag rule and the opening advice are the general rules of chess, not Baziche's.
 */
export const article: Article = {
    slug: 'play-chess-online',
    tags: ['baziche', 'games', 'chess'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Play Chess Online Free on Baziche: 5, 10 and 30 Minute Games',
            summary: 'Play chess online for free in your browser on Baziche: live games on a 5, 10 or 30 '
                + 'minute clock, or turn-based games you move in whenever you have time.'
        },
        fa: {
            title: 'شطرنج آنلاین رایگان در بازیچه: بازی‌های ۵، ۱۰ و ۳۰ دقیقه‌ای',
            summary: 'در بازیچه شطرنج آنلاین را رایگان و در مرورگر بازی کنید: بازی زنده با ساعت ۵، ۱۰ یا ۳۰ '
                + 'دقیقه‌ای، یا بازی نوبتی که هر وقت فرصت داشتید در آن حرکت می‌کنید.'
        },
        ar: {
            title: 'العب الشطرنج أونلاين مجانًا على Baziche: مباريات 5 و10 و30 دقيقة',
            summary: 'العب الشطرنج أونلاين مجانًا في متصفحك على Baziche: مباريات مباشرة بساعة 5 أو 10 أو 30 '
                + 'دقيقة، أو مباريات بالأدوار تتحرك فيها متى سنح لك الوقت.'
        },
        es: {
            title: 'Ajedrez online gratis en Baziche: partidas de 5, 10 y 30 min',
            summary: 'Juega al ajedrez online gratis en el navegador con Baziche: partidas en vivo con reloj '
                + 'de 5, 10 o 30 minutos, o partidas por turnos en las que mueves cuando puedes.'
        },
        pt: {
            title: 'Jogar xadrez online grátis no Baziche: partidas de 5, 10 e 30 min',
            summary: 'Jogue xadrez online de graça no navegador com o Baziche: partidas ao vivo com relógio '
                + 'de 5, 10 ou 30 minutos, ou partidas por turnos em que você joga quando puder.'
        },
        hi: {
            title: 'Baziche पर मुफ़्त ऑनलाइन शतरंज: 5, 10 और 30 मिनट के खेल',
            summary: 'Baziche पर ब्राउज़र में मुफ़्त ऑनलाइन शतरंज खेलें: 5, 10 या 30 मिनट की घड़ी वाले लाइव '
                + 'खेल, या बारी-आधारित खेल जिनमें आप जब समय मिले तब चाल चलते हैं।'
        },
        zh: {
            title: '在 Baziche 免费下在线国际象棋：5、10 和 30 分钟对局',
            summary: '在 Baziche 上用浏览器免费下在线国际象棋：可以下 5、10 或 30 分钟计时的实时对局，也可以下回合制对局，有空时再走下一步。'
        },
        ru: {
            title: 'Шахматы онлайн бесплатно на Baziche: партии на 5, 10 и 30 минут',
            summary: 'Играйте в шахматы онлайн бесплатно в браузере на Baziche: живые партии с часами на 5, '
                + '10 или 30 минут или пошаговые партии, где вы ходите, когда есть время.'
        },
        fr: {
            title: 'Jouer aux échecs en ligne gratuitement sur Baziche : 5, 10, 30 min',
            summary: 'Jouez aux échecs en ligne gratuitement dans le navigateur sur Baziche : parties en '
                + 'direct à la pendule de 5, 10 ou 30 minutes, ou au tour par tour, à votre rythme.'
        },
        tr: {
            title: "Baziche'de ücretsiz online satranç: 5, 10 ve 30 dakikalık oyunlar",
            summary: "Baziche'de tarayıcıda ücretsiz online satranç oynayın: 5, 10 veya 30 dakikalık saatle "
                + 'canlı oyunlar ya da vaktiniz olduğunda hamle yaptığınız sıra tabanlı oyunlar.'
        }
    }
};
