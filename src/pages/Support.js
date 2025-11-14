import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaPaperPlane } from "react-icons/fa";
import { useProductContext } from "../context/productcontext";
import axios from "axios";
import { omit } from 'lodash'
import Loader from "../Components/Loader";

function Support() {

  const { footerInfo, infoFooter } = useProductContext();
  const [faqs, setFaqs] = useState(null);

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    services: '',
    email: '',
    message: '',
    phone: '',
  });

  const [status, setStatus] = useState({ success: null, message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    validate(e.target.name, e.target.value);
  };
  const [errors, setErrors] = useState({});
  const validate = (name, value) => {
    switch (name) {
      case 'first_name':
      case 'last_name':
        if (!/^[A-Za-z\s]+$/.test(value)) {
          setErrors({
            ...errors,
            [name]: 'Invalid format. Only letters are allowed.',
          });
        } else {
          const newObj = omit(errors, name);
          setErrors(newObj);
        }
        break;

      case 'phone':
        if (!/^\d{10,15}$/.test(value)) {
          setErrors({
            ...errors,
            [name]: 'Invalid phone format. Only numbers (10-15 digits) are allowed.',
          });
        } else {
          const newObj = omit(errors, name);
          setErrors(newObj);
        }
        break;

      case 'email':
        if (!/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(value)) {
          setErrors({
            ...errors, [name]: 'Enter a valid email address.',
          });
        } else {
          const newObj = omit(errors, name);
          setErrors(newObj);
        }
        break;
      case 'subject':
        if (value === null || value == undefined || value == '') {
          setErrors({
            ...errors,
            [name]: 'Field cannot be empty',
          });
        } else {
          const newObj = omit(errors, name);
          setErrors(newObj);
        }
        break;
      case 'message':
        if (value === null || value == undefined || value == '') {
          setErrors({
            ...errors,
            [name]: 'Field cannot be empty',
          });
        } else {
          const newObj = omit(errors, name);
          setErrors(newObj);
        }
        break;

      default:
        break;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}inquiry`, formData);
      setStatus({ success: true, message: 'Message sent successfully!' });
      setFormData({ first_name: '', last_name: '', services: '', email: '', phone: '', });
    } catch (error) {
      setStatus({ success: false, message: 'Failed to send message. Please try again.' });
    }
  };

  const getFaqs = async () => {
    await axios.get(`${process.env.REACT_APP_API_URL}get-faqs`).then((res) => {
      setFaqs(res.data.data);
    })
  }

  useEffect(() => {
    footerInfo();
    getFaqs();
  }, [])

  if (faqs === null) {
    return <Loader />;
  }

  return (
    <>
      <section className="contact-sec headerAndSection" id="header">
        <div className="container">
          <div className="rig-wraper">
            <div className="row">
              <div className="col-lg-7 col-md-7 col-12 p-0">
                <div className="contact-frm">
                  <h4>Get In Touch</h4>
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-lg-6">
                        <input type="text" name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} required />
                        {errors.first_name ? <div className='errorr'>{errors.first_name}</div> : false}
                      </div>
                      <div className="col-lg-6">
                        <input type="text" name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} required />
                        {errors.last_name ? <div className='errorr'>{errors.last_name}</div> : false}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-lg-6">
                        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
                        {errors.email ? <div className='errorr'>{errors.email}</div> : false}
                      </div>
                      <div className="col-lg-6">
                        <input type="number" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
                        {errors.phone ? <div className='errorr'>{errors.phone}</div> : false}
                      </div>
                      <div className="col-lg-6">
                        <div className="service-drop">
                          <div className="select-dropdown">
                            <select name="subject" value={formData.subject} onChange={handleChange} required>
                              <option value="" disabled>Services</option>
                              <option value="Services 1">Services 1</option>
                              <option value="Services 2">Services 2</option>
                              <option value="Services 3">Services 3</option>
                            </select>
                            <img src="images/select-down.png" alt="img" className="img-fluid dwon" />
                          </div>
                          {errors.subject ? <div className='errorr'>{errors.subject}</div> : false}
                        </div>
                      </div>
                      <div className="col-lg-6">
                        <input type="text" name="message" placeholder="Message" value={formData.message} onChange={handleChange} required />
                        {errors.message ? <div className='errorr'>{errors.message}</div> : false}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-lg-12">
                        <button> submit <i className="fas fa-paper-plane" aria-hidden="true"></i><FaPaperPlane color="black" /></button>
                      </div>
                    </div>
                  </form>
                  {status.message && (
                    <p className={status.success ? 'success-message' : 'error-message'}>
                      {status.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="col-lg-5 col-md-5 col-12 p-0">
                <div className="ctct-detl">
                  <h4>Contact Details</h4>
                  <ul>
                    <li><img src="images/contacticon1.png" /></li>
                    <li><Link to="">{infoFooter.address}</Link></li>
                  </ul>
                  <ul>
                    <li><img src="images/contacticon2.png" /></li>
                    <li><Link to={`tel:${infoFooter.phone}`}>Tel: {infoFooter.phone}</Link>
                    </li>
                  </ul>
                  <ul>
                    <li><img src="images/contacticon3.png" /></li>
                    <li>
                      <Link to={`mailto:${infoFooter.email}`}>{infoFooter.email} </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="faqs px-5">
        <div className="container-fluid">
          <div className="headers">
            <h3>Frequently Asked Questions</h3>
          </div>
          <div className="fqsWraper">
            <div className="row">
              <div className="col-lg-12 col-md-12 col-12 coleft">
                <div className="accordion" id="accordionPanelsStayOpenExample">
                  {faqs.map((item, index) => {
                    return (
                      <div className="accordion-item" key={index}>
                        <h5 className="accordion-header" id={`panelsStayOpen-heading${index}`}>
                          <button className={`accordion-button ${index === 0 ? "" : "collapsed"}`} type="button" data-bs-toggle="collapse"
                            data-bs-target={`#panelsStayOpen-collapse${index}`} aria-expanded={index === 0 ? "true" : "false"} aria-controls={`panelsStayOpen-collapse${index}`}>
                            {item.title}
                          </button>
                        </h5>
                        <div id={`panelsStayOpen-collapse${index}`} className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`}
                          aria-labelledby={`panelsStayOpen-heading${index}`}>
                          <div className="accordion-body">
                            <p>{item.details}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Support;
