// import { useContext } from "react";
// import { ThemeContext } from "../context/ThemeContext";

import { useThemeSrore } from "../store/themeStore"

// export const useTheme = () => {
//   const context = useContext(ThemeContext);
//   if (!context) {
//     throw new Error("useTheme must be used within a ThemeProvider");
//   }
//   return context;
// };
export const useTheme= ()=>{
    const theme= useThemeSrore((state)=>state.theme);
    const toggleTheme= useThemeSrore((state)=> state.toggleTheme);
    return {theme,toggleTheme};
}