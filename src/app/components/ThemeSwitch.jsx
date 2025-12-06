"use client";
import { useState } from "react";
import { useTheme } from "next-themes";
import { DarkModeToggle } from "@anatoliygatt/dark-mode-toggle";

export default function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();

  const toggleTheme = () => {
    const newTheme = resolvedTheme === "light" ? "dark" : "light";
    setTheme(newTheme);
    // console.log("Theme switched to", newTheme);
  };
  const [mode, setMode] = useState(resolvedTheme);

  return (
    // <div className="fixed top-3 right-3">
    <DarkModeToggle
      mode={mode}
      size="sm"
       inactiveTrackColor="#111111"                 // Matte black
        inactiveTrackColorOnHover="#1a1a1a"
        inactiveTrackColorOnActive="#222222"
        inactiveThumbColor="#d386fa"                 // Neon purple thumb

        activeTrackColor="#ffffff"                   // White for light mode track
        activeTrackColorOnHover="#eeeeee"
        activeTrackColorOnActive="#dddddd"
        activeThumbColor="#6c27b3" 
      onChange={(mode) => {
        setMode(mode);
        toggleTheme();
      }}
    />
    // </div>
  );
}
