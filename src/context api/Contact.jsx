import  { useContext } from 'react'
import ThemeContext from './ThemeContext';

function Contact() {
     let{theme,toggleTheme}=useContext(ThemeContext);
              console.log("contact",theme);
              console.log("contact",toggleTheme);
             
  return (
    <div>Contact</div>
  )
}

export default Contact