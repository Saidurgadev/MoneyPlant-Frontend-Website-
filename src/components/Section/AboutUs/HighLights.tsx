import Image from "next/image";
import React from "react";

const highlightsData = [
  {
    icon: (
      <Image
        src="/ChallengeBar.svg"
        alt="Challenge Bar Icon"
        className="w-8 h-8"
        width={100}
        height={100}
      />
    ),
    title: "15% Performance Reward in Challenge Phase",
    description:
      "The only trading prop firm that offers a 15% performance reward from the Challenge Phase rewards.",
  },
  {
    icon: (
      <Image
        src="/loadingicon.svg"
        alt="loadingicon"
        className="w-8 h-8"
        width={100}
        height={100}
      />
    ),
    title: "No Time Limits",
    description:
      "FundedNext puts traders in control, providing full trading freedom with no time limits to worry about.",
  },
  {
    icon: (
      <Image
        src="/news.svg"
        alt="newsIcon"
        className="w-8 h-8"
        width={100}
        height={100}
      />
    ),
    title: "Daily News Trading",
    description:
      "Make rewards quickly by utilizing big market movements when a high-impact news is announced.",
  },
  {
    icon: (
      <Image
        src="/arrowup.svg"
        alt="arrowupIcon"
        className="w-8 h-8"
        width={100}
        height={100}
      />
    ),
    title: "Competitive Spreads & High Leverage",
    description:
      "With spreads starting from 0.0 pips and a leverage of up to 1:100, FundedNext gives traders an unmatched trading experience.",
  },
  {
    icon: (
      <Image
        src="/reset.svg"
        alt="resetIcon"
        className="w-8 h-8"
        width={100}
        height={100}
      />
    ),
    title: "Reset",
    description:
      "Reset your account to restart your trading journey, even if you've violated any rules.",
  },
  {
    icon: (
      <Image
        src="/rewards.svg"
        alt="rewardsIcon"
        className="w-8 h-8"
        width={100}
        height={100}
      />
    ),
    title: "Monthly Competition",
    description:
      "FundedNext hosts free monthly competitions where you can compete for exclusive rewards.",
  },
];

const bulletPoints = [
  "Low commissions",
  "Raw spreads",
  "Best packages",
  "Affordable",
];

const HighLights: React.FC = () => {
  return (
    <section
      style={{
        backgroundColor: "var(--background)",
        color: "var(--foreground)",
      }}
      className="py-12 px-6 sm:px-12 md:px-20 lg:px-32"
    >
      <div className="max-w-7xl mx-auto lg:flex lg:items-center gap-12">
        {/* Left column */}
        <div className="lg:w-1/3 mb-8 lg:mb-0 flex flex-col justify-center text-center lg:text-left">
          {/* First div: Heading + Paragraph */}
          <div className="mb-12">
            <h2
              style={{ color: "var(--heading-color)" }}
              className="text-5xl font-extrabold mb-4"
            >
              Key Highlights
            </h2>
            {/* <p style={{ color: "var(--subtext-color)" }}>
              Power up your trading success with FundedNext & get maximum
              reward.
            </p> */}
            <p
              style={{
                color: "var(--subtext-color)",
                fontWeight: "bold",
                fontSize: "1.1rem",
              }}
            >
              Power up your trading success with FundedNext & get maximum
              reward.
            </p>
          </div>

          {/* Second div: Bullet Points */}
          <div>
            <div
              style={{
                color: "var(--list-text-color)",
                fontWeight: "bold",
                fontSize: "1.25rem",
              }}
              className="text-sm uppercase mb-4"
            >
              There is more -
            </div>
            <ul className="space-y-2">
              {bulletPoints.map((point) => (
                <li key={point} className="flex items-center space-x-2">
                  <svg
                    style={{ stroke: "var(--list-text-color)" }}
                    className="w-4 h-4"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M8 12l2 2 4-4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      color: "var(--list-text-color)",
                      fontSize: "1.25rem",
                    }}
                  >
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right column */}
        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlightsData.map(({ icon, title, description }) => (
            <div
              key={title}
              className="flex flex-col items-center justify-center text-center p-6 hover:shadow-2xl transition-all duration-300 aspect-square w-full"
              style={{ backgroundColor: "var(--card)" }}
            >
              {/* Icon */}
              <div
                className="p-4 rounded-full mb-4 flex items-center justify-center"
                style={{ background: "var(--primary-color)" }}
              >
                {icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  color: "var(--heading-color)",
                  fontWeight: "bold",
                  fontSize: "1.25rem",
                }}
                className="text-lg font-semibold mb-2"
              >
                {title}
              </h3>

              {/* Description */}
              <p
                style={{
                  color: "var(--subtext-color)",
                  fontWeight: "bold",
                  fontSize: "1rem",
                }}
                className="text-sm"
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HighLights;
