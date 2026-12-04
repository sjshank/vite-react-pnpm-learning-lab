import {useState, useEffect} from "react";

export const useTheme = () => {
  const [appearance, setAppearance] = useState<"dark" | "light">(() => {
    return window.localStorage.getItem("appearance") === "light" ? "light" : "dark";
  });

  useEffect(() => {
    window.localStorage.setItem("appearance", appearance);
    window.dispatchEvent(new Event("app:appearance-change"));
  }, [appearance]);

  const toggleAppearance = () => {
    setAppearance((current) => (current === "dark" ? "light" : "dark"));
  };

  return {appearance, toggleAppearance};
};
