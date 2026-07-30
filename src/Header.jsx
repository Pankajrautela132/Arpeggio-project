import React from 'react'
import Logo from "./Logo";

export default function Header() {
  return (
<>
      <header className="header">
        <nav>
          <div className="link1">
            <ul>
              <li>WA</li>
              <li>X</li>
              <li>IG</li>
              <li>LI</li>
              <li>EMAIL</li>
            </ul>
          </div>
          {/* <div className="logo"> <Logo scrollY={scrollY} /></div> */}
          <div className="link2">
            <div className="line"></div>
            <div className="line"></div>
          </div>
        </nav>
      </header>
</>
  )
}
