import { useState } from 'react'
import ThemeContext from './ThemeContext';

function ThemeProvider({children}) {
    let[theme,setTheme]=useState("dark");
    function toggleTheme(){
        setTheme(theme==="dark"?"light":"dark");
        console.log(theme);
        
    }
  return (
    <>
     <ThemeContext.Provider value={{theme,toggleTheme}}>
         {children}
     </ThemeContext.Provider>
    </>
  )
}

export default ThemeProvider