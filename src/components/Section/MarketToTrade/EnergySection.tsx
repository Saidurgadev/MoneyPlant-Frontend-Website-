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
    text: "Low Commissions",
    icon: (
      <Image
        src="/lowcommissions.png"
        alt="lowcommissions"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "No Overnight Charges",
    icon: (
      <Image
        src="/noOvernight.png"
        alt="nohidden"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Low Margin Requirements",
    icon: (
      <Image
        src="/lowMargin.png"
        alt="lowMargin"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Greater Price Movements",
    icon: (
      <Image
        src="/greaterPrice.png"
        alt="greaterPrice"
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
const PreciusMetalsSection: React.FC = () => {
  return (
    <div
      className="min-h-screen font-sans py-12 px-4 sm:px-6 lg:px-8 mt-20"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1
            className="text-4xl font-extrabold tracking-wider "
            style={{ color: "var(--primary-color)" }}
          >
            TRADING ENERGY
          </h1>
          <p
            className="mt-4 text-base max-w-3xl mx-auto"
            style={{ color: "var(--subtext-color)" }}
          >
            OPEC or The Organization of the Petroleum Exporting Countries
            control a major part of the supply, and hence they control the price
            of Oil and its derivatives. Energy trading a always-on market,
            therefore the prices are always changing, which makes it an ideal
            instrument for several traders.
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

        <div className="flex items-center justify-center mt-8">
          <h2
            className="text-4xl font-extrabold tracking-wider heading-font"
            style={{ color: "var(--primary-color)" }}
          >
            ENERGIES TRADING CONDITIONS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 text-center mb-12 mt-20">
          {/* Box 1: SYMBOL */}
          <div className="bg-white p-6 shadow-lg rounded-xl">
            <h2
              className="text-lg font-bold  mb-4"
              style={{ color: "var(--primary-color)" }}
            >
              SYMBOL
            </h2>
            <div className="space-y-3">
              <p className="text-xl font-semibold text-gray-800">CRUDE(CL)</p>
              <p className="text-xl font-semibold text-gray-800">BRENT(BR)</p>
              <p className="text-xl font-semibold text-gray-800">
                NATURAL GAS(NG)
              </p>
            </div>
          </div>

          {/* Box 2: MINIMUM LOT */}
          <div className="bg-white p-6 shadow-lg rounded-xl">
            <h2
              className="text-lg font-bold mb-4"
              style={{ color: "var(--primary-color)" }}
            >
              DESCRIPTION
            </h2>
            <div className="space-y-3">
              <p className="text-xl font-semibold text-gray-800">Crude oil</p>
              <p className="text-xl font-semibold text-gray-800">
                Brent crude oil
              </p>
              <p className="text-xl font-semibold text-gray-800">Natural Gas</p>
            </div>
          </div>

          {/* Box 3: CONTRACT SIZE */}
          <div className="bg-white p-6 shadow-lg rounded-xl">
            <h2
              className="text-lg font-bold mb-4 "
              style={{ color: "var(--primary-color)" }}
            >
              Margin
            </h2>
            <div className="space-y-3">
              <p className="text-xl font-semibold text-gray-800">
                $1000 per 1 Lot
              </p>
              <p className="text-xl font-semibold text-gray-800">
                $1000 per 1 Lot
              </p>
              <p className="text-xl font-semibold text-gray-800">
                $1000 per 1 Lot
              </p>
            </div>
          </div>
          <div className="bg-white p-6 shadow-lg rounded-xl">
            <h2
              className="text-lg font-bold mb-4 "
              style={{ color: "var(--primary-color)" }}
            >
              Minimum lot
            </h2>
            <div className="space-y-3">
              <p className="text-xl font-semibold text-gray-800">0.01</p>
              <p className="text-xl font-semibold text-gray-800">0.01</p>
              <p className="text-xl font-semibold text-gray-800">0.01</p>
            </div>
          </div>
        </div>
        {/* ---------------------------------- */}
      </div>
    </div>
  );
};

export default PreciusMetalsSection;
