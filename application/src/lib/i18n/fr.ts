import type { Strings } from './types';

export const fr: Strings =
{
    languageName: 'Français',

    brand: 'Nura Chain',

    meta:
    {
        homeTitle: 'Nura Chain (NURA) — blockchain ouverte compatible EVM',
        homeDescription: 'Nura Chain est une blockchain ouverte, décentralisée et compatible EVM (chain ID 1020) : endpoint RPC, explorateur de blocs, tokenomics NURA et Nura Wallet.',
        blogTitle: 'Blog Nura Chain — guides et actualité blockchain expliquée',
        blogDescription: 'Guides sur Nura Chain, son endpoint RPC, l’explorateur et les contrats intelligents, et actualité blockchain expliquée avec des chiffres datés et sourcés.'
    },

    nav:
    {
        tokenomics: 'Tokenomics',
        chain: 'Réseau',
        wallet: 'Portefeuille',
        swap: 'Swap',
        explorer: 'Explorateur',
        social: 'Communauté',
        download: 'Télécharger',
        whitepaper: 'Livre blanc',
        language: 'Langue',
        skipToContent: 'Aller au contenu',
        openMenu: 'Ouvrir le menu',
        closeMenu: 'Fermer le menu'
    },

    theme:
    {
        label: 'Thème',
        dark: 'Sombre',
        light: 'Clair'
    },

    hero:
    {
        headline: 'Vos clés. Vos jetons. Vous décidez.',
        subhead: 'Nura Wallet garde vos actifs entre vos mains, pas sur le serveur de quelqu\'un d\'autre. Rapide, ouvert et conçu pour ceux qui lisent les petites lignes.',
        primaryCta: 'Télécharger Nura Wallet',
        secondaryCta: 'Explorer le réseau'
    },

    tokenomics:
    {
        title: 'Tokenomics',
        subtitle: 'Où va chaque jeton, et quand il est débloqué.',
        totalSupply: 'Offre totale',
        circulating: 'En circulation',
        allocation: 'Répartition',
        vesting: 'Calendrier de vesting',
        provisional: 'Chiffres provisoires, en attente de publication finale.',

        allocations:
        {
            liquidity: 'Liquidité',
            community: 'Communauté',
            publicSale: 'Vente publique',
            treasury: 'Trésorerie',
            airdrop: 'Airdrop'
        },

        notes:
        {
            liquidity: '50% de l\'offre totale seront consacrés sur un an à l\'apport et à la gestion de la liquidité. L\'objectif : une liquidité suffisante pour les échanges et un écosystème NURA plus stable.',
            community: '20% de l\'offre totale iront aux membres de la communauté sur un an. Cette part revient à celles et ceux qui, sans rien payer directement, font grandir NURA par leur activité, leur participation, le développement, la recommandation ou tout autre apport utile. L\'attribution intervient après examen et approbation du conseil de gestion.',
            publicSale: '10% de l\'offre totale est proposée en vente publique pour 24 000 USD au total. Cette part compte 100 000 000 de jetons, soit 0,00024 USD par NURA.',
            treasury: '10% de l\'offre totale iront à la trésorerie NURA. Sur un an et sous la supervision du conseil de gestion, cette part finance le développement de l\'écosystème, l\'infrastructure, les produits, les partenariats et les autres besoins du projet.',
            airdrop: '10% de l\'offre totale de NURA seront distribués en airdrop sur un an. Les bénéficiaires seront identifiés via des canaux et des communautés sélectionnés, et l\'attribution finale est confirmée par le conseil de gestion.'
        },

        moreAbout: 'En savoir plus :'
    },

    network:
    {
        title: 'Activité du réseau',
        subtitle: 'Lu en direct depuis le RPC, l\'explorateur et le swap Nura, avec une minute de cache.',
        blockHeight: 'Hauteur de bloc',
        transactions: 'Transactions totales',
        price: 'Prix du NURA',
        priceNote: 'À propos de ce prix',
        priceThin: 'Coté par le pool Nura Swap. Ce pool est petit : une seule transaction peut déplacer fortement ce chiffre. C\'est un prix de marché, pas une cotation en bourse.',
        priceSource: 'Source',
        priceAsOf: 'Dernière lecture',
        tvl: 'Valeur totale verrouillée',
        holder: 'Détenu par',
        breakdown: 'Ce qui compose ce chiffre',
        unavailable: 'Un chiffre n\'a pas pu être chargé. Il revient dès que sa source répond.'
    },

    chain:
    {
        title: 'Informations réseau',
        subtitle: 'Tout ce qu\'il faut pour ajouter Nura Chain à votre portefeuille à la main.',
        networkName: 'Nom du réseau',
        chainId: 'ID de chaîne',
        rpcUrl: 'Endpoint RPC',
        explorerUrl: 'Explorateur de blocs',
        nativeToken: 'Jeton natif',
        blockTime: 'Temps de bloc',
        copy: 'Copier',
        copied: 'Copié',
        provisional: 'Valeurs provisoires. Vérifiez-les dans l\'annonce officielle avant d\'envoyer des fonds.'
    },

    addChain:
    {
        cta: 'Ajouter Nura Chain au portefeuille',
        done: 'Ajoutée à votre portefeuille',
        failed: 'Échec de l\'ajout',
        pick: 'Choisissez un portefeuille',
        get: 'Obtenir',
        detected: 'Détecté',
        openApp: 'Ouvrir l\'app',
        mismatch: 'Votre portefeuille a déjà cet id de chaîne avec un autre jeton. Supprimez-le là-bas ou utilisez les valeurs ci-dessous.',
        unanswered: 'Nura Wallet n\'a pas répondu. Installez-le sur cet appareil, puis réessayez.'
    },

    wallet:
    {
        title: 'Nura Wallet',
        subtitle: 'Un portefeuille, sur tous vos appareils.',
        platforms: 'Plateformes',
        comingSoon: 'Bientôt disponible',
        allDownloads: 'Toutes les versions et architectures sur GitHub',
        features:
        {
            selfCustody: 'Auto-conservation',
            selfCustodyBody: 'Vos clés privées ne quittent jamais votre appareil. Nous ne pourrions pas dépenser vos fonds même si nous le voulions.',
            speed: 'Conçu pour la vitesse',
            speedBody: 'Signez et diffusez en un geste. Pas d\'attente, pas d\'intermédiaire.',
            openSource: 'Open source',
            openSourceBody: 'Lisez le code qui garde votre argent. Chaque version est reproductible et signée.'
        }
    },

    blog:
    {
        title: 'Blog',
        subtitle: 'Notes de version, actualités du réseau, et ce que nous construisons.',
        all: 'Blog',
        empty: 'Pas encore d’articles',
        emptyHint: 'Les annonces et les notes de version apparaîtront ici.',
        readMore: 'Lire',
        readNext: 'À lire ensuite',
        published: 'Publié',
        updated: 'Mis à jour',
        everyTag: 'Tout',
        notFound: 'Cet article n’existe pas',
        notFoundHint: 'Il a peut-être été renommé. Tout ce que nous avons publié est sur le blog.',
        loading: 'Chargement',
        notTranslated: 'Pas encore disponible dans votre langue.',
        availableIn: 'Disponible en'
    },

    pagination:
    {
        label: 'Pagination',
        first: 'Premiere page',
        previous: 'Page precedente',
        next: 'Page suivante',
        last: 'Derniere page',
        page: 'Page'
    },

    toast:
    {
        dismiss: 'Fermer',
        copyFailed: 'Copie impossible. Selectionnez la valeur et copiez-la a la main.'
    },

    roadmap:
    {
        title: 'Feuille de route',
        subtitle: 'Ce qui est fait, ce qui se construit, et ce qui suit.',
        status:
        {
            done: 'Fait',
            now: 'En cours',
            next: 'Prevu'
        },
        // Keyed by the ids in ROADMAP. Empty while ROADMAP is: a milestone added there
        // fails the build until its line exists in all ten tables.
        milestones: {}
    },

    whitepaper:
    {
        revision: 'Révision',
        download: 'Télécharger le PDF',
        downloadHint: 'Le document complet, mis en page pour l\'impression, dans la langue que vous lisez.',
        failed: 'Le livre blanc n\'a pas pu être chargé. Rechargez la page pour réessayer.'
    },

    explorer:
    {
        title: 'Nura Explorer',
        subtitle: 'Suivez chaque bloc, transaction ou adresse du réseau.',
        cta: 'Ouvrir l\'explorateur'
    },

    social:
    {
        title: 'Rejoignez la communauté',
        subtitle: 'Notes de version, débats sur la feuille de route et support, au grand jour.'
    },

    footer:
    {
        tagline: 'Une blockchain ouverte, sûre, sécurisée et décentralisée.',
        product: 'Produit',
        resources: 'Ressources',
        builtWith: 'Construit avec',
        rights: 'Tous droits réservés.'
    }
};
