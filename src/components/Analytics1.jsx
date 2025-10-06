import React from "react";
import stockGraph from "../assets/Images/stock-graph.svg";
import oilbarrels from "../assets/Images/oil-barrels-increasing.svg";
import star from "../assets/Images/star.png";
import swipeup from "../assets/Images/swipeup.svg";
import { useTheme } from "../context/ThemeContext";

const Analytics1 = () => {
  const { theme } = useTheme();
  return (
    <section className="bg-gradient-to-b from-white via-blue-50 to-white py-12 px-4 sm:px-6 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10 px-4 sm:px-6 lg:px-8">
        {/* Left Card */}

        <div
          className="
    w-full lg:w-[810px] sm:h-[510px] h-auto
    bg-white shadow-lg p-6 sm:p-8
    flex flex-col justify-between
    rounded-[40px] border border-gray-200
    opacity-100
    mx-auto
  "
        >
          <div>
            <p className="max-w-[586px] w-full text-gray-800 font-inter font-normal text-base sm:text-lg md:text-xl leading-[28px] sm:leading-7 md:leading-8 tracking-normal opacity-100 mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the
            </p>

            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 md:gap-10 w-full">
              {/* Left side list */}
              <ul className="w-full md:w-auto flex flex-col justify-between gap-4 sm:gap-5">
                {[
                  { label: "Forex" },
                  { label: "Metals" },
                  { label: "Energies" },
                  { label: "Indices" },
                ].map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-[10px] w-[148px] h-[24px] font-semibold cursor-pointer hover:underline"
                    style={{ color: theme.listText }}
                  >
                    <Image
                      src={star}
                      alt="star"
                      className="w-[17px] h-[17px] object-contain opacity-100"
                    />
                    <span>{item.label}</span>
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
            className="inline-flex items-center justify-center w-[216px] h-[64px] gap-[10px] text-white font-medium rounded-[40px]  px-[30px] py-[16px] shadow-md transition mt-6"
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
            Explore Markets
          </button>
        </div>

        {/* Right Card */}

        <div
          className="
    w-full lg:w-[810px] sm:h-[510px] h-auto
    bg-white rounded-[40px] border border-gray-200 shadow-lg
    p-6 sm:p-8
    flex flex-col
    gap-6
    opacity-100
    mx-auto
  "
        >
          {/* Text */}
          <p
            className="
      max-w-[321px] w-full
      text-gray-800 font-inter font-normal
      text-base sm:text-lg md:text-xl
      leading-[32px] sm:leading-8 md:leading-8
      tracking-normal
      opacity-100
    "
          >
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and
          </p>

          <div className="flex flex-col sm:flex-row-reverse items-center sm:items-center justify-between gap-6 w-full">
            {/* Image */}
            <Image
              src={stockGraph}
              alt="Trading Chart on Tablet"
              className="w-full sm:w-64 rounded-lg shadow-md"
            />

            <button
              type="button"
              className="
    inline-flex items-center justify-center
    w-[233px] sm:w-[233px] h-[64px]
    gap-[10px]
   
    text-white
    font-[500] text-[16px] leading-[20px]
    rounded-[40px] 
    px-[30px] py-[16px]
    shadow-md transition
    font-[Cabinet Grotesk Variable]
    whitespace-nowrap
  "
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
    </section>
  );
};

export default Analytics1;
