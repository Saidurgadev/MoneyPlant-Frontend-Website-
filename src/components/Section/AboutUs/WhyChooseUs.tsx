import Image from "next/image";
import React from "react";

const features = [
  {
    icon: (
      <Image
        src="/tradingIcon.png"
        alt="Feature Icon"
        className="w-10 h-10"
        width={100}
        height={100}
      />
    ),
    title: "Offering Competitive Spreads",
  },
  {
    icon: (
      <Image
        src="/clientFunds.png"
        alt="Feature Icon"
        className="w-10 h-10"
        width={100}
        height={100}
      />
    ),
    title: "Safety of Client Funds",
  },
  {
    icon: (
      <Image
        src="/ultraFast.png"
        alt="Feature Icon"
        className="w-10 h-10"
        width={100}
        height={100}
      />
    ),
    title: "Ultra Fast Execution",
  },
  {
    icon: (
      <Image
        src="/metaTrader.png"
        alt="Feature Icon"
        className="w-10 h-10"
        width={100}
        height={100}
      />
    ),
    title: "New & Improved MetaTrader",
  },
  {
    icon: (
      <Image
        src="/referringFriends.png"
        alt="Feature Icon"
        className="w-10 h-10"
        width={100}
        height={100}
      />
    ),
    title: "Earn Money by Referring Friends",
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section
      className="py-12 px-6 sm:px-12 md:px-20 lg:px-32"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--heading-color)",
      }}
    >
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2
          className="text-2xl sm:text-3xl lg:text-5xl font-semibold mb-4"
          style={{ color: "var(--primary-color)" }}
        >
          WHY CHOOSE <span className="font-bold">MONEYPLANT?</span>
        </h2>

        <p
          style={{
            color: "var(--subtext-color)",
            fontWeight: "normal",
            fontSize: "20px",
          }}
          className="max-w-3xl mx-auto"
        >
          We have a well developed and diverse set of offerings that will enable
          you to choose your own financial instruments according to your trading
          preferences. We provide customized trading journeys and help you
          figure out the trading platform that would suit you the best according
          to your funding methods.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {features.map(({ icon, title }) => (
          <div key={title} className="flex items-center space-x-4">
            <div
              className="w-16 h-16 flex items-center justify-center rounded-full"
              style={{ border: "2px solid var(--primary-color)" }}
            >
              {icon}
            </div>
            <h3
              className="text-lg font-semibold"
              style={{ color: "var(--subtext-color)" }}
            >
              {title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
