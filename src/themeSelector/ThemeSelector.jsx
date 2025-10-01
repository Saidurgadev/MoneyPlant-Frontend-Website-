import React from "react";
import { useTheme } from "../context/ThemeContext";
import { FaSun, FaMoon, FaPalette } from "react-icons/fa";

const ThemeSelector = () => {
  const { themeName, changeTheme } = useTheme();

  const themes = [
    { name: "light", icon: <FaSun /> },
    { name: "dark", icon: <FaMoon /> },
    { name: "custom", icon: <FaPalette /> },
  ];

  return (
    <div className="fixed top-1/2 right-4 transform -translate-y-1/2 flex flex-col space-y-3 z-50">
      {themes.map((t) => (
        <button
          key={t.name}
          onClick={() => changeTheme(t.name)}
          className={`p-3 rounded-full shadow-lg transition duration-300 border-2 flex items-center justify-center
            ${
              themeName === t.name
                ? "border-orange-500 scale-110"
                : "border-gray-300"
            }
          `}
          style={{
            backgroundColor:
              t.name === "dark"
                ? "#1f2937"
                : t.name === "custom"
                ? "#8b5cf6"
                : "#e5e7eb",
            color: t.name === "light" ? "#111827" : "#fff",
          }}
        >
          {t.icon}
        </button>
      ))}
    </div>
  );
};

export default ThemeSelector;
