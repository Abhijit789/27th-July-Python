import { useContext } from 'react'
import ThemeContext from './ThemeContext';

function About() {
     let{theme,toggleTheme}=useContext(ThemeContext);
                  console.log("About theme",theme);
                  console.log("About theme",toggleTheme);
                 
  return (
    <div>About</div>
  )
}

export default About