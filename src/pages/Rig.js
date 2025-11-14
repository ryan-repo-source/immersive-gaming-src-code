import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../Components/Loader";
import { useProductContext } from "../context/productcontext";

function Rig() {

  const { renderHTML } = useProductContext();
  const [rigCms, setRigData] = useState(null);

  const rigData = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-content/RigPage`).then(function (res) {
      setRigData(res.data.data);
    })
  }

  useEffect(() => {
    rigData();
  }, []);

  if (rigCms === null) {
    return <Loader />;
  }

  return (
    <>
      <section className="taylorRig" id="header">
        <div className="container">
          <div className="rig-wraper">
            <div className="row">
              <div className="col-lg-6 col-md-6 coleft">
                <div className="rig-txt">
                  <div className="rig-heading">
                    <h3>{rigCms[0].title}</h3>
                    {renderHTML(rigCms[0].details)}
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 colright">
                <div className="rig-img-box">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${rigCms[0].image}`} alt={rigCms[0].title} className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="giving-powr">
        <div className="container">
          <div className="rig-wraper">
            <div className="row">
              <div className="col-lg-6 col-md-6 coleft">
                <div className="rig-img-box">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${rigCms[1].image}`} alt={rigCms[1].title} className="img-fluid" />
                </div>
              </div>
              <div className="col-lg-6 col-md-6 colright">
                <div className="seprate">
                  <div className="rig-txt">
                    <div className="rig-heading">
                      <h3>{rigCms[1].title}</h3>
                      {renderHTML(rigCms[1].details)}
                    </div>
                  </div>
                  <div className="rig-txt bottomTxt">
                    <div className="rig-heading">
                      <h5>{rigCms[2].title}</h5>
                      {renderHTML(rigCms[2].details)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mother-all">
        <div className="container">
          <div className="rig-wraper">
            <div className="row">
              <div className="col-lg-6 col-md-6 coleft p-0">
                <div className="rig-txt">
                  <div className="rig-heading">
                    <h5>{rigCms[3].title}</h5>
                    {renderHTML(rigCms[3].details)}
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-6 colright p-0">
                <div className="rig-img-box">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${rigCms[3].image}`} alt={rigCms[3].title} className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Rig;
