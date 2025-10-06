import React, { memo } from "react";

import whiteWorldMap from "../assets/Images/whiteWorldMap.svg";
import trader1 from "../assets/Images/trader1.svg";
import trader2 from "../assets/Images/trader2.svg";
import trader3 from "../assets/Images/trader3.svg";
import trader4 from "../assets/Images/trader4.svg";
import Subtract from "../assets/Images/Subtract.svg";
import tradingStar from "../assets/Images/tradingStar.png";
import { useTheme } from "../context/ThemeContext";

const traders = [
  {
    id: 1,
    name: "Vipul Shah",
    profit: "+150%",
    position: { number: 1, suffix: "st" },
  },
  {
    id: 2,
    name: "Ben Jaggers",
    profit: "+120%",
    position: { number: 2, suffix: "nd" },
  },
  {
    id: 3,
    name: "Martin Niket",
    profit: "+90%",
    position: { number: 3, suffix: "rd" },
  },
];

const images = [trader1, trader2, trader3, trader4];

const Traders = () => {
  const { theme } = useTheme();

  return (
    <section
      className="relative min-h-screen w-full flex items-center justify-center py-15 sm:py-16 px-4 sm:px-6 lg:px-20"
      style={{
        backgroundImage: `url(${whiteWorldMap})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "contain",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Section - Profile Images */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 place-items-center relative">
          {images.map((img, index) => (
            <div
              key={index}
              className="w-24 h-24 sm:w-28 sm:h-28 md:w-40 md:h-40 lg:w-56 lg:h-56 xl:w-72 xl:h-72 
                         rounded-full overflow-hidden shadow-lg"
            >
              <Image
                src={img}
                alt={`Trader ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}

          {/* Center Image */}
          <Image
            src={Subtract}
            alt="Center Trader"
            className="absolute inset-0 m-auto 
                       w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 lg:w-48 lg:h-48 xl:w-72 xl:h-72 
                       rounded-full  object-cover"
          />
        </div>

        {/* Right Section - Text & Leaderboard */}
        <div className="flex flex-col items-start">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 text-center lg:text-left">
            Top-Performing Traders in Real-Time!
          </h2>
          <p className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg text-center lg:text-left">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>

          {/* Trader Cards */}
          <div className="mt-8 flex flex-col items-center lg:items-start gap-4 w-full">
            {traders.map((trader) => (
              <div
                key={trader.id}
                className="flex items-center justify-between
                           w-full max-w-[320px] sm:max-w-[380px] md:max-w-[450px]
                           h-[90px] sm:h-[110px] md:h-[133px]
                           px-4 sm:px-6 py-3 sm:py-4 
                           rounded-[20px] sm:rounded-[30px] md:rounded-[40px] 
                           shadow-xl backdrop-blur-md border border-[#151515]"
                style={{
                  background:
                    "radial-gradient(87.9% 44.03% at 9.41% 41.53%, #6C6C7F 3.44%, #2E2D37 39.93%, #15171E 72.37%)",
                }}
              >
                {/* Position Number */}
                <div
                  className="flex items-center justify-center 
                             font-[CabinetGrotesk] font-normal 
                             text-[28px] sm:text-[36px] md:text-[44px] xl:text-[48px] 
                             leading-[100%] tracking-normal
                             w-[36px] sm:w-[44px] md:w-[48px] 
                             h-[45px] sm:h-[55px] md:h-[60px]"
                  style={{ color: "#FFDB64" }}
                >
                  {/* {trader.position} */}
                  {trader.position.number}
                  <sub>{trader.position.suffix}</sub>
                </div>

                {/* Name & Profit */}
                <div className="flex flex-col ml-3 sm:ml-4">
                  <p
                    className="font-[CabinetGrotesk] font-bold 
                               text-[16px] sm:text-[18px] md:text-[20px] 
                               leading-[100%] tracking-normal text-white"
                  >
                    {trader.name}
                  </p>
                  <br />

                  <p
                    className="font-semibold text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] leading-[100%] tracking-normal"
                    style={{ color: theme.traderProfit }}
                  >
                    Profit: {trader.profit}
                  </p>
                </div>

                {/* Logo */}
                <Image
                  src={tradingStar}
                  alt="Trader Logo"
                  className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default memo(Traders);
