import type { Strings } from './types';

export const tr: Strings =
{
    languageName: 'Türkçe',

    brand: 'Nura Chain',

    meta:
    {
        homeTitle: 'Nura Chain (NURA) — açık, EVM uyumlu blok zinciri',
        homeDescription: 'Nura Chain, zincir kimliği 1020 olan açık, merkeziyetsiz ve EVM uyumlu bir blok zinciridir: RPC uç noktası, blok gezgini, NURA tokenomisi ve Nura Wallet.',
        blogTitle: 'Nura Chain Blog — rehberler ve blok zinciri haberleri',
        blogDescription: 'Nura Chain, RPC uç noktası, blok gezgini ve akıllı sözleşme rehberleri; ayrıca tarihi ve kaynağı belli rakamlarla, sade dille blok zinciri haberleri.'
    },

    nav:
    {
        tokenomics: 'Tokenomi',
        chain: 'Ağ',
        wallet: 'Cüzdan',
        swap: 'Takas',
        explorer: 'Gezgin',
        social: 'Topluluk',
        download: 'İndir',
        whitepaper: 'Teknik doküman',
        language: 'Dil',
        skipToContent: 'İçeriğe atla',
        openMenu: 'Menüyü aç',
        closeMenu: 'Menüyü kapat'
    },

    theme:
    {
        label: 'Tema',
        dark: 'Koyu',
        light: 'Açık'
    },

    hero:
    {
        headline: 'Anahtarlar senin. Coinler senin. Karar senin.',
        subhead: 'Nura Wallet varlıklarını başkasının sunucusunda değil, senin elinde tutar. Hızlı, açık ve ince yazıları okuyanlar için tasarlandı.',
        primaryCta: 'Nura Wallet\'ı indir',
        secondaryCta: 'Ağı keşfet'
    },

    tokenomics:
    {
        title: 'Tokenomi',
        subtitle: 'Her token nereye gidiyor ve kilidi ne zaman açılıyor.',
        totalSupply: 'Toplam arz',
        circulating: 'Dolaşımda',
        allocation: 'Dağılım',
        vesting: 'Serbest bırakma takvimi',
        provisional: 'Geçici rakamlar; nihai yayını bekliyor.',

        allocations:
        {
            liquidity: 'Likidite',
            community: 'Topluluk',
            publicSale: 'Halka arz',
            treasury: 'Hazine',
            airdrop: 'Airdrop'
        },

        notes:
        {
            liquidity: 'Toplam arzın %50\'si bir yıl boyunca likidite sağlamak ve yönetmek için ayrılacak. Amaç, işlemler için yeterli likidite ve daha istikrarlı bir NURA ekosistemi.',
            community: 'Toplam arzın %20\'si bir yıl içinde topluluk üyelerine ayrılacak. Bu pay, doğrudan ödeme yapmadan; etkinlik, katılım, geliştirme, tanıtım veya başka etkili yollarla NURA ekosisteminin büyümesine katkı verenler için. Dağıtım, yönetim kurulunun incelemesi ve onayının ardından yapılacak.',
            publicSale: 'Toplam arzın %10\'u toplam 24.000 dolar karşılığında halka arz edilir. Bu pay 100.000.000 token içerir; bu da NURA başına 0,00024 dolar demektir.',
            treasury: 'Toplam arzın %10\'u NURA hazinesine gidecek. Bir yıl boyunca ve yönetim kurulunun gözetiminde ekosistem geliştirme, altyapı, ürünler, iş birlikleri ve projenin diğer ihtiyaçları için kullanılacak.',
            airdrop: 'NURA toplam arzının %10\'u bir yıllık süre boyunca airdrop olarak dağıtılacak. Alıcılar seçilmiş kanallar ve topluluklar üzerinden belirlenecek, nihai dağıtım yönetim kurulunun onayıyla yapılacak.'
        },

        moreAbout: 'Ayrıntılar:'
    },

    network:
    {
        title: 'Ağ etkinliği',
        subtitle: 'Nura RPC\'si, gezgini ve takas havuzundan canlı okunur, bir dakika önbelleklenir.',
        blockHeight: 'Blok yüksekliği',
        transactions: 'Toplam işlem',
        price: 'NURA fiyatı',
        priceNote: 'Bu fiyat hakkında',
        priceThin: 'Nura Swap havuzundan alınan kotasyon. Havuz küçük olduğu için tek bir işlem bu rakamı belirgin biçimde oynatabilir; bu bir piyasa fiyatıdır, borsa listelemesi değil.',
        priceSource: 'Kaynak',
        priceAsOf: 'Son okuma',
        tvl: 'Kilitli toplam değer',
        holder: 'Tutan adres',
        breakdown: 'Bu rakamı ne oluşturuyor',
        unavailable: 'Bir veri yüklenemedi. Kaynağı yanıt verir vermez geri gelir.'
    },

    chain:
    {
        title: 'Ağ bilgileri',
        subtitle: 'Nura Chain\'i cüzdanına elle eklemek için gereken her şey.',
        networkName: 'Ağ adı',
        chainId: 'Zincir kimliği',
        rpcUrl: 'RPC uç noktası',
        explorerUrl: 'Blok gezgini',
        nativeToken: 'Yerel token',
        blockTime: 'Blok süresi',
        copy: 'Kopyala',
        copied: 'Kopyalandı',
        provisional: 'Geçici değerler. Para göndermeden önce resmî duyuruyla karşılaştır.'
    },

    addChain:
    {
        cta: 'Nura Chain\'i cüzdana ekle',
        done: 'Cüzdanına eklendi',
        failed: 'Eklenemedi',
        pick: 'Bir cüzdan seçin',
        get: 'Edin',
        detected: 'Bulundu',
        openApp: 'Uygulamayı aç',
        mismatch: 'Cüzdanınızda bu zincir kimliği başka bir tokenle kayıtlı. Oradan silin ya da aşağıdaki değerleri kullanın.',
        unanswered: 'Nura Wallet yanıt vermedi. Uygulamayı bu cihaza kurup tekrar deneyin.'
    },

    wallet:
    {
        title: 'Nura Wallet',
        subtitle: 'Tek cüzdan, tüm cihazların.',
        platforms: 'Platformlar',
        comingSoon: 'Çok yakında',
        allDownloads: 'Tüm sürümler ve mimariler GitHub\'da',
        features:
        {
            selfCustody: 'Öz saklama',
            selfCustodyBody: 'Özel anahtarların cihazından asla çıkmaz. İstesek bile varlıklarını harcayamayız.',
            speed: 'Hız için tasarlandı',
            speedBody: 'Tek dokunuşla imzala ve gönder. Bekleme yok, aracı yok.',
            openSource: 'Açık kaynak',
            openSourceBody: 'Paranı tutan kodu kendin oku. Her sürüm yeniden üretilebilir ve imzalıdır.'
        }
    },

    blog:
    {
        title: 'Blog',
        subtitle: 'Sürüm notları, ağ güncellemeleri ve inşa ettiklerimiz.',
        all: 'Blog',
        empty: 'Henüz yazı yok',
        emptyHint: 'Duyurular ve sürüm notları burada görünecek.',
        readMore: 'Oku',
        readNext: 'Sıradaki yazılar',
        published: 'Yayımlandı',
        updated: 'Güncellendi',
        everyTag: 'Tümü',
        notFound: 'Böyle bir yazı yok',
        notFoundHint: 'Adı değişmiş olabilir. Yayımladığımız her şey blogda.',
        loading: 'Yükleniyor',
        notTranslated: 'Henüz sizin dilinizde mevcut değil.',
        availableIn: 'Şu dillerde var'
    },

    pagination:
    {
        label: 'Sayfalama',
        first: 'Ilk sayfa',
        previous: 'Onceki sayfa',
        next: 'Sonraki sayfa',
        last: 'Son sayfa',
        page: 'Sayfa'
    },

    toast:
    {
        dismiss: 'Kapat',
        copyFailed: 'Kopyalanamadi. Degeri secip elle kopyalayin.'
    },

    roadmap:
    {
        title: 'Yol haritasi',
        subtitle: 'Yapilanlar, yapilmakta olanlar ve sirada olanlar.',
        status:
        {
            done: 'Tamamlandi',
            now: 'Devam ediyor',
            next: 'Planlandi'
        },
        // Keyed by the ids in ROADMAP. Empty while ROADMAP is: a milestone added there
        // fails the build until its line exists in all ten tables.
        milestones: {}
    },

    whitepaper:
    {
        revision: 'Revizyon',
        download: 'PDF\'i indir',
        downloadHint: 'Belgenin tamamı, baskı için dizilmiş, okuduğunuz dilde.',
        failed: 'Teknik doküman yüklenemedi. Yeniden denemek için sayfayı yenileyin.'
    },

    explorer:
    {
        title: 'Nura Explorer',
        subtitle: 'Ağdaki her bloğu, işlemi veya adresi takip et.',
        cta: 'Gezgini aç'
    },

    social:
    {
        title: 'Topluluğa katıl',
        subtitle: 'Sürüm notları, yol haritası tartışmaları ve destek, hepsi açıkta.'
    },

    footer:
    {
        tagline: 'Açık, güvenli, emniyetli ve merkeziyetsiz bir blok zinciri.',
        product: 'Ürün',
        resources: 'Kaynaklar',
        builtWith: 'Şununla yapıldı:',
        rights: 'Tüm hakları saklıdır.'
    }
};
