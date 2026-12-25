import type { Article } from '../types.ts';

/**
 * Baziche is open source: what the MIT License allows, and what that spares a player.
 *
 * Primary keyword: "Baziche open source" / «بازیچه متن‌باز». The argument is made from what
 * the footer actually links - the code, "Run your own server", "Contribute", "Report a security
 * issue" - and from claims about the games that published code lets a reader check.
 */
export const article: Article = {
    slug: 'baziche-open-source',
    tags: ['baziche', 'games', 'open-source'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Baziche Is Open Source: The MIT License and Your Own Server',
            summary: 'Baziche publishes its code under the MIT License: read how the games site works, '
                + 'run your own server, contribute, report a security issue, or simply play.'
        },
        fa: {
            title: 'بازیچه متن‌باز است: مجوز MIT و راه‌اندازی سرور شخصی',
            summary: 'بازیچه کدش را با مجوز MIT منتشر کرده است: ببینید سایت چطور کار می‌کند، سرور خودتان '
                + 'را راه بیندازید، مشارکت کنید، مشکل امنیتی گزارش دهید یا فقط بازی کنید.'
        },
        ar: {
            title: 'Baziche مفتوح المصدر: ترخيص MIT وتشغيل خادمك الخاص',
            summary: 'ينشر Baziche شيفرته بترخيص MIT: اقرأ كيف يعمل موقع الألعاب، وشغّل خادمك الخاص، '
                + 'وساهم، وأبلغ عن مشكلة أمنية، أو العب فحسب.'
        },
        es: {
            title: 'Baziche es de código abierto: licencia MIT y tu propio servidor',
            summary: 'Baziche publica su código con licencia MIT: lee cómo funciona el sitio de juegos, '
                + 'monta tu propio servidor, contribuye, avisa de un fallo de seguridad o, sin más, juega.'
        },
        pt: {
            title: 'Baziche é código aberto: licença MIT e o seu próprio servidor',
            summary: 'O Baziche publica o código sob a licença MIT: leia como o site de jogos funciona, '
                + 'rode o seu próprio servidor, contribua, relate uma falha de segurança ou só jogue.'
        },
        hi: {
            title: 'Baziche ओपन सोर्स है: MIT लाइसेंस और अपना सर्वर',
            summary: 'Baziche अपना कोड MIT लाइसेंस के तहत प्रकाशित करता है: पढ़ें कि गेम्स साइट कैसे चलती है, '
                + 'अपना सर्वर चलाएँ, योगदान दें, सुरक्षा समस्या बताएँ या बस खेलें।'
        },
        zh: {
            title: 'Baziche 是开源的：MIT 许可证与自建服务器',
            summary: 'Baziche 以 MIT 许可证发布代码：你可以阅读这个游戏网站如何运作，运行自己的服务器，参与贡献，报告安全问题，或者只是来玩。'
        },
        ru: {
            title: 'Baziche — открытый код: лицензия MIT и свой сервер',
            summary: 'Baziche публикует код под лицензией MIT: читайте, как устроен игровой сайт, запускайте '
                + 'свой сервер, участвуйте, сообщайте об уязвимостях или просто играйте.'
        },
        fr: {
            title: 'Baziche est open source : licence MIT et votre propre serveur',
            summary: 'Baziche publie son code sous licence MIT : lisez comment fonctionne le site de jeux, '
                + 'hébergez votre serveur, contribuez, signalez une faille ou jouez, tout simplement.'
        },
        tr: {
            title: 'Baziche açık kaynaklı: MIT Lisansı ve kendi sunucunuz',
            summary: 'Baziche kodunu MIT Lisansı ile yayımlar: oyun sitesinin nasıl çalıştığını okuyun, '
                + 'kendi sunucunuzu kurun, katkı verin, güvenlik sorunu bildirin ya da sadece oynayın.'
        }
    }
};
