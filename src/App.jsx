
import ComponentLifeCycle1 from './Component Life Cycle/ComponentLifeCycle1'
import ComponentLifeCycle2 from './Component Life Cycle/ComponentLifeCycle2'
import About from './context api/About'
import Contact from './context api/Contact'
import ThemeConsumer from './context api/ThemeConsumer'
import ThemeProvider from './context api/ThemeProvider'
import ListRendering1 from './list rendering/ListRendering1'
import ListRendering2 from './list rendering/ListRendering2'
import Menu from './Menu'
import ChildComp1 from './Props children/ChildComp1'
import ChildComp2 from './Props children/ChildComp2'
import ParentWrapper from './Props children/ParentWrapper'

function App() {
  return (
    <>
    {/* <Menu/> */}
    {/* <ListRendering1/> */}
    {/* <ListRendering2/> */}
    {/* <ThemeProvider/> */}
    {/* <ParentWrapper> */}
      {/* <h1>Hey i am first child</h1> */}
      {/* <ChildComp1/>
      <ChildComp2/>
    </ParentWrapper> */}
    {/* <ThemeProvider>
      <ThemeConsumer/>
      <Contact/>
      <About/>
    </ThemeProvider> */}
    {/* <ComponentLifeCycle1/> */}
    <ComponentLifeCycle2/>
    </>
  )
}

export default App