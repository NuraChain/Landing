import type { Article } from '../types.ts';

/**
 * Turn-based play on Baziche: what it is, which four games have it, and how each one plays slowly.
 *
 * Primary keyword: "turn-based games online" / «بازی نوبتی آنلاین». The mode's one-line
 * description and every game setting are Baziche's own; poker is live only. It says Baziche
 * has notifications and nothing about what triggers one, because the fact sheet does not.
 */
export const article: Article = {
    slug: 'turn-based-games-online',
    tags: ['baziche', 'games', 'turn-based'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Turn-Based Games Online: Hokm, Chess and More, All Week Long',
            summary: "Baziche's turn-based mode lets you play Hokm, chess, backgammon and ludo online at your "
                + 'own pace: move when you can, and a single game can take all week.'
        },
        fa: {
            title: 'بازی نوبتی آنلاین در بازیچه: حکم، شطرنج و بیشتر در طول هفته',
            summary: 'بازی نوبتی آنلاین در بازیچه: حکم، شطرنج، تخته‌نرد و منچ را با سرعت خودتان بازی کنید؛ '
                + 'هر وقت توانستید حرکت کنید و یک بازی می‌تواند تمام هفته طول بکشد.'
        },
        ar: {
            title: 'الألعاب بالأدوار أونلاين: الحكم والشطرنج وغيرهما على مدى أسبوع',
            summary: 'نمط اللعب بالأدوار في Baziche يتيح لك لعب الحكم والشطرنج والطاولة واللودو أونلاين على '
                + 'مهلك: تحرّك متى استطعت، وقد تستغرق المباراة أسبوعًا كاملًا.'
        },
        es: {
            title: 'Juegos por turnos online: Hokm, ajedrez y más, toda la semana',
            summary: 'El modo por turnos de Baziche te deja jugar online al Hokm, al ajedrez, al backgammon y '
                + 'al ludo a tu ritmo: mueve cuando puedas; una partida puede durar toda la semana.'
        },
        pt: {
            title: 'Jogos por turnos online: Hokm, xadrez e mais, a semana toda',
            summary: 'O modo por turnos do Baziche deixa você jogar Hokm, xadrez, gamão e ludo online no seu '
                + 'ritmo: jogue quando puder, e uma partida pode levar a semana inteira.'
        },
        hi: {
            title: 'ऑनलाइन बारी-आधारित खेल: Hokm, शतरंज और बाकी, पूरे हफ़्ते',
            summary: 'Baziche का बारी-आधारित मोड आपको Hokm, शतरंज, बैकगैमन और लूडो अपनी रफ़्तार से ऑनलाइन '
                + 'खेलने देता है: जब मौका मिले चाल चलें, और एक खेल पूरे हफ़्ते चल सकता है।'
        },
        zh: {
            title: '在线回合制游戏：Hokm、国际象棋等，一局可下一整周',
            summary: 'Baziche 的回合制模式让你按自己的节奏在线玩 Hokm、国际象棋、双陆棋和飞行棋：有空就走，一局可以持续整整一周。'
        },
        ru: {
            title: 'Пошаговые игры онлайн: Хокм, шахматы и другие — всю неделю',
            summary: 'Пошаговый режим Baziche позволяет играть онлайн в Хокм, шахматы, нарды и лудо в своём '
                + 'темпе: ходите, когда можете, а одна партия может длиться всю неделю.'
        },
        fr: {
            title: 'Jeux au tour par tour en ligne : Hokm, échecs et plus, sur la semaine',
            summary: 'Le mode tour par tour de Baziche permet de jouer en ligne au Hokm, aux échecs, au '
                + 'backgammon et au ludo à votre rythme : une partie peut durer toute la semaine.'
        },
        tr: {
            title: 'Online sıra tabanlı oyunlar: Hokm, satranç ve fazlası, bütün hafta',
            summary: "Baziche'nin sıra tabanlı modu Hokm, satranç, tavla ve ludoyu kendi temponuzda online "
                + 'oynamanızı sağlar: fırsat buldukça hamle yapın; bir oyun bütün hafta sürebilir.'
        }
    }
};
