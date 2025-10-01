import React from "react";
import { useTheme } from "../context/ThemeContext";

const features = [
  { value: "0%", label: "Commission" },
  { value: "24/7", label: "Support" },
  { value: "FSC", label: "Regulated" },
  { value: "25,000+", label: "Active Traders" },
];

export default function FeatureStats() {
  const { theme } = useTheme();
  return (
    <section
      className="relative text-center py-16 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {features.map((feature) => (
          <div
            key={feature.label}
            className=" bg-opacity-80 p-6 rounded-lg shadow-md"
          >
            <h3 className="text-3xl font-bold text-gray-800">
              {feature.value}
            </h3>
            {/* <p className="mt-2 text-xl text-orange-500">{feature.label}</p> */}
            <p className="mt-2 text-xl" style={{ color: theme.labelText }}>
              {feature.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
