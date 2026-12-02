import React, { useContext } from 'react'
import ThemeContext from './ThemeContext'

function ThemeConsumer() {
    let { theme, toggleTheme } = useContext(ThemeContext);
    

     return (
        <>
        <div className={`fluid-container border border-5 ${theme==="dark"?"bg-dark":"bg-primary"}`} style={{height:"400px",width:"400px"}}>
               <h2 className={`${theme==="dark"?"text-light":"text-warning"}`}>{theme==="dark"?"Dark Theme":"Light Theme"}</h2>
        </div>
        <button className={`btn btn-${theme==="dark"?"dark":"primary"}`} onClick={toggleTheme}>{theme==="dark"?"Dark Theme":"Light Theme"}</button>
        </>
    )
}

export default ThemeConsumer