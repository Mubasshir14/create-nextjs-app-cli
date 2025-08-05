"use client";
import { useEffect, useState } from "react";

export const ThemeSwitcher = () => {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 bg-gray-800 text-white rounded dark:bg-yellow-400 dark:text-black"
    >
      {dark ? "Light" : "Dark"} Mode
    </button>
  );
};
