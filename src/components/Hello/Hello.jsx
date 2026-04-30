//## HOOKS ##########
import { memo, useContext } from "react";

//## UTILS  ###########
import classManager from "../../utils/classManager";

// ## ASSETS - RESSOURCES #############
import { ThemeModeContext } from "../../contexts/themeModeContext";
import "./Hello.css";

//## COMPONENTS  ###########

const Hello = memo(({ parentClass, onClick, THEME, connectedUser }) => {
  const dynamicClass = classManager([parentClass, "Hello"]);
  const { themeMode, setThemeMode } = useContext(ThemeModeContext);
  console.log("RENDER -> Hello");
  return (
    <>
      <div
        className={dynamicClass}
        style={{
          color: THEME[themeMode].color,
          backgroundColor: THEME[themeMode].backgroundColor,
        }}
      >
        <p>Hello component</p>
        <button onClick={onClick}>Clic me!</button>
        <div>
          <h3>User connected:</h3>
          <ul>
            <li>{connectedUser.username}</li>
            <li>{connectedUser.avatar}</li>
          </ul>
        </div>
      </div>
    </>
  );
});

export default Hello;
