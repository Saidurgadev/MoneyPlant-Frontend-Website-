import React from "react";
import { StockIcon } from "@/components/icons/StockIcon";
import { Globe } from "@/components/ui/globe";
export const HeroSection = () => {
    const features = [
        { value: "0%", label: "Commission" },
        { value: "24/7", label: "Support" },
        { value: "FSC", label: "Regulated" },
        { value: "25,000+", label: "Active Traders" },
    ];
    return (
        <section className="relative min-h-screen flex flex-col overflow-hidden pt-20">
            {/* Hero Content */}
            <div className="flex-grow flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 text-center w-full max-w-screen-lg mx-auto relative z-10">
                {/* Heading */}
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[3.5rem] font-bold leading-snug mb-4 text-transparent bg-clip-text bg-gradient-to-r from-subtext via-secondary  to-subext typewriter">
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
                <p className="text-sm sm:text-base md:text-lg max-w-3xl text-center mb-6 sm:mb-8 text-subtext font-normal leading-8">
                    Updates 24*7 on market trends with extensive background data on every
                    investment
                </p>
                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    {/* Start Trading Button */}
                    <button className="group flex items-center justify-center font-normal shadow-md transition-all duration-300 rounded-[40px] w-[260px] h-[70px] border bg-primary  border-primary hover:bg-secondary hover:border-secondary hover:opacity-90">
                        <span className="text-button-text">
                            Start Trading Now
                        </span>
                        <StockIcon className="ml-2 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 text-white" />
                    </button>
                    {/* Open Account Button */}
                    <button className="flex items-center justify-center font-semibold transition duration-300 hover:opacity-90 rounded-[50px] w-[260px] h-[70px] border border-secondary bg-transparent text-box-text">
                        Open Account
                    </button>
                </div>
            </div>
            {/* Background Shapes */}
            <div className="absolute top-16 left-4 sm:left-10 w-16 h-16 rounded-lg blur-lg bg-[color:var(--color-shape-1)]" />
            <div className="absolute top-28 left-14 sm:left-20 w-20 h-20 rounded-lg blur-lg bg-[color:var(--color-shape-2)]" />
            <div className="absolute top-36 right-14 sm:right-20 w-16 h-16 rounded-lg blur-lg bg-[color:var(--color-shape-3)]" />
            <div className="absolute top-48 right-24 sm:right-32 w-10 h-10 rounded-lg blur-lg bg-[color:var(--color-shape-4)]" />
            {/* Globe Image */}
            <div className="absolute top-[465px] left-1/2 transform -translate-x-1/2   opacity-60 max-w-[90vw] sm:w-[400px] md:w-[500px] lg:w-[656px] h-auto">
                <Globe />
            </div>
            <section
                className="relative text-center py-16 px-4 sm:px-6 lg:px-8 background-cover background-center"
            >
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {features.map((feature) => (
                        <div
                            key={feature.label}
                            className="bg-opacity-80 border border-primary p-6 rounded-lg shadow-lg backdrop-blur-md"
                        >
                            <h3 className="text-3xl font-bold text-secondary">
                                {feature.value}
                            </h3>
                            <p className="mt-2 text-xl text-label-text" >
                                {feature.label}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </section>
    );
};
