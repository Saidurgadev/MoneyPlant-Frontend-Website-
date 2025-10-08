// ForexTradingComponent.tsx
import React from "react";
import Image from "next/image";
import DummySection from "./DummySection";

// Feature icons/cards
const features = [
  {
    text: "Use leverage to trade shares",
    icon: (
      <Image
        src="/leverageImg.png"
        alt="leverageImg"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Low margin requirements",
    icon: (
      <Image
        src="/lowMarginImg.png"
        alt="low margin image"
        width={64}
        height={64}
        className="mx-auto mb-4"
      />
    ),
  },
  {
    text: "Buy and sell at the time",
    icon: (
      <Image
        src="/buysell.png"
        alt="buysell"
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
// --------------------------


// Main Forex Section
const SharesSection: React.FC = () => {

  return (
    <div
      className="min-h-screen font-sans py-12 px-4 sm:px-6 lg:px-8 mt-20"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1
            className="text-4xl font-extrabold tracking-wider"
            style={{ color: "var(--primary-color)" }}
          >
            TRADING SHARES
          </h1>
          <p
            className="mt-4 text-base max-w-3xl mx-auto"
            style={{ color: "var(--subtext-color)" }}
          >
            A share or stock is a document issued by a company, which entitles
            its holder to be one of the owners of the company. A share is issued
            by a company or can be purchased from the stock market. By
            purchasing a share you can earn a portion of the company and by
            selling the shares you get capital gain.
            <br /> Share CFDs, or Share CFD trading, creates a unique
            opportunity to speculate on the share price movements of publicly
            listed companies traded on exchanges such as DAX, FTSE, NYSE and
            NASDAQ, without the need to own the underlying stock. You can even
            take advantage of market conditions when shares are trending in
            bearish territory.
          </p>
        </header>

        {/* Features Grid */}
        <section className="mt-12">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <FeatureCard key={feature.text} {...feature} />
            ))}
          </div>
        </section>

        {/* Contract Size / Tables */}
        <section className="mt-16 text-center">
          <h2
            className="text-2xl font-bold mb-6"
            style={{ color: "var(--primary-color)" }}
          >
            SHARES
          </h2>
          <p
            className="text-xl font-medium mb-8"
            style={{ color: "var(--heading-color)" }}
          >
            Trade CFDs on the world´s most famous blue-chips global companies
          </p>
        </section>
      </div>
      <DummySection />
    </div>
  
  );
};

export default SharesSection;
