import Image from "next/image";

// 🔹 Reusable Button Component
const ThemedButton = ({ label} : {label : string}) => {
  return (
    <button
      className="w-[260px] h-[70px] flex items-center justify-center rounded-[40px] font-normal shadow-md transition duration-300 text-button-text border hover:border-secondary border-primary bg-primary hover:bg-secondary"
    >
      {label}
    </button>
  );
};

export const MarketingSection = () => {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-24">
      {/* Top three columns */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-40 px-4 sm:px-6 lg:px-8">
        {/* Column 1 */}
        <div className="flex flex-col items-center">
          <h3 className="text-[28px] sm:text-[32px] font-extrabold text-primary text-center leading-tight mb-4 max-w-[415px]">
            Flexible Wallet Plans
          </h3>
          <p className="text-[18px] sm:text-[20px] font-normal text-secondary text-center leading-[28px] sm:leading-[32px] mb-6 max-w-[415px]">
            “Start trading with no deposit fees or brokerage. Pick a plan that
            suits your investment level.”
          </p>
          <ThemedButton label="Choose Wallet Plan" />
        </div>

        {/* Column 2 */}
        <div className="flex flex-col items-center">
          <h3 className="text-[28px] sm:text-[32px] font-extrabold text-primary text-center leading-tight mb-4 max-w-[415px]">
            Advanced Trading on MT5
          </h3>
          <p className="text-[18px] sm:text-[20px] font-normal text-secondary text-center leading-[28px] sm:leading-[32px] mb-6 max-w-[415px]">
            “Experience powerful tools with MetaTrader 5, tailored for every
            market move.”
          </p>
          <ThemedButton label="Explore Platform" />
        </div>

        {/* Column 3 */}
        <div className="flex flex-col items-center">
          <h3 className="text-[28px] sm:text-[32px] font-extrabold text-primary text-center leading-tight mb-4 max-w-[415px]">
            Earn More as a Pro Trader
          </h3>
          <p className="text-[18px] sm:text-[20px] font-normal text-secondary text-center leading-[28px] sm:leading-[32px] mb-6 max-w-[415px]">
            Join as a professional trader, earn commissions, and build your
            follower base.
          </p>
          <ThemedButton label="Become a Manager" />
        </div>
      </div>

      {/* Bottom section */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-12">
        {/* Left text */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-[36px] sm:text-[48px] md:text-[56px] font-extrabold leading-[1.2] text-subtext mb-8 max-w-[802px] mx-auto lg:mx-0">
            Grow Bigger with Smart,
            <br /> Diversified Portfolios
          </h2>

          <p className="text-[16px] sm:text-[18px] md:text-[20px] font-medium text-secondary leading-8 mb-10 max-w-[802px] mx-auto lg:mx-0">
            Trade crypto, currencies, and commodities using one seamless
            platform. Start building your wealth from anywhere.
          </p>

          {/* Icons row */}
          <div className="flex justify-center lg:justify-start w-full max-w-[562px] h-[81px] mx-auto lg:mx-0">
            <Image
              src='/socialIcons.svg'
              alt="social icons"
              className="h-full w-auto"
              width={562}
              height={81}
            />
          </div>
        </div>

        {/* Right image */}
        <div className="flex-1 flex justify-center lg:justify-end">
          <Image
            src='/laptop.svg'
            alt="Trading platform on laptop"
            className="w-full max-w-[787px] h-auto rounded-lg shadow-lg"
            width={787}
            height={443}
          />
        </div>
      </div>
    </section>
  );
};

