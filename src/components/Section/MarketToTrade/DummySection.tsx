"use client";
import React, { useState } from "react";

type RowData = {
  country: string;
  shareName: string;
  margin: string;
};

const USA_DATA: RowData[] = [
  { country: "USA", shareName: "Apple Inc.", margin: "5%" },
  { country: "USA", shareName: "Microsoft Corp.", margin: "4%" },
  { country: "USA", shareName: "Amazon.com", margin: "6%" },
  { country: "USA", shareName: "Tesla Inc.", margin: "7%" },
  { country: "USA", shareName: "Google LLC", margin: "5%" },
  { country: "USA", shareName: "Meta Platforms", margin: "4%" },
  { country: "USA", shareName: "Nvidia Corp.", margin: "6%" },
  { country: "USA", shareName: "Netflix Inc.", margin: "5%" },
  { country: "USA", shareName: "Visa Inc.", margin: "3%" },
  { country: "USA", shareName: "Coca-Cola Co.", margin: "2%" },
];

const UK_DATA: RowData[] = [
  { country: "UK", shareName: "HSBC Holdings", margin: "4%" },
  { country: "UK", shareName: "BP plc", margin: "5%" },
  { country: "UK", shareName: "GlaxoSmithKline", margin: "3%" },
  { country: "UK", shareName: "Barclays plc", margin: "6%" },
  { country: "UK", shareName: "Unilever plc", margin: "4%" },
  { country: "UK", shareName: "Diageo plc", margin: "5%" },
  { country: "UK", shareName: "Prudential plc", margin: "3%" },
  { country: "UK", shareName: "Tesco plc", margin: "2%" },
  { country: "UK", shareName: "Vodafone Group", margin: "4%" },
  { country: "UK", shareName: "AstraZeneca", margin: "5%" },
];

const DummySection: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<"USA" | "UK">("USA");

  const data = selectedCountry === "USA" ? USA_DATA : UK_DATA;

  return (
    <div className="max-w-2xl mx-auto p-4 mt-20">
      <div className="bg-white rounded-xl shadow-md p-6">
        {/* Buttons */}
        <div className="flex space-x-4 mb-6 justify-center">
          <button
            className={`px-6 py-2 rounded-lg font-semibold border transition-colors ${
              selectedCountry === "USA"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-blue-50"
            }`}
            onClick={() => setSelectedCountry("USA")}
          >
            USA
          </button>
          <button
            className={`px-6 py-2 rounded-lg font-semibold border transition-colors ${
              selectedCountry === "UK"
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-blue-50"
            }`}
            onClick={() => setSelectedCountry("UK")}
          >
            UK
          </button>
        </div>
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 rounded-lg">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-3 px-4 text-left font-semibold text-gray-700">
                  Country
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-700">
                  Share Name
                </th>
                <th className="py-3 px-4 text-left font-semibold text-gray-700">
                  Margin
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr
                  key={idx}
                  className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="py-2 px-4">{row.country}</td>
                  <td className="py-2 px-4">{row.shareName}</td>
                  <td className="py-2 px-4">{row.margin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DummySection;
