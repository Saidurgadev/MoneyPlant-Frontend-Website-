// ForexTradingComponent.tsx
import React from "react";
import Image from "next/image";
import FaqAccordion from "./FaqAccordion";

// Currency pair type
interface CurrencyPair {
  symbol: string;
  minTradeSize: number;
}

// Feature icons/cards
const features = [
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
    text: "Highly Liquid",
    icon: (
      <Image
        src="/highlyliquid.png"
        alt="highlyliquid"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },

  {
    text: "Minimum Lot Size 1oz Gold & 50oz Silver",
    icon: (
      <Image
        src="/minimumlot.png"
        alt="minimumlot"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "No ReQuotes",
    icon: (
      <Image
        src="/norequotes.png"
        alt="norequotes"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },

  {
    text: "Long & Short Position in the same account",
    icon: (
      <Image
        src="/longshort.png"
        alt="longshort"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Ultra-low latency",
    icon: (
      <Image
        src="/ultralow.png"
        alt="ultralow"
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

// Main Forex Section
const PreciusMetalsSection: React.FC = () => {
  return (
    <div
      className="min-h-screen font-sans py-12 px-4 sm:px-6 lg:px-8 mt-20"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1
            className="text-4xl font-extrabold tracking-wider font-grotesk"
            style={{ color: "var(--primary-color)" }}
          >
            TRADING PRECIOUS METALS
          </h1>
          <p
            className="mt-4 text-base max-w-3xl mx-auto"
            style={{ color: "var(--subtext-color)" }}
          >
            Commodities have always been an important portion of a portfolio.
            Particularly, Gold and Silver trading are used to hedge the risk
            against relatively unstable market factors like political
            instability, dollar weakness, inflation, etc. since there metals are
            unaffected by market conditions.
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-12 mt-20">
          {/* Box 1: SYMBOL */}
          <div className="bg-white p-6 shadow-lg rounded-xl">
            <h2
              className="text-lg font-bold  mb-4"
              style={{ color: "var(--primary-color)" }}
            >
              SYMBOL
            </h2>
            <div className="space-y-3">
              <p className="text-xl font-semibold text-gray-800">AXUUSD</p>
              <p className="text-xl font-semibold text-gray-800">XAUUSD</p>
            </div>
          </div>

          {/* Box 2: MINIMUM LOT */}
          <div className="bg-white p-6 shadow-lg rounded-xl">
            <h2
              className="text-lg font-bold mb-4"
              style={{ color: "var(--primary-color)" }}
            >
              MINIMUM LOT
            </h2>
            <div className="space-y-3">
              <p className="text-xl font-semibold text-gray-800">0.01</p>
              <p className="text-xl font-semibold text-gray-800">0.01</p>
            </div>
          </div>

          {/* Box 3: CONTRACT SIZE */}
          <div className="bg-white p-6 shadow-lg rounded-xl">
            <h2
              className="text-lg font-bold mb-4 "
              style={{ color: "var(--primary-color)" }}
            >
              CONTRACT SIZE
            </h2>
            <div className="space-y-3">
              <p className="text-xl font-semibold text-gray-800">
                1 LOT = 5000 OZ
              </p>
              <p className="text-xl font-semibold text-gray-800">
                1 LOT = 100 OZ
              </p>
            </div>
          </div>
          {/* ------------------------------------ */}
          {/* <div className="mt-16"> */}
        </div>
        {/* ---------------------------------- */}
        <div className="mt-16 ">
          {/* --- Why Invest in Precious Metals Trading (Visible Answer) --- */}
          <div className="mb-8 p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded-lg">
            <div className="flex items-center text-lg font-semibold text-yellow-700 mb-3">
              <span className="mr-2 text-2xl">→</span>
              <p>Why should I invest in precious metals trading?</p>
            </div>
            <p className="text-gray-700 text-base leading-relaxed pl-4">
              {`There are multiple reasons why you should join the bandwagon of
              precious metals trading. Investors across the world call metal
              trading a **'Safe Haven'** as precious metals allow traders to
              hedge their investments against all kinds of market movements.`}
            </p>
            <p className="text-gray-700 text-base leading-relaxed mt-3 pl-4">
              Be it Gold, Silver or other (Platinum group metals), they are one
              of the best choices for traders looking for a good investment
              option.
            </p>
          </div>
        </div>
        <FaqAccordion />
      </div>
    </div>
  );
};

export default PreciusMetalsSection;
