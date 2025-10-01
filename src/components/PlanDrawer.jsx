// import React from "react";
// import { X } from "lucide-react";

// const PlanDrawer = ({ isOpen, onClose, planLabel, account, features }) => {
//   return (
//     <div
//       className={`fixed top-0 right-0 h-full w-96 bg-white text-black shadow-xl transform transition-transform duration-300 z-50 ${
//         isOpen ? "translate-x-0" : "translate-x-full"
//       }`}
//     >
//       <div className="p-6 flex flex-col h-full">
//         <button className="self-end text-gray-600 mb-4" onClick={onClose}>
//           <X className="w-6 h-6" />
//         </button>

//         <h3 className="text-2xl font-bold mb-4">{planLabel}</h3>
//         <p className="mb-2">Account Size: {account?.size}</p>
//         <p className="mb-4">Fee: {account?.fee}</p>

//         <div className="flex-1 overflow-y-auto">

//         </div>
//       </div>
//     </div>
//   );
// };

// export default PlanDrawer;
import React, { useState } from "react";
import { X } from "lucide-react";

const PlanDrawer = ({ isOpen, onClose, planLabel, account, features }) => {
  const [platform, setPlatform] = useState("mt4");
  const [swapType, setSwapType] = useState("swap");
  const [addOns, setAddOns] = useState([]);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const addOnOptions = [
    "Daily Market Analysis",
    "Auto Trading Signals",
    "Premium Indicators",
    "Priority Support",
    "Educational Resources",
    "Account Management",
  ];

  const toggleAddOn = (option) => {
    if (addOns.includes(option)) {
      setAddOns(addOns.filter((a) => a !== option));
    } else {
      setAddOns([...addOns, option]);
    }
  };

  const handleGetStarted = () => {
    if (!agreeTerms) {
      alert("Please agree to the terms and conditions.");
      return;
    }
    // Here you can send form data to backend or proceed further
    alert(
      `Plan: ${planLabel}\nAccount: ${
        account?.size
      }\nPlatform: ${platform}\nSwap Type: ${swapType}\nAdd-Ons: ${addOns.join(
        ", "
      )}`
    );
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white text-black shadow-xl transform transition-transform duration-300 z-50 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="p-6 flex flex-col h-full overflow-y-auto">
        {/* Close Button */}
        <button className="self-end text-gray-600 mb-4" onClick={onClose}>
          <X className="w-6 h-6" />
        </button>

        {/* Plan Info */}
        <h3 className="text-2xl font-bold mb-4">{planLabel}</h3>
        <p className="mb-2">Account Size: {account?.size}</p>
        <p className="mb-4">Fee: {account?.fee}</p>

        {/* Form */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Platform Selection */}
          <div>
            <h4 className="font-semibold mb-2">Select Platform</h4>
            <div className="flex flex-wrap gap-4">
              {["mt4", "mt5", "cTrader", "webTrader"].map((p) => (
                <label
                  key={p}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="platform"
                    value={p}
                    checked={platform === p}
                    onChange={(e) => setPlatform(e.target.value)}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span className="capitalize">{p}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Swap Type */}
          <div>
            <h4 className="font-semibold mb-2">Select Swap Type</h4>
            <div className="flex gap-4">
              {["swap", "swap-free"].map((type) => (
                <label
                  key={type}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="swapType"
                    value={type}
                    checked={swapType === type}
                    onChange={(e) => setSwapType(e.target.value)}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span className="capitalize">{type.replace("-", " ")}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Add-Ons */}
          <div>
            <h4 className="font-semibold mb-2">Select Add-Ons</h4>
            <div className="flex flex-col gap-2">
              {addOnOptions.map((option) => (
                <label
                  key={option}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    value={option}
                    checked={addOns.includes(option)}
                    onChange={() => toggleAddOn(option)}
                    className="w-4 h-4 accent-blue-600"
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Terms */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={() => setAgreeTerms(!agreeTerms)}
              className="w-4 h-4 accent-blue-600"
            />
            <span className="text-sm">
              I agree to the{" "}
              <span className="underline">terms and conditions</span>
            </span>
          </div>

          {/* Get Started Button */}
          <button
            onClick={handleGetStarted}
            className={`w-full py-3 rounded-md text-white font-semibold ${
              agreeTerms
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-400 cursor-not-allowed"
            } transition`}
            disabled={!agreeTerms}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlanDrawer;
