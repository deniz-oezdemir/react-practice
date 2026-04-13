import { useState, createContext } from "react";
import { ThemeProvider as EmotionProvider } from "@emotion/react";
import { lightTheme, darkTheme } from "../styles/theme";
import type { ThemeMode, ThemeContextType } from "../styles/theme";

export const ThemeContext = createContext<ThemeContextType | null>(null);

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>("light");

  const activeEmotionTheme = themeMode === "light" ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider
      value={{ theme: themeMode, changeTheme: setThemeMode }}
    >
      <EmotionProvider theme={activeEmotionTheme}>{children}</EmotionProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
