// ForexTradingComponent.tsx
import React from "react";
import Image from "next/image";

// Currency pair type
interface CurrencyPair {
  symbol: string;
  minTradeSize: number;
}

// Currency pair data
const leftPairs: CurrencyPair[] = [
  { symbol: "AUDUSD", minTradeSize: 0.01 },
  { symbol: "EURUSD", minTradeSize: 0.01 },
  { symbol: "GBPUSD", minTradeSize: 0.01 },
  { symbol: "USDJPY", minTradeSize: 0.01 },
  { symbol: "USDCAD", minTradeSize: 0.01 },
  { symbol: "USDCHF", minTradeSize: 0.01 },
  { symbol: "NZDUSD", minTradeSize: 0.01 },
  { symbol: "AUDCHF", minTradeSize: 0.01 },
  { symbol: "AUDCAD", minTradeSize: 0.01 },
  { symbol: "AUDJPY", minTradeSize: 0.01 },
  { symbol: "AUDNZD", minTradeSize: 0.01 },
  { symbol: "CADJPY", minTradeSize: 0.01 },
  { symbol: "CADCHF", minTradeSize: 0.01 },
  { symbol: "CHFJPY", minTradeSize: 0.01 },
];

const rightPairs: CurrencyPair[] = [
  { symbol: "EURAUD", minTradeSize: 0.01 },
  { symbol: "EURCAD", minTradeSize: 0.01 },
  { symbol: "EURCHF", minTradeSize: 0.01 },
  { symbol: "EURGBP", minTradeSize: 0.01 },
  { symbol: "EURNZD", minTradeSize: 0.01 },
  { symbol: "EURJPY", minTradeSize: 0.01 },
  { symbol: "GBPAUD", minTradeSize: 0.01 },
  { symbol: "GBPCAD", minTradeSize: 0.01 },
  { symbol: "GBPCHF", minTradeSize: 0.01 },
  { symbol: "GBPJPY", minTradeSize: 0.01 },
  { symbol: "GBPNZD", minTradeSize: 0.01 },
  { symbol: "NZDCAD", minTradeSize: 0.01 },
  { symbol: "NZDCHF", minTradeSize: 0.01 },
  { symbol: "NZDJPY", minTradeSize: 0.01 },
];

// Feature icons/cards
const features = [
  {
    text: "Trade over +30 currencies pairs",
    icon: (
      <Image
        src="/tradeover.png"
        alt="tradeover"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Competitive Spreads",
    icon: (
      <Image
        src="/competitiveSpreads.png"
        alt="competitiveSpreads"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "1:500 Leverage",
    icon: (
      <Image
        src="/leverage.png"
        alt="leverage"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Fixed Spreads & Variable Spreads",
    icon: (
      <Image
        src="/fixedSpreads.png"
        alt="fixedSpreads"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Zero Commission",
    icon: (
      <Image
        src="/Zero.png"
        alt="Zero"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "No Hidden Charges",
    icon: (
      <Image
        src="/nohidden.png"
        alt="nohidden"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Open 24 Hours 5 days a week",
    icon: (
      <Image
        src="/open24hours.png"
        alt="open24hours"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Deep Interbank Liquidity",
    icon: (
      <Image
        src="/deepInterbank.png"
        alt="deepInterbank"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
];

// Feature Card
const FeatureCard: React.FC<{ text: string; icon: React.ReactNode }> = ({
  text,
  icon,
}) => (
  <div className="flex flex-col items-center p-4">
    <div className="mb-2">{icon}</div>
    <p
      className="text-center text-sm font-medium"
      style={{ color: "var(--subtext-color)" }}
    >
      {text}
    </p>
  </div>
);

// Currency Table
const CurrencyTable: React.FC<{ data: CurrencyPair[] }> = ({ data }) => (
  <div className="w-full lg:w-1/2 p-2">
    <div
      className="grid grid-cols-2 text-center text-sm font-semibold uppercase py-3 rounded-t-lg"
      style={{ color: "var(--heading-color)", backgroundColor: "var(--card)" }}
    >
      <div>SYMBOL</div>
      <div>MINIMUM TRADE SIZE</div>
    </div>
    <div
      style={{ borderColor: "var(--border)" }}
      className="border border-t-0 rounded-b-lg"
    >
      {data.map((pair, index) => (
        <div
          key={pair.symbol}
          className={`grid grid-cols-2 text-center py-2 text-sm ${
            index % 2 === 0 ? "" : ""
          }`}
          style={{
            color: "var(--list-text-color)",
            backgroundColor:
              index % 2 === 0 ? "var(--background)" : "var(--card)",
          }}
        >
          <div>{pair.symbol}</div>
          <div>{pair.minTradeSize.toFixed(2)}</div>
        </div>
      ))}
    </div>
  </div>
);

// Main Forex Section
const ForexSection: React.FC = () => {
  return (
    <div
      className="min-h-screen font-sans py-12 px-4 sm:px-6 lg:px-8 mt-20"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1
            className="text-4xl font-extrabold tracking-wider"
            style={{ color: "var(--heading-color)" }}
          >
            TRADING FOREX
          </h1>
          <p
            className="mt-4 text-base max-w-3xl mx-auto"
            style={{ color: "var(--subtext-color)" }}
          >
            Foreign Exchange offers traders to exchange currencies with one
            another globally. This offers high liquidity and allows to trade in
            larger volumes.
          </p>
        </header>

        {/* Features Grid */}
        <section className="mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature) => (
              <FeatureCard key={feature.text} {...feature} />
            ))}
          </div>
        </section>

        {/* Contract Size / Tables */}
        <section className="mt-16 text-center">
          <h2
            className="text-2xl font-bold mb-6"
            style={{ color: "var(--heading-color)" }}
          >
            CONTRACT SIZE
          </h2>
          <p
            className="text-xl font-medium mb-8"
            style={{ color: "var(--primary-color)" }}
          >
            (1 lot = 100,000 base units)
          </p>

          <div className="flex flex-col lg:flex-row justify-center lg:space-x-8">
            <CurrencyTable data={leftPairs} />
            <CurrencyTable data={rightPairs} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default ForexSection;
