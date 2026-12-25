/**
 * The articles this repository publishes, in the order they are seeded.
 *
 * Order is not display order - the blog sorts by publication date - but it IS the tiebreak
 * within one date, reversed: an article listed later reads as the newer of two that share a
 * timestamp. The hub article comes first because the evergreen cluster was written as one
 * batch and shares its dates; the topical articles below each carry a date of their own.
 */
import { article as addNuraChainToYourWallet } from './add-nura-chain-to-your-wallet/article.ts';
import { article as aiAgentPaymentsCardsAndX402 } from './ai-agent-payments-cards-and-x402/article.ts';
import { article as aiAgentsOnchainPaymentsX402 } from './ai-agents-onchain-payments-x402/article.ts';
import { article as bitcoinCovenantsOpCatCtv } from './bitcoin-covenants-op-cat-ctv/article.ts';
import { article as bitcoinEtfInflowsQ32026 } from './bitcoin-etf-inflows-q3-2026/article.ts';
import { article as bitgetHackNorthKorea } from './bitget-hack-north-korea/article.ts';
import { article as blastL2ShutdownWithdrawals } from './blast-l2-shutdown-withdrawals/article.ts';
import { article as buildADappOnNuraChain } from './build-a-dapp-on-nura-chain/article.ts';
import { article as chinaNationalBlockchainNetwork } from './china-national-blockchain-network/article.ts';
import { article as circleArcMainnetStablecoinChain } from './circle-arc-mainnet-stablecoin-chain/article.ts';
import { article as clarityActSenateVoteFails } from './clarity-act-senate-vote-fails/article.ts';
import { article as connectToNuraChainRpc } from './connect-to-nura-chain-rpc/article.ts';
import { article as coreLightningUpgradeWarning } from './core-lightning-upgrade-warning/article.ts';
import { article as createAnErc20TokenOnNuraChain } from './create-an-erc-20-token-on-nura-chain/article.ts';
import { article as crossChainIntentsErc7683 } from './cross-chain-intents-erc-7683/article.ts';
import { article as defiTvlQ32026 } from './defi-tvl-q3-2026/article.ts';
import { article as deployASmartContractOnNuraChain } from './deploy-a-smart-contract-on-nura-chain/article.ts';
import { article as eip7702SmartAccounts } from './eip-7702-smart-accounts/article.ts';
import { article as ethereumGlamsterdamDelayEip8037 } from './ethereum-glamsterdam-delay-eip-8037/article.ts';
import { article as ethereumGlamsterdamUpgrade } from './ethereum-glamsterdam-upgrade/article.ts';
import { article as fireblocksVisaAcquisitionReport } from './fireblocks-visa-acquisition-report/article.ts';
import { article as geniusAct10BillionStablecoinRule } from './genius-act-10-billion-stablecoin-rule/article.ts';
import { article as geniusActStablecoinRules } from './genius-act-stablecoin-rules/article.ts';
import { article as howToUseNuraChainExplorer } from './how-to-use-nura-chain-explorer/article.ts';
import { article as hsbcRedcoinHkdStablecoin } from './hsbc-redcoin-hkd-stablecoin/article.ts';
import { article as imfTokenizationRisks2026 } from './imf-tokenization-risks-2026/article.ts';
import { article as jpmorganTokenizedMoneyMarketFundsSolana } from './jpmorgan-tokenized-money-market-funds-solana/article.ts';
import { article as ledgerHardwareWalletImplantCryptobilis } from './ledger-hardware-wallet-implant-cryptobilis/article.ts';
import { article as liquidNetworkExploitExplained } from './liquid-network-exploit-explained/article.ts';
import { article as micaBankCryptoCustodyEurope } from './mica-bank-crypto-custody-europe/article.ts';
import { article as nuraChainEvmCompatibility } from './nura-chain-evm-compatibility/article.ts';
import { article as nuraCoinTokenomics } from './nura-coin-tokenomics/article.ts';
import { article as postQuantumBlockchain2029 } from './post-quantum-blockchain-2029/article.ts';
import { article as predictionMarketsNewYorkLawsuit } from './prediction-markets-new-york-lawsuit/article.ts';
import { article as pumpFunFomoCrossChainBridges } from './pump-fun-fomo-cross-chain-bridges/article.ts';
import { article as railwayBreachCryptoTheft19Chains } from './railway-breach-crypto-theft-19-chains/article.ts';
import { article as secCryptoCustodyProposal } from './sec-crypto-custody-proposal/article.ts';
import { article as solanaAlpenglowUpgrade } from './solana-alpenglow-upgrade/article.ts';
import { article as southKoreaTokenizedSecurities2027 } from './south-korea-tokenized-securities-2027/article.ts';
import { article as tokenUnlocksAndSupplySchedules } from './token-unlocks-and-supply-schedules/article.ts';
import { article as tokenizedDepositsSwiftWeekendPayment } from './tokenized-deposits-swift-weekend-payment/article.ts';
import { article as tokenizedStocksOnchainTrading } from './tokenized-stocks-onchain-trading/article.ts';
import { article as tokenizedTreasuriesRwa2026 } from './tokenized-treasuries-rwa-2026/article.ts';
import { article as visaMastercardCryptoWalletPayments } from './visa-mastercard-crypto-wallet-payments/article.ts';
import { article as whatGasActuallyCostsIn2026 } from './what-gas-actually-costs-in-2026/article.ts';
import { article as whatIsNuraChain } from './what-is-nura-chain/article.ts';
import { article as whyAuditedContractsGetDrained } from './why-audited-contracts-get-drained/article.ts';
import { article as whyBuildOnAnEvmCompatibleChain } from './why-build-on-an-evm-compatible-chain/article.ts';
import { article as whySoManyEvmChains } from './why-so-many-evm-chains/article.ts';
import { article as zkevmProofsEthereumEip8025 } from './zkevm-proofs-ethereum-eip-8025/article.ts';

