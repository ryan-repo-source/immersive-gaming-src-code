import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import OffCanvasMenu from "./OffCanvas";
import { FaUserCircle, FaShoppingCart } from "react-icons/fa";
import Search_bar from "./Search_bar";
import { useProductContext } from "../context/productcontext";

function Header() {
  const [logoutbtn, setLogoutbtn] = useState(0);

  const { footerInfo, infoFooter } = useProductContext();

  useEffect(() => {
    if (localStorage.getItem('login_data') !== null) {
      setLogoutbtn(1);
    }
    footerInfo();
  }, [])

  return (
    <header className="px-5 py-3" id="header">
      <div className="menuSec">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-4 col-sm-6 col-xs-6 colLeft">
              <Link to="/" className="siteLogo" style={{ animationDuration: "1.5s" }}>
                <img src={infoFooter.logo} alt="Logo" />
              </Link>
            </div>
            <div className="col-md-4 col-sm-6 colCenter">
              <Link to="/" className="" style={{ animationDuration: "2s" }}>
                <h4>IMMERSIVE GAMING SOLUTIONS</h4>
              </Link>
            </div>
            <div className="col-md-4 col-sm-6 col-xs-6 colright">
              <div className="headNav" style={{ animationDuration: "2s" }}>
                <Search_bar />
                <div className="accountbtn">
                  <Link to={logoutbtn ? "/profile" : "/login"}>
                    <FaUserCircle />
                    <p>{logoutbtn ? "Accounts" : "Log in / Sign up"}</p>
                  </Link>
                </div>
                <div className="accountbtn">
                  <Link to="/cart">
                    <FaShoppingCart />
                  </Link>
                </div>
                <OffCanvasMenu />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
