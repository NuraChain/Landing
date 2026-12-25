import type { Article } from '../types.ts';

/**
 * Playing with friends on Baziche: invites, teams, voice at the table, groups, and blocking.
 *
 * Primary keyword: "play games with friends online" / «بازی آنلاین با دوستان». The call
 * encryption is quoted as the app states it - "encrypted on the way, not end to end" - and
 * the poker line says play-money chips every time it names the game.
 */
export const article: Article = {
    slug: 'play-games-with-friends-online',
    tags: ['baziche', 'games', 'social'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Play Games With Friends Online on Baziche: Tables, Chat, Voice',
            summary: 'Invite friends to a table, team up two against two, talk at the table and keep a group '
                + 'chat going: how playing games with friends online works on Baziche.'
        },
        fa: {
            title: 'بازی آنلاین با دوستان در بازیچه: میز، گفت‌وگو و صدا',
            summary: 'بازی آنلاین با دوستان در بازیچه: دوستانتان را به میز دعوت کنید، دو به دو هم‌تیمی شوید، '
                + 'پشت میز حرف بزنید و گفت‌وگوی گروهی‌تان را ادامه دهید.'
        },
        ar: {
            title: 'العب مع أصدقائك أونلاين على Baziche: طاولات ودردشة وصوت',
            summary: 'ادعُ أصدقاءك إلى طاولة، وشكّلوا فريقين اثنين ضد اثنين، وتحدثوا على الطاولة وواصلوا '
                + 'دردشة المجموعة: هكذا يعمل اللعب مع الأصدقاء أونلاين على Baziche.'
        },
        es: {
            title: 'Jugar con amigos online en Baziche: mesas, chat y voz',
            summary: 'Invita a tus amigos a una mesa, formad equipos de dos contra dos, hablad en la mesa y '
                + 'mantened vivo el chat de grupo: así funciona jugar con amigos online en Baziche.'
        },
        pt: {
            title: 'Jogar com amigos online no Baziche: mesas, chat e voz',
            summary: 'Convide amigos para uma mesa, formem duplas de dois contra dois, conversem na mesa e '
                + 'mantenham o chat do grupo: é assim que jogar com amigos online funciona no Baziche.'
        },
        hi: {
            title: 'Baziche पर दोस्तों के साथ ऑनलाइन खेलें: मेज़, चैट और आवाज़',
            summary: 'दोस्तों को मेज़ पर बुलाएँ, दो के खिलाफ़ दो टीम बनाएँ, मेज़ पर बात करें और समूह चैट '
                + 'चालू रखें: Baziche पर दोस्तों के साथ ऑनलाइन खेलना ऐसे काम करता है।'
        },
        zh: {
            title: '在 Baziche 和朋友在线玩游戏：牌桌、聊天与语音',
            summary: '邀请朋友上桌，二对二组队，在桌边语音聊天，再把群聊延续下去：这就是在 Baziche 上和朋友在线玩游戏的方式。'
        },
        ru: {
            title: 'Играть с друзьями онлайн на Baziche: столы, чат и голос',
            summary: 'Пригласите друзей за стол, сыграйте командами двое на двое, говорите за столом и '
                + 'ведите групповой чат: как устроена игра с друзьями онлайн на Baziche.'
        },
        fr: {
            title: 'Jouer avec des amis en ligne sur Baziche : tables, chat et voix',
            summary: 'Invitez vos amis à une table, faites équipe à deux contre deux, parlez à table et '
                + 'gardez la discussion de groupe : jouer avec des amis en ligne sur Baziche.'
        },
        tr: {
            title: "Baziche'de arkadaşlarla online oyun: masalar, sohbet ve ses",
            summary: 'Arkadaşlarınızı masaya davet edin, ikiye iki takım kurun, masada konuşun ve grup '
                + "sohbetini sürdürün: Baziche'de arkadaşlarla online oyun böyle işliyor."
        }
    }
};
