import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import Home from './Home.jsx'
import "./Home.css"
import "./Component2.css"
import Component2 from './Component2.jsx'
import Header from "./Header.jsx"
import "./Header.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
    {/* <Achivment/> */}
    {/* <Component2/> */}
  {/* <Header/> */}
  </StrictMode>,
)