import { article as whatIsBaziche } from './what-is-baziche/article.ts';
import { article as bazicheOnlineGames } from './baziche-online-games/article.ts';
import { article as playHokmOnline } from './play-hokm-online/article.ts';
import { article as playBackgammonOnline } from './play-backgammon-online/article.ts';
import { article as backgammonDoublingCube } from './backgammon-doubling-cube/article.ts';
import { article as playLudoOnline } from './play-ludo-online/article.ts';
import { article as ludoRulesAndTeamPlay } from './ludo-rules-and-team-play/article.ts';
import { article as playChessOnline } from './play-chess-online/article.ts';
import { article as turnBasedGamesOnline } from './turn-based-games-online/article.ts';
import { article as playGamesWithFriendsOnline } from './play-games-with-friends-online/article.ts';
import { article as bazicheLeaderboardsAndSeasons } from './baziche-leaderboards-and-seasons/article.ts';
import { article as whyBaziche } from './why-baziche/article.ts';
import { article as bazicheOpenSource } from './baziche-open-source/article.ts';
import { article as bazicheNoPayToWin } from './baziche-no-pay-to-win/article.ts';
import { article as bazicheDiamondsAndShop } from './baziche-diamonds-and-shop/article.ts';
import { article as bazichePrivacyAndSafety } from './baziche-privacy-and-safety/article.ts';
import { article as earnMoneyWithBaziche } from './earn-money-with-baziche/article.ts';

import type { Article } from './types.ts';

export const ARTICLES: readonly Article[] = [
    whatIsNuraChain,
    nuraChainEvmCompatibility,
    connectToNuraChainRpc,
    addNuraChainToYourWallet,
    deployASmartContractOnNuraChain,
    createAnErc20TokenOnNuraChain,
    howToUseNuraChainExplorer,
    buildADappOnNuraChain,
    nuraCoinTokenomics,
    whyBuildOnAnEvmCompatibleChain,

    // Topical, newest last. Each carries its own publishedAt, so this block's order
    // only matters to a reader of this file.
    tokenUnlocksAndSupplySchedules,
    whatGasActuallyCostsIn2026,
    whySoManyEvmChains,
    crossChainIntentsErc7683,
    whyAuditedContractsGetDrained,
    tokenizedTreasuriesRwa2026,
    aiAgentsOnchainPaymentsX402,
    geniusActStablecoinRules,
    eip7702SmartAccounts,
    ethereumGlamsterdamUpgrade,

    // The news batch of early October 2026: each reports a dated event, and none is dated
    // earlier than the event it reports.
    southKoreaTokenizedSecurities2027,
    tokenizedDepositsSwiftWeekendPayment,
    liquidNetworkExploitExplained,
    postQuantumBlockchain2029,
    clarityActSenateVoteFails,
    circleArcMainnetStablecoinChain,
    micaBankCryptoCustodyEurope,
    zkevmProofsEthereumEip8025,
    aiAgentPaymentsCardsAndX402,
    solanaAlpenglowUpgrade,
    defiTvlQ32026,
    predictionMarketsNewYorkLawsuit,
    geniusAct10BillionStablecoinRule,
    bitcoinEtfInflowsQ32026,
    bitgetHackNorthKorea,
    bitcoinCovenantsOpCatCtv,
    coreLightningUpgradeWarning,
    secCryptoCustodyProposal,
    tokenizedStocksOnchainTrading,
    blastL2ShutdownWithdrawals,

    // The news batch of 23 October 2026: each reports a dated event, and none is dated
    // earlier than the event it reports.
    ledgerHardwareWalletImplantCryptobilis,
    hsbcRedcoinHkdStablecoin,
    visaMastercardCryptoWalletPayments,
    fireblocksVisaAcquisitionReport,
    jpmorganTokenizedMoneyMarketFundsSolana,
    chinaNationalBlockchainNetwork,
    imfTokenizationRisks2026,
    railwayBreachCryptoTheft19Chains,
    ethereumGlamsterdamDelayEip8037,
    pumpFunFomoCrossChainBridges,

    // The Baziche cluster of 10 December 2026: baziche.com, the games site built on NuraChain.
    // Every fact about it was read that day from the site's own interface and public catalogue,
    // and none of it describes paid tables or markets, which the live catalogue has switched off.
    // The hub is last so it reads as the newest of a batch that shares one timestamp.
    earnMoneyWithBaziche,
    bazichePrivacyAndSafety,
    bazicheDiamondsAndShop,
    bazicheNoPayToWin,
    bazicheOpenSource,
    whyBaziche,
    bazicheLeaderboardsAndSeasons,
    playGamesWithFriendsOnline,
    turnBasedGamesOnline,
    playChessOnline,
    ludoRulesAndTeamPlay,
    playLudoOnline,
    backgammonDoublingCube,
    playBackgammonOnline,
    playHokmOnline,
    bazicheOnlineGames,
    whatIsBaziche
];
