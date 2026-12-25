import type { Article } from '../types.ts';

/**
 * Earning from Baziche, answered honestly: playing earns nothing, and three small routes exist.
 *
 * Primary keyword: "earn money with Baziche" / «کسب درآمد از بازیچه». It opens by saying the
 * games pay nothing, then covers only what baziche.com itself showed on 10 December 2026: the
 * inviters' share (never a percentage - the operator sets it), spectator gifts where the server
 * allows them, and self-hosting under MIT. No figures and no promises, and a scam warning.
 */
export const article: Article = {
    slug: 'earn-money-with-baziche',
    tags: ['baziche', 'games', 'guides'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Can You Earn Money with Baziche? An Honest Answer',
            summary: "Playing on Baziche earns nothing: the games are free. The real routes are the inviters' "
                + 'share, gifts from spectators and a server of your own. No promises.'
        },
        fa: {
            title: 'کسب درآمد از بازیچه: پاسخی صادقانه',
            summary: 'کسب درآمد از بازیچه با بازی کردن ممکن نیست؛ بازی‌ها رایگان‌اند. راه‌های واقعی: سهم '
                + 'دعوت‌کننده، هدیه تماشاگران و سرور شخصی. بی‌هیچ وعده‌ای.'
        },
        ar: {
            title: 'هل يمكن كسب المال من Baziche؟ إجابة صادقة',
            summary: 'اللعب على Baziche لا يدرّ شيئًا: الألعاب مجانية. الطرق الحقيقية هي حصة من يدعو '
                + 'الآخرين، وهدايا المشاهدين، وخادمك الخاص. بلا وعود.'
        },
        es: {
            title: '¿Se puede ganar dinero con Baziche? Una respuesta honesta',
            summary: 'Jugar en Baziche no da dinero: los juegos son gratis. Las vías reales son la parte de '
                + 'quien invita, los regalos de espectadores y tu propio servidor. Sin promesas.'
        },
        pt: {
            title: 'Dá para ganhar dinheiro com o Baziche? Uma resposta honesta',
            summary: 'Jogar no Baziche não rende nada: os jogos são grátis. Os caminhos reais são a parte de '
                + 'quem convida, presentes de espectadores e um servidor próprio. Sem promessas.'
        },
        hi: {
            title: 'क्या Baziche से पैसे कमा सकते हैं? एक ईमानदार जवाब',
            summary: 'Baziche पर खेलने से कमाई नहीं होती: गेम मुफ़्त हैं। असली रास्ते हैं न्योता देने वाले का '
                + 'हिस्सा, दर्शकों के तोहफ़े और अपना सर्वर। कोई वादा नहीं।'
        },
        zh: {
            title: '能靠 Baziche 赚钱吗？一个诚实的回答',
            summary: '在 Baziche 上玩游戏赚不到钱：游戏是免费的。真正的途径是邀请人分成、观众赠送的钻石和自己运行的服务器。不做任何承诺。'
        },
        ru: {
            title: 'Можно ли заработать на Baziche? Честный ответ',
            summary: 'Игра на Baziche ничего не приносит: игры бесплатны. Реальные пути — доля пригласившего, '
                + 'подарки от зрителей и собственный сервер. Без обещаний.'
        },
        fr: {
            title: "Peut-on gagner de l'argent avec Baziche ? Une réponse honnête",
            summary: 'Jouer sur Baziche ne rapporte rien : les jeux sont gratuits. Les vraies pistes sont la '
                + 'part du parrain, les dons des spectateurs et votre propre serveur. Sans promesse.'
        },
        tr: {
            title: "Baziche'den para kazanılır mı? Dürüst bir cevap",
            summary: "Baziche'de oynamak para kazandırmaz: oyunlar ücretsiz. Gerçek yollar davet edenin payı, "
                + 'izleyicilerin hediyeleri ve kendi sunucunuz. Vaat yok.'
        }
    }
};
