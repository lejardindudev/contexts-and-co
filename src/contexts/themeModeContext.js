import { createContext } from "react";

export const ThemeModeContext = createContext("light");

export const THEME = {
    light : {
        color:"black",
        backgroundColor : "white"
    },
    dark : {
        color:"white",
        backgroundColor : "black"
    },
}