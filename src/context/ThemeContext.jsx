import { createContext, useContext, useState } from "react";
import themes from "../theme/themes.json";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState("light");
  const theme = themes[themeName];

  const changeTheme = (newTheme) => {
    if (themes[newTheme]) {
      setThemeName(newTheme);
    }
  };

  return (
    <ThemeContext.Provider value={{ themeName, theme, changeTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
