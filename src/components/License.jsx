import React, { useState, memo } from "react";
import stampImage from "../assets/Images/stamp.svg";
import mwaliLogo from "../assets/Images/mwali.svg";
import { useTheme } from "../context/ThemeContext";

// 🔹 Reusable Button Component
const ThemedButton = ({ label, theme }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      className="flex items-center justify-center font-normal shadow-md transition duration-300 rounded-[40px]"
      style={{
        width: "260px",
        height: "70px",
        borderWidth: "1px",
        borderStyle: "solid",
        color: theme.buttonText,
        borderColor: isHovered ? theme.primary : theme.secondary,
        background: isHovered ? theme.secondary : theme.primary,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {label}
    </button>
  );
};

const License = () => {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="relative bg-white rounded-lg shadow-lg max-w-5xl w-full p-8 md:p-12">
        {/* Stamp Image */}
        <Image
          src={stampImage}
          alt="Stamp"
          className="
            absolute hidden md:block
            rounded-[10px]
            object-contain drop-shadow-lg
            opacity-100
            w-[150px] sm:w-[220px] md:w-[280px] lg:w-[336px]
            h-auto -top-30 left-68
            rotate-[-3.76deg]
          "
        />

        {/* Middle Section */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mt-14">
          {/* Left Side */}
          <div className="flex-1 space-y-6">
            <h2 className="text-[40px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-bold leading-[56px] sm:leading-[64px] text-black">
              Our License
            </h2>

            <p className="text-[16px] sm:text-[18px] md:text-[20px] font-normal leading-[28px] sm:leading-[30px] md:leading-[32px] text-[#999999] max-w-[463px]">
              Our company is authorized and regulated by the Mwali International
              Services Authority (“MISA”) of Island of Mwali (Moheli), Comoros
              Union, with license number:{" "}
              <span className="font-mono font-semibold">BFX2024047</span>.
            </p>
          </div>

          {/* Right Side - Logo */}
          <div className="flex-1 flex justify-center md:justify-end">
            <Image
              src={mwaliLogo}
              alt="Mwali Logo"
              className="w-[194px] h-[301px] object-contain"
            />
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          <ThemedButton label="Download Our License" theme={theme} />
          <ThemedButton label="Lookup Our License" theme={theme} />
          <ThemedButton label="Verify License" theme={theme} />
        </div>
      </div>
    </div>
  );
};

export default memo(License);
