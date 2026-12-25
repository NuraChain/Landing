import type { Article } from '../types.ts';

/**
 * Privacy and safety on Baziche: what protects a player, and where Baziche says its limits are.
 *
 * Primary keyword: "Baziche safety" / «امنیت در بازیچه». Signed messages and the "Locked" state,
 * blocking and reporting, calls the app itself calls "not end to end", disappearing messages,
 * and an account that is a wallet whose keys the player holds.
 */
export const article: Article = {
    slug: 'baziche-privacy-and-safety',
    tags: ['baziche', 'games', 'security'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Baziche Privacy and Safety: Signed Messages, Blocking, Your Keys',
            summary: 'How Baziche keeps players safe: messages signed per device, blocking with no limit, '
                + 'staff who act on reports, honestly labelled calls, and keys you hold yourself.'
        },
        fa: {
            title: 'امنیت در بازیچه: پیام‌های امضاشده، مسدودسازی و کلیدهای شما',
            summary: 'امنیت در بازیچه چطور تأمین می‌شود: پیام‌های امضاشده برای هر دستگاه، مسدودسازی بی‌سقف، '
                + 'رسیدگی به گزارش‌ها، توصیف صادقانه تماس‌ها و کلیدهایی که دست خودتان است.'
        },
        ar: {
            title: 'الخصوصية والأمان في Baziche: رسائل موقّعة وحظر ومفاتيحك',
            summary: 'كيف يحمي Baziche لاعبيه: رسائل موقّعة لكل جهاز، وحظر بلا حد، وفريق يتعامل مع البلاغات، '
                + 'ومكالمات موصوفة بصدق، ومفاتيح تحتفظ بها بنفسك.'
        },
        es: {
            title: 'Privacidad y seguridad en Baziche: firmas, bloqueos y tus claves',
            summary: 'Cómo protege Baziche a quien juega: mensajes firmados por dispositivo, bloqueos sin '
                + 'límite, denuncias atendidas, llamadas descritas con honestidad y claves que guardas tú.'
        },
        pt: {
            title: 'Privacidade e segurança no Baziche: assinaturas, bloqueio e chaves',
            summary: 'Como o Baziche protege quem joga: mensagens assinadas por dispositivo, bloqueio sem '
                + 'limite, denúncias tratadas, chamadas descritas com honestidade e chaves que ficam com você.'
        },
        hi: {
            title: 'Baziche पर प्राइवेसी और सुरक्षा: साइन संदेश, ब्लॉक और कुंजियाँ',
            summary: 'Baziche खिलाड़ियों को कैसे सुरक्षित रखता है: हर डिवाइस से साइन संदेश, बिना सीमा ब्लॉक, '
                + 'रिपोर्ट पर कार्रवाई, ईमानदारी से बताई गई कॉल, और आपके पास रहने वाली कुंजियाँ।'
        },
        zh: {
            title: 'Baziche 的隐私与安全：签名消息、屏蔽与你的密钥',
            summary: 'Baziche 如何保护玩家：按设备签名的消息、不限人数的屏蔽、专人处理的举报、如实说明的语音通话，以及由你自己保管的密钥。'
        },
        ru: {
            title: 'Приватность и безопасность в Baziche: подписи, блокировки, ключи',
            summary: 'Как Baziche защищает игроков: сообщения с подписью устройства, блокировки без лимита, '
                + 'разбор жалоб, честно описанные звонки и ключи, которые хранятся у вас.'
        },
        fr: {
            title: 'Confidentialité et sécurité sur Baziche : signatures, blocage, clés',
            summary: 'Comment Baziche protège ses joueurs : messages signés par appareil, blocage sans '
                + 'limite, signalements traités, appels décrits honnêtement et clés que vous gardez vous-même.'
        },
        tr: {
            title: "Baziche'de gizlilik ve güvenlik: imzalı mesaj, engelleme, anahtar",
            summary: 'Baziche oyuncuları nasıl korur: cihaz başına imzalanan mesajlar, sınırsız engelleme, '
                + 'ele alınan şikâyetler, dürüstçe tanımlanan aramalar ve sizde kalan anahtarlar.'
        }
    }
};
