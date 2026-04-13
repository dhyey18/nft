import { useState } from "react";
import { Link } from "react-router-dom";
import "./SideMenu.css";

export const SideMenu = () => {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    setOpen(was => !was);
  }
  const closeMenu = () => {
    setOpen(false);
  }

  return (
    <>
         <button className="close-btn" onClick={toggle} style={{ position: "fixed", left: "10px", top: "10px" }} >
          &#x2630;
         </button>
    <aside className={`sidebar${open ? " show-sidebar" : "" }`}>
       <div className="sidebar-header">
         <header><h5>Skeptic Connect examples</h5></header>
         <img src="logo.svg" className="logo" alt="" />
         <button className="close-btn" onClick={toggle}>
          &#x2630;
         </button>
       </div>
       <ul className="links">
         <li>
            <Link to="/identity" onClick={closeMenu}>Identity</Link>
         </li>
         <li>
            <Link to="/postal-services" onClick={closeMenu}>Postal Services</Link>
         </li>
       </ul>
     </aside>
    </>
  );
}
