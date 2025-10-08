"use client"
import { motion } from "framer-motion";
import Image from "next/image";
import React from 'react'

export const AboutUsSection = () => {
  const cards = [
    {
      title: "Lowest Spreads",
      description:
        "MoneyPlant is committed to your wealth creation, we offer the lowest spreads in the industry with 0.0 pips per EUR/USD.",
      bgColor: "linear-gradient(135deg, #FCDBE7, #FEE4ED, #FCDBE7)",
      overlayColor: "#FCDBE7",
      icon: (
        <Image
          src="/lowestSpreads.svg"
          alt="Lowest Spreads Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
    {
      title: "Balanced Approach",
      description:
        "With our network with Major Global banks and financial institutions your money safe and segregated for a balanced and protected future.",
      bgColor: "linear-gradient(135deg, #D4ECF5, #DFF2F9, #D4ECF5)",
      overlayColor: "#D4ECF5",
      icon: (
        <Image
          src="/balancedApproach.svg"
          alt="Balanced Approach Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
    {
      title: "Advanced Trading Analytics",
      description:
        "With MT5 analyzing the market like never before, our analytics and reports are here to keep a track of all your investments.",
      bgColor: "linear-gradient(135deg, #FBE0C4, #FEF1E4, #FBE0C4)",
      overlayColor: "#FBE0C4",
      icon: (
        <Image
          src="/tradingAnalytics.svg"
          alt="Trading Analytics Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
    {
      title: "Transparency",
      description:
        "You believe in us and we believe in transparency. Our model is 100% transparent and build to deliver the best to all our traders.",
      bgColor: "linear-gradient(135deg, #D2DCDB, #E1E8E7, #D2DCDB)",
      overlayColor: "#D2DCDB",
      icon: (
        <Image
          src="/transparency.svg"
          alt="Transparency Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
    {
      title: "Diverse Investment Portfolio",
      description:
        "Register in 5 minutes and experience the fastest transaction online with MoneyPlant. Each financial decision you make is now just a click away from reality.",
      bgColor: "linear-gradient(135deg, #FBE0C4, #FEF1E4, #FBE0C4)",
      overlayColor: "#FBE0C4",
      icon: (
        <Image
          src="/lowestSpreads.svg"
          alt="Investment Portfolio Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
    {
      title: "Invest Easy",
      description:
        "Register in 5 minutes and experience the fastest transaction online with MoneyPlant. Each financial decision you make is now just a click away from reality.",
      bgColor: "linear-gradient(135deg, #D2DCDB, #E1E8E7, #D2DCDB)",
      overlayColor: "#D2DCDB",
      icon: (
        <Image
          src='/lowestSpreads.svg'
          alt="Invest Easy Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
    {
      title: "0% commission and charges",
      description:
        "We offer zero deposit money on your funds, with minimal to zero commission to all our traders.",
      bgColor: "linear-gradient(135deg, #FCDBE7, #FEE4ED, #FCDBE7)",
      overlayColor: "#FCDBE7",
      icon: (
        <Image
          src="/lowestSpreads.svg"
          alt="Zero Commission Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
    {
      title: "Multilingual Support",
      description:
        "Our 24*7 support is here to guide in your language, make informed financial decisions with our experts and experience the smoothest operations with our customer support.",
      bgColor: "linear-gradient(135deg, #D4ECF5, #DFF2F9, #D4ECF5)",
      overlayColor: "#D4ECF5",
      icon: (
        <Image
          src="/lowestSpreads.svg"
          alt="Multilingual Support Icon"
          className="w-12 h-12 object-contain"
          width={48}
          height={48}
        />
      ),
    },
  ];

  // // Motion Variants
  // const cardVariants = {
  //   hidden: { opacity: 0, y: 50 },
  //   visible: (i : any) => ({
  //     opacity: 1,
  //     y: 0,
  //     transition: { delay: i * 0.15, duration: 0.6, ease: "easeOut" },
  //   }),
  // };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-20">
      {/* Heading */}
      <h1
        className="text-center font-[Cabinet Grotesk Variable] font-bold mb-8 sm:mb-8 lg:mb-24
                   leading-tight text-4xl sm:text-5xl md:text-5xl lg:text-[54px] 
                   max-w-full md:max-w-[629px] mx-auto animate-fadeUp"
        style={{ lineHeight: "72px", opacity: 1 }}
      >
        YOU TRADE IT. WE HAVE IT.
      </h1>

      {/* FadeUp Animation */}
      <style>
        {`
          @keyframes fadeUp {
            0% { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeUp {
            animation: fadeUp 1s ease-out forwards;
          }
        `}
      </style>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12 sm:gap-y-16 md:gap-y-16 lg:gap-y-24 justify-items-center mb-6 sm:mb-8 lg:mb-12">
        {cards.map(({ title, description, bgColor, icon, overlayColor }, i) => (
          <motion.div
            key={title}
            className="relative rounded-[20px] w-full max-w-[440px] h-auto 
                       min-h-[350px] sm:min-h-[380px] lg:min-h-[410px] 
                       p-6 shadow-md flex flex-col cursor-pointer"
            style={{ background: bgColor }}
            custom={i}
            initial="hidden"
            whileInView="visible"
            whileHover={{ scale: 1.05, y: -5 }}
            viewport={{ once: true, amount: 0.3 }}
            // variants={cardVariants}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Icon */}
            <div className="absolute -top-10 left-6 sm:left-10 bg-white rounded-lg p-5 sm:p-6 shadow-lg">
              {icon}
            </div>

            {/* Title */}
            <h3
              className="font-bold mt-16 mb-3 text-xl sm:text-2xl lg:text-[32px] 
                         leading-tight font-[Cabinet Grotesk Variable] text-center sm:text-left text-about-heading"
            >
              {title}
            </h3>

            {/* Description */}
            <p
              className="text-gray-800 font-inter font-normal 
                         text-base sm:text-lg lg:text-[20px] 
                         leading-6 sm:leading-7 lg:leading-[32px] 
                         text-center sm:text-left"
            >
              {description}
            </p>

            {/* Gradient Overlay */}
            <div
              className="absolute bottom-0 left-0 w-full h-20 rounded-b-[20px] pointer-events-none"
              style={{
                background: `linear-gradient(to top, ${overlayColor}, transparent)`,
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

