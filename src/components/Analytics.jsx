import React, { useState, memo } from "react";
import { useTheme } from "../context/ThemeContext";
import analyticImage from "../assets/Images/analyticImage.svg";
import stockGraph from "../assets/Images/stock-graph.svg";
import oilbarrels from "../assets/Images/oil-barrels-increasing.svg";
import star from "../assets/Images/star.png";
import swipeup from "../assets/Images/swipeup.svg";

const AnalyticSection = () => {
  const { theme } = useTheme();
  const [isHovered, setIsHovered] = useState(false);

  const marketCategories = [
    { label: "Forex" },
    { label: "Metals" },
    { label: "Energies" },
    { label: "Indices" },
  ];

  return (
    <>
      {/* Top Section */}
      <section
        className="py-16 px-6 md:px-16 lg:px-32"
        style={{ color: theme.text }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start gap-12">
          {/* Left Side */}
          <div className="md:w-1/2 mt-6 sm:mt-10 md:mt-16">
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold 
                         leading-snug sm:leading-tight md:leading-tight lg:leading-tight 
                         tracking-tight mb-4 sm:mb-6 md:mb-8"
              style={{ color: theme.text }}
            >
              ENTER THE FUTURE OF INVESTING!
            </h2>

            <p
              className="max-w-[413px] w-full text-base sm:text-lg md:text-xl 
                         font-normal font-inter leading-[32px] sm:leading-7 md:leading-8
                         tracking-normal opacity-100"
              style={{ color: theme.text }}
            >
              Secure your future with Smart Investments. Build a financial
              portfolio with MoneyPlant that you can trust to build you a
              wealthy future - with the future of investing in the MARKET.
            </p>
          </div>

          {/* Right Side Card */}
          <div
            className="w-full max-w-[639px] min-h-[682px] rounded-[40px] 
                       border border-gray-200 dark:border-gray-700 
                       dark:bg-gray-900 p-6 sm:p-8 lg:p-10 shadow-lg flex flex-col"
            style={{ background: theme.primary1 }}
          >
            {/* <h3
              className="max-w-[536px] w-full text-2xl sm:text-3xl md:text-4xl 
                         font-bold font-cabinetGrotesk 
                         text-gray-900 dark:text-white 
                         leading-[40px] sm:leading-[44px] md:leading-[48px] 
                         tracking-normal mb-4"
              style={{ color: theme.boxText }}
            >
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry
            </h3> */}

            <p
              className="max-w-[579px] w-full text-gray-700 dark:text-gray-300 
                         text-base sm:text-lg md:text-xl font-normal font-inter 
                         leading-[32px] sm:leading-8 md:leading-9 tracking-normal mb-6 sm:mb-8"
              style={{ color: theme.boxText }}
            >
              With just one trading account and minimal spreads in industry -
              encash on best market opportunities and financial gains in the
              crypto market. We ensure immediate execution of all your orders so
              you never miss a market gain or opportunity.
            </p>

            {/* Analytics Image */}
            <div className="flex justify-center items-center flex-grow">
              <Image
                src={analyticImage}
                alt="Analytics"
                className="w-[350px] h-[271px] sm:w-[380px] sm:h-[300px] 
                           md:w-[420px] md:h-[320px] object-contain 
                           opacity-100 -rotate-[0.12]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Section */}
      <div className="py-12 px-4 sm:px-6 lg:px-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 px-4 sm:px-6 lg:px-8">
          {/* Left Card */}
          <div
            className="w-full lg:w-[810px] sm:h-[510px] h-auto bg-white shadow-lg 
                       p-6 sm:p-8 flex flex-col justify-between 
                       rounded-[40px] border border-gray-200 opacity-100 mx-auto"
          >
            <div>
              <p
                className="max-w-[586px] w-full text-gray-800 font-inter font-normal 
                            text-base sm:text-lg md:text-xl leading-[28px] sm:leading-7 md:leading-8 
                            tracking-normal opacity-100 mb-6"
              >
                Secure your future with Smart Investments. Build a financial
                portfolio with MoneyPlant that you can trust to build you a
                wealthy future - with the future of investing in the MARKET.
              </p>

              <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 md:gap-10 w-full">
                {/* Left side list */}
                <ul className="w-full md:w-auto flex flex-col justify-between gap-4 sm:gap-5">
                  {marketCategories.map(({ label }) => (
                    <li
                      key={label}
                      className="flex items-center gap-[10px] w-[148px] h-[24px] 
                                 font-semibold cursor-pointer hover:underline"
                      style={{ color: theme.listText }}
                    >
                      <Image
                        src={star}
                        alt="star"
                        className="w-[17px] h-[17px] object-contain opacity-100"
                      />
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>

                {/* Right side image */}
                <div className="flex justify-center md:justify-end w-full md:w-auto -mt-10 md:-mt-10">
                  <Image
                    src={oilbarrels}
                    alt="Oil Barrels"
                    className="w-[240px] sm:w-[300px] md:w-[380px] lg:w-[430px] h-auto object-contain"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center w-[216px] h-[64px] 
                         gap-[10px] font-medium rounded-[40px] px-[30px] py-[16px] 
                         shadow-md transition mt-6"
              style={{
                color: theme.buttonText,
                borderColor: isHovered ? theme.primary : theme.secondary,
                background: isHovered ? theme.secondary : theme.primary,
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <Image
                src={swipeup}
                alt="Swipe Up"
                className="w-5 h-5 object-contain"
              />
              Explore Markets
            </button>
          </div>

          {/* Right Card */}
          <div
            className="w-full lg:w-[810px] sm:h-[510px] h-auto bg-white rounded-[40px] 
                       border border-gray-200 shadow-lg p-6 sm:p-8 flex flex-col gap-6 opacity-100 mx-auto"
          >
            <p
              className="max-w-[321px] w-full text-gray-800 font-inter font-normal 
                         text-base sm:text-lg md:text-xl leading-[32px] sm:leading-8 md:leading-8 tracking-normal opacity-100"
            >
              Learn from the best! Our software let’s you follow the footsteps
              of top traders who are making most of the market. With Money Plant
              you can copy their investment decisions and advise for maximum
              returns.
            </p>

            <div className="flex flex-col sm:flex-row-reverse items-center justify-between gap-6 w-full">
              {/* Image */}
              <Image
                src={stockGraph}
                alt="Trading Chart on Tablet"
                className="w-full sm:w-64 rounded-lg shadow-md"
              />

              <button
                type="button"
                className="inline-flex items-center justify-center w-[233px] h-[64px] 
                           gap-[10px] text-white font-[500] text-[16px] leading-[20px] 
                           rounded-[40px] px-[30px] py-[16px] shadow-md transition 
                           font-[Cabinet Grotesk Variable] whitespace-nowrap"
                style={{
                  borderColor: theme.secondary,
                  background: theme.primary,
                  color: theme.buttonText,
                }}
              >
                <Image
                  src={swipeup}
                  alt="Swipe Up"
                  className="w-5 h-5 object-contain"
                />
                Start Copy Trading
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(AnalyticSection);
