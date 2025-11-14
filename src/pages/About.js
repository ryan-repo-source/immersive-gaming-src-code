import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProductContext } from "../context/productcontext";
import axios from "axios";
import Loader from "../Components/Loader";

function About() {

  const { renderHTML } = useProductContext();
  const [aboutCms, setAboutData] = useState(null);

  const aboutData = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-content/AboutPage`).then(function (res) {
      setAboutData(res.data.data);
    })
  }

  useEffect(() => {
    aboutData();
  }, []);

  if (aboutCms === null) {
    return <Loader />;
  }

  return (
    <section className="story aboutPag" id="header">
      <div className="container-fluid">
        <div className="ab-wraper">
          <div className="row">
            <div className="ab-txt">
              <h3>{aboutCms[0].title}</h3>
              {renderHTML(aboutCms[0].details)}
              <div className="users">
                <div className="row">
                  <div className="col-lg-6 col-md-6 col-12">
                    <div className="authBox hover-zoom">
                      <img src={`${process.env.REACT_APP_SITE_IMAGES}${aboutCms[1].image}`} alt={aboutCms[1].title} className="img-fluid" />
                      <div className="autherTxt">
                        <h5>{aboutCms[1].title}</h5>
                        <span>{aboutCms[1].details}</span>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-12">
                    <div className="authBox hover-zoom">
                      <img src={`${process.env.REACT_APP_SITE_IMAGES}${aboutCms[2].image}`} alt={aboutCms[2].title} className="img-fluid" />
                      <div className="autherTxt">
                        <h5>{aboutCms[2].title}</h5>
                        <span>{aboutCms[2].details}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="siteBtn">
                <Link to="/rig" className="p-btn hover-fade">
                  <span>Take a Look at Our Rig!</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
