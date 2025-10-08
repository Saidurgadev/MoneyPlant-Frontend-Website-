import React from "react";

const features = [
  "BASE CURRENCY - USD/EUR",
  "SPREADS FROM - 1.2",
  "LEVERAGE - UPTO 1:300",
  "EXECUTION - MARKET",
  "COMMISSION - X",
  "TRADING PLATFORMS - MT5",
  "MARGIN CALL - 50%",
  "STOP-OUT LEVEL - 20%",
  "EA's ALLOWED",
  "24/5 SUPPORT",
];

const AccountTypesSection: React.FC = () => {
  return (
    <section className="py-12 px-6 sm:px-12 md:px-20 lg:px-32 text-gray-900 mt-20">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-semibold mb-2 text-primary">
          ACCOUNT <span className="font-bold">TYPES</span>
        </h2>
        <p className="text-gray-600">
          Your experience and skillset won&apos;t affect your earnings! We at
          Moneyplant provide you full set of tools for successful trading.
        </p>
      </div>
      <div className="max-w-sm mx-auto bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-xl font-semibold mb-4 border-b border-gray-300 pb-2">
          STANDARD
        </h3>
        <p className="text-gray-500 mb-6">$1000/ EQUIVALENT MINIMUM DEPOSIT</p>
        <ul className="space-y-3 text-primary text-sm">
          {features.map((feature) => (
            <li key={feature} className="flex items-center space-x-2">
              <svg
                className="w-5 h-5 text-blue-600 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 13l4 4L19 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AccountTypesSection;
