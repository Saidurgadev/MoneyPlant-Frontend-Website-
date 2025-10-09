// ForexTradingComponent.tsx
import React from "react";
import Image from "next/image";

// Currency pair type
interface CurrencyPair {
  symbol: string;
  minTradeSize: number;
}

// Feature icons/cards
const features = [
  {
    text: "Diversification Of Portfolio",
    icon: (
      <Image
        src="/diversification.png"
        alt="diversification"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Access to global economies",
    icon: (
      <Image
        src="/accessToGlobal.png"
        alt="access to global"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Zero Commissions",
    icon: (
      <Image
        src="/Zero.png"
        alt="zero"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Ability to short sell",
    icon: (
      <Image
        src="/abilitytoshort.png"
        alt="abilitytoshort"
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
// const CurrencyTable: React.FC<{ data: CurrencyPair[] }> = ({ data }) => (
//   <div className="w-full lg:w-1/2 p-2">
//     <div
//       className="grid grid-cols-2 text-center text-sm font-semibold uppercase py-3 rounded-t-lg"
//       style={{ color: "var(--heading-color)", backgroundColor: "var(--card)" }}
//     >
//       <div>SYMBOL</div>
//       <div>MINIMUM TRADE SIZE</div>
//     </div>
//     <div
//       style={{ borderColor: "var(--border)" }}
//       className="border border-t-0 rounded-b-lg"
//     >
//       {data.map((pair, index) => (
//         <div
//           key={pair.symbol}
//           className={`grid grid-cols-2 text-center py-2 text-sm ${
//             index % 2 === 0 ? "" : ""
//           }`}
//           style={{
//             color: "var(--list-text-color)",
//             backgroundColor:
//               index % 2 === 0 ? "var(--background)" : "var(--card)",
//           }}
//         >
//           <div>{pair.symbol}</div>
//           <div>{pair.minTradeSize.toFixed(2)}</div>
//         </div>
//       ))}
//     </div>
//   </div>
// );

// Main Forex Section
const IndicesSection: React.FC = () => {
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
            TRADING INDICES
          </h1>
          <p
            className="mt-4 text-base max-w-3xl mx-auto"
            style={{ color: "var(--subtext-color)" }}
          >
            Indices help traders identify which industry is booming and which
            one is not. Investors use indices to maintain a desired mix of
            shares of an industry in their portfolio to manage their risk.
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

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center mb-12 mt-20">
            {/* Box 1: SYMBOL */}
            <div className="bg-white p-6 shadow-lg rounded-xl">
              <h2
                className="text-lg font-bold  mb-4"
                style={{ color: "var(--primary-color)" }}
              >
                DESCRIPTION(INDEX)
              </h2>
              <div className="space-y-3">
                <p className="text-xl font-semibold text-gray-800">
                  GERMAN STOCK
                </p>
                <p className="text-xl font-semibold text-gray-800">DOW JONES</p>
                <p className="text-xl font-semibold text-gray-800">
                  E MINI DOW JONES
                </p>
                <p className="text-xl font-semibold text-gray-800">S&P 500</p>
                <p className="text-xl font-semibold text-gray-800">
                  E MINI S&P 500
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  NASDAQ 100
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  E-MINI NASDAQ 100
                </p>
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
                <p className="text-xl font-semibold text-gray-800">0.01</p>
                <p className="text-xl font-semibold text-gray-800">0.01</p>
                <p className="text-xl font-semibold text-gray-800">0.01</p>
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
                MARGIN
              </h2>
              <div className="space-y-3">
                <p className="text-xl font-semibold text-gray-800">
                  $1000 PER 1lot
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $2000 PER 1lot
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $1000 PER 1lot
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $2500 PER 1lot
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $1000 PER 1lot
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $2500 PER 1lot
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $1000 PER 1lot
                </p>
              </div>
            </div>
            {/* box4 */}
            <div className="bg-white p-6 shadow-lg rounded-xl">
              <h2
                className="text-lg font-bold mb-4"
                style={{ color: "var(--primary-color)" }}
              >
                TIMEINDEX WITH PER TIMEX
              </h2>
              <div className="space-y-3">
                <p className="text-xl font-semibold text-gray-800">
                  EUR 25 times Index
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $10 times Index
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $5 times Index
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $250 times Index
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $50 times Index
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $100 times Index
                </p>
                <p className="text-xl font-semibold text-gray-800">
                  $20 times Index
                </p>
              </div>
            </div>
            {/* ------------------------------------ */}
            {/* <div className="mt-16"> */}
          </div>
        </section>
      </div>
    </div>
  );
};

export default IndicesSection;
