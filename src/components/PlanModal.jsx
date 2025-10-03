import React from "react";
import { X } from "lucide-react";

const PlanModal = ({ isOpen, onClose, planLabel, account, features }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ">
      <div className="bg-red-500 text-black rounded-lg p-6 max-w-md w-full relative">
        <button
          className="absolute top-2 right-2 text-gray-600 font-bold"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="text-xl font-bold mb-4">{planLabel}</h3>
        <p className="mb-2">Account Size: {account.size}</p>
        <p className="mb-2">Fee: {account.fee}</p>

        <div className="text-sm">
          <h4 className="font-semibold mb-1">Features:</h4>
          <ul className="list-disc ml-5">
            {features.map((f) => (
              <li key={f.label}>{f.label}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PlanModal;
