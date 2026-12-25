import type { Article } from '../types.ts';

/**
 * Baziche's Diamonds and its shop: what they are, how they are bought, what they buy.
 *
 * Primary keyword: "Baziche Diamonds" / «الماس بازیچه». Packs and bonus, a Shetab card through
 * Zarinpal or Zibal, the shop's looks, the fitting room, gifting, and the wallet confirmation
 * that settles every purchase on NuraChain. Deliberately silent on anything Diamonds are not
 * used for in the live catalogue.
 */
export const article: Article = {
    slug: 'baziche-diamonds-and-shop',
    tags: ['baziche', 'games', 'shop'],
    defaultLocale: 'en',
    status: 'published',

    publishedAt: '2026-12-10T08:00:00.000Z',
    updatedAt: '2026-12-10T08:00:00.000Z',
    coverImage: null,

    heads: {
        en: {
            title: 'Baziche Diamonds: Packs, the Shop and Your Wallet on NuraChain',
            summary: 'How Diamonds work on Baziche: packs with bonus, paying by Shetab card via Zarinpal or '
                + 'Zibal, looks and the fitting room, gifts, and confirming in your wallet.'
        },
        fa: {
            title: 'الماس بازیچه: بسته‌ها، فروشگاه و تأیید خرید در کیف پول',
            summary: 'الماس بازیچه چطور کار می‌کند: بسته‌های هدیه‌دار، پرداخت با کارت شتاب از زرین‌پال یا '
                + 'زیبال، ظاهرها و اتاق پرو، هدیه دادن و تأیید هر خرید در کیف پول خودتان.'
        },
        ar: {
            title: 'ماسات Baziche: الحزم والمتجر ومحفظتك على NuraChain',
            summary: 'كيف تعمل الماسات على Baziche: حزم بإضافة مجانية، ودفع ببطاقة Shetab عبر Zarinpal أو '
                + 'Zibal، ومظاهر وغرفة قياس، وهدايا، وتأكيد كل شراء في محفظتك.'
        },
        es: {
            title: 'Diamantes de Baziche: paquetes, tienda y tu cartera en NuraChain',
            summary: 'Cómo funcionan los diamantes en Baziche: paquetes con regalo, pago con tarjeta Shetab '
                + 'vía Zarinpal o Zibal, aspectos y probador, regalos y confirmación en tu cartera.'
        },
        pt: {
            title: 'Diamantes do Baziche: pacotes, loja e sua carteira na NuraChain',
            summary: 'Como funcionam os diamantes no Baziche: pacotes com bônus, pagamento com cartão Shetab '
                + 'via Zarinpal ou Zibal, visuais e provador, presentes e confirmação na carteira.'
        },
        hi: {
            title: 'Baziche डायमंड: पैक, दुकान और NuraChain पर आपका वॉलेट',
            summary: 'Baziche पर डायमंड कैसे काम करते हैं: बोनस वाले पैक, Zarinpal या Zibal से Shetab कार्ड '
                + 'भुगतान, लुक और फ़िटिंग रूम, तोहफ़े, और अपने वॉलेट में हर ख़रीद की पुष्टि।'
        },
        zh: {
            title: 'Baziche 钻石：礼包、商店与你在 NuraChain 上的钱包',
            summary: 'Baziche 的钻石如何运作：附赠钻石的礼包，通过 Zarinpal 或 Zibal 用 Shetab 银行卡付款，外观与试衣间，赠送，以及在你自己的钱包中确认每笔购买。'
        },
        ru: {
            title: 'Алмазы Baziche: пакеты, магазин и ваш кошелёк на NuraChain',
            summary: 'Как устроены алмазы в Baziche: пакеты с бонусом, оплата картой Shetab через Zarinpal '
                + 'или Zibal, оформление и примерочная, подарки и подтверждение в кошельке.'
        },
        fr: {
            title: 'Diamants Baziche : packs, boutique et portefeuille sur NuraChain',
            summary: 'Comment fonctionnent les diamants sur Baziche : packs avec bonus, paiement par carte '
                + 'Shetab via Zarinpal ou Zibal, apparences et cabine, cadeaux, confirmation au portefeuille.'
        },
        tr: {
            title: "Baziche elmasları: paketler, mağaza ve NuraChain'deki cüzdanınız",
            summary: "Baziche'de elmaslar nasıl işler: bonuslu paketler, Zarinpal ya da Zibal ile Shetab "
                + 'kartıyla ödeme, görünümler ve deneme kabini, hediyeler ve cüzdanda onay.'
        }
    }
};
