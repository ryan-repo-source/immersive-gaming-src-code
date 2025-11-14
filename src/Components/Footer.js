import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProductContext } from "../context/productcontext";
import axios from "axios";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer() {

  const iconMap = {
    "fab fa-facebook-f": FaFacebook,
    "fab fa-twitter": FaTwitter,
    "fab fa-instagram": FaInstagram,
    "fab fa-linkedin-in": FaLinkedin,
  };

  const { renderHTML, infoFooter, footerInfo } = useProductContext();
  const [footerCms, setFooterCms] = useState({});

  const footerData = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-content/FooterPage`).then(function (res) {
      setFooterCms(res.data.data[0]);
    })
  }

  useEffect(() => {
    footerData();
    footerInfo();
  }, []);

  return (
    <footer className="footerSec px-5">
      <div className="container-fluid">
        <div className="col-12 text-center">
          <div className="goUpBt">
            <a href="#header">
              <img src="/images/footerTop.png" alt="Top" className="goUp" />
            </a>
          </div>
        </div>
        <div className="footerBorrderImg">
          <img src="/images/footerBorderImg.png" alt="Footer Img" className="goUp" />
        </div>
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-4 col-md-4">
            <div className="ft-about">
              <p><b>{footerCms.title}</b></p>
              {renderHTML(footerCms.details)}
            </div>
          </div>
          <div className="col-lg-4 col-md-4">
            <div className="ftlog">
              <Link to="/" className="footerImg">
                <img src={`${process.env.REACT_APP_SITE_IMAGES}${footerCms.image}`} alt="footer Img" />
              </Link>
              <ul>
                {infoFooter?.social?.links.map((itmLinks, index) => {
                  const itmIcons = infoFooter.social.icons[index];
                  const IconComponent = iconMap[itmIcons];
                  return (
                    <li key={index}>
                      <Link to={itmLinks}>
                        {IconComponent ? <IconComponent /> : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <div className="col-lg-4 col-md-4">
            <div className="ft-links">
              <ul>
                <li>
                  <Link to="/rig">
                    <span>Rig</span>
                  </Link>
                </li>
                <li>
                  <Link to="/accessories">
                    <span>Accessories</span>
                  </Link>
                </li>
                <li>
                  <Link to="/about">
                    <span>About</span>
                  </Link>
                </li>
                <li>
                  <Link to="/support">
                    <span>Support</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
