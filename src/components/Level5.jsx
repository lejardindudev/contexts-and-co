import { useContext } from "react";
import { ThemeModeContext } from "../contexts/themeModeContext";

export function Level5(props) {
  const { themeMode, setThemeMode } = useContext(ThemeModeContext);
  const handleClick = () => {
    setThemeMode(themeMode === "light" ? "dark" : "light");
  };

  return (
    <>
      <div>Niveau de profondeur 5</div>
      <button onClick={handleClick}>
        Changer le mode du theme vers {themeMode === "light" ? "dark" : "light"}
      </button>
    </>
  );
}
