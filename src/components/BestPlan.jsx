import React, { useState } from "react";
import plansData from "../components/plansData";
import { Check, X } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import PlanDrawer from "./PlanDrawer";

const plans = [
  { id: "stellar-2-step", label: "Stellar 2-Step" },
  { id: "stellar-1-step", label: "Stellar 1-Step" },
  { id: "stellar-lite", label: "Stellar Lite" },
  {
    id: "stellar-instant",
    label: "Stellar Instant",
    badge: "25% Price Dropped",
  },
];

const defaultAccountSizes = [
  { size: "$6k", fee: "$59.99" },
  { size: "$15k", fee: "$119.99" },
  { size: "$25k", fee: "$199.99" },
  { size: "$50k", fee: "$299.99" },
  { size: "$100k", fee: "$549.99" },
  { size: "$200k", fee: "$1,099.99" },
];

const BestPlan = () => {
  const { theme } = useTheme();
  const [selectedPlan, setSelectedPlan] = useState("stellar-2-step");
  const [modalData, setModalData] = useState(null);

  const currentFeatures = plansData[selectedPlan].features;

  const dynamicAccountSizes =
    selectedPlan === "stellar-instant"
      ? [
          { size: "$2k", fee: "$29.99" },
          { size: "$4k", fee: "$49.99" },
          { size: "$6k", fee: "$79.99" },
          { size: "$8k", fee: "$99.99" },
        ]
      : defaultAccountSizes;

  const openModal = (account) => {
    setModalData({
      planId: selectedPlan,
      planLabel: plans.find((p) => p.id === selectedPlan)?.label,
      account,
      features: currentFeatures,
    });
  };

  const closeModal = () => setModalData(null);

  return (
    <section className="text-white py-12 px-4 sm:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-black text-center mb-8">
          Choose the Best Plan
        </h2>

        {/* Tabs */}

        <div className="flex flex-col md:flex-row justify-center gap-4 mb-8">
          {/* Plan Buttons */}
          <div className="flex flex-wrap gap-2 md:bg-gray-200  md:rounded-full md:py-4 px-4 w-full md:w-fit overflow-hidden justify-center">
            {plans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className="relative px-4 sm:px-5 py-2 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 border shadow-lg transform hover:scale-105"
                style={{
                  backgroundColor:
                    selectedPlan === plan.id ? "white" : theme.primary,
                  color: selectedPlan === plan.id ? theme.primary : "white",
                  borderColor:
                    selectedPlan === plan.id ? theme.primary : "transparent",
                }}
              >
                <span className="text-sm sm:text-base">{plan.label}</span>
                {plan.badge && (
                  <span
                    className="absolute -top-2 right-0 text-white text-xs px-2 py-0.5 md:rounded-full font-medium"
                    style={{ backgroundColor: theme.secondary }}
                  >
                    {plan.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Future Button */}
          <div className="flex flex-wrap gap-2 md:bg-gray-300 rounded-full py-4 px-4 w-full md:w-fit overflow-hidden justify-center">
            <button
              className="px-4 sm:px-5 py-2 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 border shadow-lg transform hover:scale-105"
              style={{
                backgroundColor: theme.primary,
                color: "white",
                borderColor: "transparent",
              }}
            >
              <span className="text-sm sm:text-base">Future plan</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-700">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-gray-900">
              <tr>
                <th className="sticky left-0 bg-gray-900 z-10 px-4 py-3 font-semibold whitespace-nowrap text-white">
                  Account Size
                </th>
                {dynamicAccountSizes.map(({ size }) => (
                  <th
                    key={size}
                    className="px-4 py-3 font-semibold whitespace-nowrap text-center text-gray-200"
                  >
                    {size}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="bg-gray-800 border-t border-gray-700">
                <td className="sticky left-0 bg-gray-800 z-10 px-4 py-3 font-semibold whitespace-nowrap text-white">
                  &nbsp;
                </td>
                {dynamicAccountSizes.map((account) => (
                  <td key={account.size} className="px-4 py-3 text-center">
                    <button
                      className="mb-1 w-full rounded-md bg-gradient-to-b from-blue-700 to-blue-900 px-3 py-2 font-semibold text-white hover:from-gray-600 hover:to-gray-800 transition"
                      onClick={() => openModal(account)}
                    >
                      Get Plan
                    </button>
                    <div className="text-xs text-gray-400">
                      Fee: {account.fee}
                    </div>
                  </td>
                ))}
              </tr>

              {currentFeatures.map(({ label, subLabel, values }, idx) => (
                <tr
                  key={label}
                  className={`border-t border-gray-700 ${
                    idx % 2 === 0 ? "bg-gray-900" : "bg-gray-800"
                  }`}
                >
                  <td className="sticky left-0 bg-gray-900 z-10 px-4 py-3 font-semibold whitespace-nowrap text-white">
                    <div className="flex flex-col">
                      <div className="text-xs sm:text-sm">{label}</div>
                      {subLabel && (
                        <div className="text-xs text-gray-400">{subLabel}</div>
                      )}
                    </div>
                  </td>

                  {values.map((value, i) => (
                    <td key={i} className="px-4 py-3 text-center text-gray-200">
                      {value === true || value === "true" ? (
                        <Check className="w-5 h-5 text-green-500 mx-auto" />
                      ) : value === false || value === "false" ? (
                        <X className="w-5 h-5 text-red-500 mx-auto" />
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Component */}
      <PlanDrawer
        isOpen={!!modalData}
        onClose={closeModal}
        planLabel={modalData?.planLabel}
        account={modalData?.account}
        features={modalData?.features || []}
      />
    </section>
  );
};

export default BestPlan;
