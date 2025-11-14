import axios from "axios";
import React, { useEffect, useState } from "react";
import Loader from "../Components/Loader";
import { useProductContext } from "../context/productcontext";

function Home() {
  const [homeBan, sethomeBan] = useState(null);
  const [homeCms, sethomeCms] = useState(null);
  const { renderHTML } = useProductContext();


  const getData = () => {
    axios.get(`${process.env.REACT_APP_API_URL}get-banners`).then(function (res) {
      sethomeBan(res.data.data[0]);
    })
  };

  const getCmsData = () => {
    axios.get(`${process.env.REACT_APP_API_URL}get-content/Homepage`).then(function (res) {
      sethomeCms(res.data.data);
    })
  };

  const [formData, setFormData] = useState({
    email: ''
  });

  const [status, setStatus] = useState({ success: null, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}set-newsletter`, formData);
      setStatus({ success: true, message: 'Message sent successfully!' });
      setFormData({ email: '' });
    } catch (error) {
      setStatus({ success: false, message: 'Failed to send message. Please try again.' });
    }
  };

  useEffect(() => {
    getData();
    getCmsData();
  }, []);

  if (homeBan === null || homeCms === null) {
    return <Loader />
  }

  return (
    <>
      <section className="main_slider" id="header" >
        <div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel" >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src={`${process.env.REACT_APP_SITE_IMAGES}${homeBan.photo}`} className="img-fluid bannerImg" alt="Immersive Gaming Img" />
              <div className="carousel-caption">
                <div className="container">
                  <div className="row">
                    <div className="banner_text">
                      <h1 className="">{homeBan.title} </h1>
                      <h5 className="">{homeBan.details} </h5>
                      <div className="siteBtn">
                        <a href="#" className="p-btn">
                          <span>Notify Me!</span>
                        </a>
                      </div>
                      <div className="go-down">
                        <a href="#power">
                          <img src="images/downArrow.png" alt="Go Down" className="wow-short" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="divider">
        <section className="battle">
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-6 coleft">
                <div className="battletxt">
                  <h3>{homeCms[0].title}</h3>
                  {renderHTML(homeCms[0].details)}
                </div>
              </div>
              <div className="col-lg-6 col-md-6 colRight">
                <div className="battleImg">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${homeCms[0].image}`} alt={homeCms[0].title} />
                </div>
              </div>
              <div className="battleBgImg">
                <img src="images/battlbgShapeIMg.png" alt="Battle Shape Img" className="battlbg" />
              </div>
            </div>
          </div>
        </section>

        <section className="about">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="headingBlock">
                  <h2 className="subheading">{homeCms[1].title}</h2>
                </div>
                <div className="headingBlock block1">
                  <h2 className="subheading">{homeCms[2].title}</h2>
                </div>
                <div className="headingBlock block2">
                  <h2 className="subheading">
                    {homeCms[3].title}
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="work">
          <div className="container">
            <div className="row">
              <div className="col-lg-8 col-md-8 coleft">
                <div className="workImg">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${homeCms[4].image}`} alt={homeCms[4].title} className="img-fluid" />
                </div>
              </div>
              <div className="col-lg-4 col-md-4 coleft">
                <div className="battletxt">
                  <h3>{homeCms[4].title}</h3>
                  {renderHTML(homeCms[4].details)}
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>
      <section className="power" id="power">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-12">
              <div className="battletxt">
                <h3>{homeCms[9].title}</h3>
                {renderHTML(homeCms[9].details)}
              </div>
            </div>
            <div className="col-12">
              <div className="powerImg">
                <img src="./images/powerImg.png" alt="Power Img" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="imersive" id="power">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-12">
              <div className="battletxt" >
                <h3> {homeCms[5].title}</h3>
                {renderHTML(homeCms[5].details)}
              </div>
            </div>
            <div className="col-12">
              <div className="immersiveImg">
                <img src="./images/immerSiveImg.png" alt="Immersive Img" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="d-box">
        <div className="container-fluid p-0">
          <div className="d-wraperBox">
            <div className="row">
              <div className="col-12">
                <div className="battletxt">
                  <h3>{homeCms[6].title}</h3>
                  {renderHTML(homeCms[6].details)}
                </div>
              </div>
              <div className="col-12">
                <div className="d-boxImg">
                  <img src={`${process.env.REACT_APP_SITE_IMAGES}${homeCms[6].image}`} alt={homeCms[6].title} className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="tailor">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-6 colRight">
              <div className="tailorImg">
                <img src={`${process.env.REACT_APP_SITE_IMAGES}${homeCms[7].image}`} alt={homeCms[7].title} />
              </div>
            </div>
            <div className="col-lg-6 col-md-6 coleft">
              <div className="tailorcontainer">
                <div className="battletxt">
                  <h3>{homeCms[7].title}</h3>
                  {renderHTML(homeCms[7].details)}
                </div>
                <div className="tailLeftImg">
                  <img src="images/tailRightImg.png" alt="img" className="battletxt img-fluid" />
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <div className="battletxt pt-4 mt-2">
              <h3 className="m-0">{homeCms[8].title}</h3>
              {renderHTML(homeCms[8].details)}
            </div>
          </div>
        </div>
      </section>
      <section className="subs">
        <div className="container">
          <div className="row">
            <div className="subswraper">
              <form className="battletxt pt-4 mt-2">
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <div className="siteBtn">
                  <button onClick={handleSubmit} type="submit" className="p-btn">
                    <span>Notify Me!</span>
                  </button>
                </div>
              </form>
              {status.message && (
                <p className={status.success ? 'success-message' : 'error-message'}>
                  {status.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
