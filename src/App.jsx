import { useCallback, useContext, useMemo, useRef, useState } from "react";
import "./App.css";
import Hello from "./components/Hello";
import { Level1 } from "./components/Level1";
import { THEME, ThemeModeContext } from "./contexts/themeModeContext";

export function App() {
  // Gestion des contexts dark/light mode
  const initialThemeMode = useContext(ThemeModeContext);
  const [themeMode, setThemeMode] = useState(initialThemeMode);

  // Gestion des refs au formulaire
  const codeRef = useRef();
  const numRef = useRef();
  const cryptoRef = useRef();
  const submitRef = useRef();

  const fieldSpecs = {
    cbNum: {
      ref: numRef,
      length: 16,
      next: codeRef,
    },
    cbCode: {
      ref: codeRef,
      length: 4,
      next: cryptoRef,
    },
    cbCrypto: {
      ref: cryptoRef,
      length: 3,
      next: submitRef,
    },
  };
  const nextFocusHandler = (e) => {
    const field = fieldSpecs[e.target.name];
    if (field.ref.current.value.length === field.length) {
      field.next.current.focus();
    }
  };

  // Gestion du useMemo
  const [value, setValue] = useState(1);
  const result = useMemo(() => {
    return heavyCalculation(value);
  }, [value]);

  const increaseValue = () => {
    setValue((v) => v + 1);
  };

  // Gestion du memo sur component
  // Préparation de la fonction destinée à un component "mémoisé"
  const handleClick = useCallback(() => {
    console.log("Hello");
  }, []);

  // Préparation d'une prop complexe destinée à un composant mémoisé
  const themeState = useMemo(() => {
    return { themeMode, setThemeMode };
  }, [themeMode]);

  //
  const users = [
    {
      username: "Jhon",
      id: 0,
      avatar: "avatar127.png",
    },
    {
      username: "Janine",
      id: 1,
      avatar: "avatar129.png",
    },
  ];
  const [connectedUser, setConnectedUser] = useState(users[0]);

  const handleUserSwap = () => {
    return setConnectedUser((currentUser) =>
      currentUser.id === 0 ? users[1] : users[0],
    );
  };

  const config = useMemo(() => {
    return isLogged ? { color: pink } : { color: grey };
  }, [isLogged]);
  // const config = isLogged ? { color: pink } : { color: grey };

  return (
    <ThemeModeContext.Provider value={themeState}>
      <div
        className="Header"
        style={{
          color: THEME[themeMode].color,
          backgroundColor: THEME[themeMode].backgroundColor,
        }}
      >
        <h2>Gestion du useContext</h2>
        <Level1 />
      </div>
      <section className="FormSection">
        <form className="Form" action="">
          <div className="Form-fieldSet">
            <label htmlFor="cbNum">Numéro CB</label>
            <input
              onChange={nextFocusHandler}
              ref={numRef}
              type="number"
              name="cbNum"
              id="cbNum"
            />
          </div>
          <div className="Form-fieldSet">
            <label htmlFor="cbCode">code CB</label>
            <input
              onChange={nextFocusHandler}
              ref={codeRef}
              type="number"
              name="cbCode"
              id="cbCode"
            />
          </div>
          <div className="Form-fieldSet">
            <label htmlFor="cbCrypto">Cryptogramme CB</label>
            <input
              onChange={nextFocusHandler}
              ref={cryptoRef}
              type="number"
              name="cbCrypto"
              id="cbCrypto"
            />
          </div>
          <input ref={submitRef} type="submit" value="Pay now !" />
        </form>
      </section>
      <section className="UseMemo">
        <p>result : {result}</p>
        <button onClick={increaseValue}>Increment Value</button>
        <Hello
          connectedUser={connectedUser}
          THEME={THEME}
          onClick={handleClick}
        ></Hello>
        <Component config={config} /> // rerender permanent
        <button onClick={handleUserSwap}>Swap User</button>
      </section>
    </ThemeModeContext.Provider>
  );
}

function heavyCalculation(value) {
  console.log("HeavyCalculation()");
  let newResult = 0;
  for (let i = 0; i < 1000; i++) {
    console.log("heavyCalculation loop");
    newResult += i * value;
  }
  console.log("result : ", newResult);
  return newResult;
}
