import React from "react";
import investmentBG from "../assets/Images/investmentBG.jpg";
import fillForm from "../assets/Images/fillForm.svg";
import verify from "../assets/Images/verify.svg";
import deposit from "../assets/Images/deposit.svg";
import invest from "../assets/Images/invest.svg";
import { useTheme } from "../context/ThemeContext";

const steps = [
  {
    title: "Fill The Form",
    description: "Share your authentic details",
    icon: fillForm,
  },
  {
    title: "Verify",
    description:
      "Verify with Moneyplant using your official contacts and identities",
    icon: verify,
  },
  {
    title: "Deposit",
    description: "Add funds to your Moneyplant wallet",
    icon: deposit,
  },
  {
    title: "Invest",
    description: "Start trading and let your wealth accumulation begin!",
    icon: invest,
  },
];

const Investment = () => {
  const { theme } = useTheme();

  return (
    <section
      className="relative bg-black text-white bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${investmentBG})` }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 flex flex-col md:flex-row items-center gap-12">
        {/* Left side - Steps */}
        <div className="relative md:w-1/2 flex flex-col items-center md:items-start">
          {/* Vertical line */}
          <div className="absolute left-1/2 md:left-10 top-0 bottom-0 w-0.5 bg-gray-700 transform -translate-x-1/2 md:translate-x-0"></div>

          {/* Steps */}
          <div className="flex flex-col items-center md:items-start gap-12 w-full">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 relative z-10 w-full"
              >
                {/* Icon Circle */}
                <div className="flex items-center justify-center rounded-full bg-gray-800 border border-gray-700 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex-shrink-0">
                  <img
                    src={step.icon}
                    alt={step.title}
                    className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-contain"
                  />
                </div>

                {/* Text */}
                <div className="text-center md:text-left mt-2 md:mt-0">
                  <h3
                    className="text-[24px] sm:text-[28px] md:text-[32px] font-[Cabinet Grotesk Variable] font-extrabold capitalize"
                    style={{ color: theme.primary2 }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-[16px] sm:text-[18px] md:text-[20px] font-[Inter] font-normal leading-7 sm:leading-8 text-gray-300 max-w-full md:max-w-[400px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right side - Heading and Coin */}
        <div className="md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <p className="text-[24px] sm:text-[28px] md:text-[36px] font-[Cabinet Grotesk Variable] font-normal leading-snug capitalize max-w-full md:max-w-[591px] w-full mb-4">
            Just 4 steps away from your
          </p>

          <h2 className="text-[40px] sm:text-[60px] md:text-[80px] font-[Cabinet Grotesk Variable] font-extrabold leading-tight capitalize max-w-full md:max-w-[548px] w-full">
            Dream <br /> Investments
          </h2>

          <img
            src="/src/assets/Images/investment.svg"
            alt="Bitcoin coin"
            className="w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 object-contain mt-6"
          />
        </div>
      </div>
    </section>
  );
};

export default Investment;
