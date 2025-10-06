import React, { useState, memo } from "react";
import moneyplantLogo from "../assets/Images/moneyplantLogo.svg";
import getStartLogo from "../assets/Images/getStartedLogo.png";
import worldMap from "../assets/Images/worldmap.svg";
import { useTheme } from "../context/ThemeContext";
import FeatureStats from "./FeatureStats";

const HeroComponent = () => {
  const { theme } = useTheme();
  const [isHoveredStart, setIsHoveredStart] = useState(false);

  return (
    <section className="relative min-h-[100vh] flex flex-col overflow-hidden pt-20">
      {/* Hero Content */}
      <div className="flex-grow flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center w-full max-w-screen-lg mx-auto relative z-10">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5.5xl font-bold leading-snug mb-4 text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-700 to-gray-900 typewriter">
          Easy Trade | Easy Money
        </h1>

        <style>
          {`
          .typewriter {
            overflow: hidden;
            white-space: nowrap;
            width: 0;
            animation: typing 3s steps(30, end) forwards, blink 0.75s step-end infinite;
          }

          @keyframes typing {
            from { width: 0 }
            to { width: 100% }
          }

          @keyframes blink {
            from, to { border-color: transparent }
            50% { border-color: #4ade80; }
          }
          `}
        </style>

        {/* Paragraph */}
        <p
          className="text-sm sm:text-base md:text-lg max-w-3xl text-center mb-6 sm:mb-8"
          style={{
            color: theme.subText,
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
            lineHeight: "32px",
          }}
        >
          Updates 24*7 on market trends with extensive background data on every
          investment
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          {/* Start Trading Button */}
          <button
            className="flex items-center justify-center font-normal shadow-md transition duration-300 hover:opacity-90 rounded-[40px]"
            style={{
              width: "260px",
              height: "70px",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: isHoveredStart ? theme.primary : theme.secondary,
              background: isHoveredStart ? theme.secondary : theme.primary,
            }}
            onMouseEnter={() => setIsHoveredStart(true)}
            onMouseLeave={() => setIsHoveredStart(false)}
          >
            Start Trading Now
            <Image
              src={getStartLogo}
              alt="Start Logo"
              className="ml-2 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12"
            />
          </button>

          {/* Open Account Button */}
          <button
            className="flex items-center justify-center font-semibold transition duration-300 hover:opacity-90 rounded-[50px]"
            style={{
              width: "260px",
              height: "70px",
              borderWidth: "1px",
              borderStyle: "solid",
              borderColor: "black",
              backgroundColor: "transparent",
              color: theme.text,
            }}
          >
            Open Account
          </button>
        </div>
      </div>

      {/* Background Shapes */}
      <div
        className="absolute top-16 left-4 sm:left-10 w-16 h-16 rounded-lg blur-lg"
        style={{ backgroundColor: theme.shape1 }}
      />
      <div
        className="absolute top-28 left-14 sm:left-20 w-20 h-20 rounded-lg blur-lg"
        style={{ backgroundColor: theme.shape2 }}
      />
      <div
        className="absolute top-36 right-14 sm:right-20 w-16 h-16 rounded-lg blur-lg"
        style={{ backgroundColor: theme.shape3 }}
      />
      <div
        className="absolute top-48 right-24 sm:right-32 w-10 h-10 rounded-lg blur-lg"
        style={{ backgroundColor: theme.shape4 }}
      />

      {/* Globe Image */}
      <div className="absolute top-[465px] left-1/2 transform -translate-x-1/2 pointer-events-none opacity-60 max-w-[90vw] sm:w-[400px] md:w-[500px] lg:w-[656px] h-auto">
        <Image
          src={worldMap}
          alt="World"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Feature Stats */}
      <FeatureStats />
    </section>
  );
};

export default memo(HeroComponent);
