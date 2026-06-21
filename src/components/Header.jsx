import React from "react";
import { NavLink } from "react-router";
const NAV_LINKS = [
  {
    label: "Home",
    link: "/",
  },
  {
    label: "Joke",
    link: "/joke",
  },
  {
    label: "Login",
    link: "/login",
  }

]

const Header = () => {
  return (
    <header>
        <ul className='nav-list' style={{ display: "flex", gap: "20px", padding: "20px", background: "#b05d5d36", color: "#680d0d", listStyle: "none" }}>

          
{NAV_LINKS.map(({label, link})=>(

  <li key={link}>
    <NavLink
      to={link}
      className={({ isActive, isPending }) =>
        isPending ? "text-purple-500" : isActive ? "text-red-500" : ""
      }
    >
      {label}
    </NavLink>
  </li>
))}

          

          
          
        </ul>
      </header>
  )
}

export default Header;