import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function OffCanvasMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <div>
      <button onClick={toggleMenu} className="menu-button menu">
        <img src="/images/canvasMenu.png" alt="Menu" />
      </button>

      <div className={`off-canvas-menu ${isOpen ? "open" : ""}`}>
        <div className="menu-content">
          <button onClick={toggleMenu} className="close-btn">
            <span>&times;</span>
          </button>
          <ul>
            <li>
              <Link to="/">
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link to="/rig">
                <span>RIG</span>
              </Link>
            </li>
            <li>
              <Link to="/accessories">
                <span>ACCESSORIES</span>
              </Link>
            </li>
            <li>
              <Link to="/about">
                <span>ABOUT</span>
              </Link>
            </li>
            <li>
              <Link to="/support">
                <span>Support</span>
              </Link>
            </li>
            <li>
              <Link to="/cart">
                <img src="/images/shop.png" alt="Shop" />
              </Link>
            </li>

            <li>
              <Link to="/login">
                <span>Login</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default OffCanvasMenu;
