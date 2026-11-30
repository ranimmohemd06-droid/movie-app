// import { useEffect, useState } from "react"
// import { ThemeContext } from "./ThemeContext";
// import { getIntialTheme } from "../utils/getInitialTheme";


// export const ThemeProvider=({children})=>{
// const [theme, setTheme]=useState(getIntialTheme)


// useEffect(()=>{
//     localStorage.setItem("theme",theme);


// },[theme]);

// const toggleTheme= ()=> 
//     setTheme((prev) => (prev==="dark"?"light":"dark"))
// return(
//     <ThemeContext.Provider value={{theme,toggleTheme}}>
//         {children}
//     </ThemeContext.Provider>
// )
// };