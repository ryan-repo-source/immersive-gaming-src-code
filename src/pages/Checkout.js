import axios from "axios";
import React, { useEffect, useState } from "react";
import { omit } from 'lodash'
import Loader from "../Components/Loader";
import { useNavigate } from "react-router-dom";

function Checkout() {

  const navigate = useNavigate();
  const [status, setStatus] = useState({ success: null, message: '' });
  const [cartItems, setCartItems] = useState([]);
  const [orderSummary, setOrderSummary] = useState(null);
  const [orders, setOrders] = useState({
    BillingDetails: {
      user_id: JSON.parse(localStorage.getItem('login_data'))?.id || 'guest',
      first_name: "",
      last_name: "",
      address1: "",
      address2: "",
      company: "",
      state: "",
      town: "",
      country: "",
      zip: "",
      email: "",
      phone: "",
      total: "",
      subtotal: "",
      shipping: "",
    }
  });

  const fetchCartData = () => {
    let items = [];
    const cat = [];
    const keys = Object.keys(localStorage);
    keys.forEach((key) => {
      if (key !== "order") {
        const item = JSON.parse(localStorage.getItem(key));
        if (item && item.id && item.name) {
          items.push(item);
          cat.push({ product_id: item.id, quantity: item.quantity, price: item.price });
        }
      }
    });

    setOrders(prevState => ({ ...prevState, ['cartItems']: cat }));
    setCartItems(items);
    calculateOrderSummary(items);
  };

  useEffect(() => {
    fetchCartData();
  }, []);

  const calculateOrderSummary = (items) => {
    let subtotal = items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    let shipping = items.length > 0 ? 150 : 0;
    const order = {
      subtotal,
      shipping,
      tax: 0,
      total: subtotal + shipping,
    };
    setOrders(prevState => ({ ...prevState, BillingDetails: { ...prevState.BillingDetails, ['subtotal']: order.subtotal } }));
    setOrders(prevState => ({ ...prevState, BillingDetails: { ...prevState.BillingDetails, ['total']: order.total } }));
    setOrders(prevState => ({ ...prevState, BillingDetails: { ...prevState.BillingDetails, ['shipping']: order.shipping } }));
    localStorage.setItem("order", JSON.stringify(order));
    setOrderSummary(order);
  };

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrders(prevState => ({ ...prevState, BillingDetails: { ...prevState.BillingDetails, [name]: value } }));
    validate(e.target.name, e.target.value);
  }

  const validate = (name, value) => {
    switch (name) {
      case 'first_name':
      case 'last_name':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, [name]: 'Field cannot be empty' })
        } else {
          let newObj = omit(errors, "first_name");
          setErrors(newObj);

        }
        break;
      case 'country':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, country: 'Field cannot be empty' })
        } else {
          let newObj = omit(errors, "country");
          setErrors(newObj);

        }
        break;
      case 'address1':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, address1: 'Field cannot be empty' })
        } else {
          let newObj = omit(errors, "address1");
          setErrors(newObj);

        }
        break;
      case 'address2':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, address2: 'Field cannot be empty' })
        } else {
          let newObj = omit(errors, "address2");
          setErrors(newObj);

        }
        break;
      case 'town':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, town: 'Field cannot be empty' })
        } else {
          let newObj = omit(errors, "town");
          setErrors(newObj);

        }
        break;
      case 'state':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, state: 'Field cannot be empty' })
        } else {
          let newObj = omit(errors, "state");
          setErrors(newObj);

        }
        break;
      case 'zip':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, zip: 'Field cannot be empty' })
        } else {
          let newObj = omit(errors, "zip");
          setErrors(newObj);

        }
        break;
      case 'phone':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, phone: 'Field cannot be empty' })
        } else if (!new RegExp(/^\+?[0-9]\d{1,20}$/).test(value)) {
          setErrors({ ...errors, phone: 'Invalid Phone Number' })
        } else {
          let newObj = omit(errors, "phone");
          setErrors(newObj);

        }
        break;
      case 'email':
        if (value === null || value == undefined || value == '') {
          setErrors({ ...errors, email: 'Field cannot be empty' })
        } else if (!/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(value)) {
          setErrors({ ...errors, email: 'Invalid Email Address' })
        } else {
          let newObj = omit(errors, "email");
          setErrors(newObj);

        }
        break;

      default:
        break;
    }
  }

  const saveOrder = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}save-order`, orders)
      setStatus({ success: true, message: "Order placed successfully" });
      setOrders({ BillingDetails: { first_name: "", last_name: "", address1: "", address2: "",
       company: "", state: "", town: "", country: "", zip: "", email: "", phone: "", total: "", subtotal: "", shipping: "" } })
      setTimeout(function () {
        navigate("/thankyou");
      }, 1000)
    } catch (error) {
      setStatus({ success: false, message: error.message });
    }
  }

  if (!orderSummary) {
    return <Loader />;
  }

  return (
    <>
      <section className="checkout_page headerAndSection" id="header">
        <div className="container">
          <div className="row">
            <div className="col-sm-7">
              <div className="billing_form">
                <h3>Billing Details</h3>
                <form onSubmit={saveOrder}>
                  <div className="row">
                    <div className="col-sm-6">
                      <label>First Name*</label>
                      <input type="text" name="first_name" value={orders.first_name} onChange={handleChange} />
                      {errors.first_name ? <div className='errorr'>{errors.first_name}</div> : false}
                    </div>
                    <div className="col-sm-6">
                      <label>Last Name*</label>
                      <input type="text" name="last_name" value={orders.last_name} onChange={handleChange} />
                      {errors.last_name ? <div className='errorr'>{errors.last_name}</div> : false}
                    </div>
                    <div className="col-sm-12">
                      <label>Company Name (Optional)</label>
                      <input type="text" name="company" value={orders.company} onChange={handleChange} />
                    </div>
                    <div className="col-sm-12">
                      <label>Country / Region *</label>
                      <input type="text" name="country" placeholder="United States" value={orders.country} onChange={handleChange} />
                      {errors.country ? <div className='errorr'>{errors.country}</div> : false}
                    </div>
                    <div className="col-sm-12">
                      <label>Street Address*</label>
                      <input type="text" name="address1" placeholder="House Number and Street Name" value={orders.address1} onChange={handleChange} />
                      {errors.address1 ? <div className='errorr'>{errors.address1}</div> : false}
                      <input type="text" name="address2" placeholder="Apartment, Suite, unit etc" value={orders.address2} onChange={handleChange} />
                      {errors.address2 ? <div className='errorr'>{errors.address2}</div> : false}
                    </div>
                    <div className="col-sm-6">
                      <label>Town / City *</label>
                      <input type="text" name="town" value={orders.town} onChange={handleChange} />
                      {errors.town ? <div className='errorr'>{errors.town}</div> : false}
                    </div>
                    <div className="col-sm-6">
                      <label>State*</label>
                      <input type="text" name="state" value={orders.state} onChange={handleChange} />
                      {errors.state ? <div className='errorr'>{errors.state}</div> : false}
                    </div>
                    <div className="col-sm-6">
                      <label>Zip*</label>
                      <input type="number" name="zip" value={orders.zip} onChange={handleChange} />
                      {errors.zip ? <div className='errorr'>{errors.zip}</div> : false}
                    </div>
                    <div className="col-sm-6">
                      <label>Phone*</label>
                      <input type="number" name="phone" value={orders.phone} onChange={handleChange} />
                      {errors.phone ? <div className='errorr'>{errors.phone}</div> : false}
                    </div>
                    <div className="col-sm-12">
                      <label>Email Address*</label>
                      <input type="email" name="email" value={orders.email} onChange={handleChange} />
                      {errors.email ? <div className='errorr'>{errors.email}</div> : false}
                    </div>
                  </div>
                  <button className="oreder"> Submit Now</button>
                </form>
                {status.message && (
                  <p className={status.success ? 'success-message' : 'error-message'}>
                    {status.message}
                  </p>
                )}
              </div>
            </div>
            <div className="col-sm-5">
              <div className="cart_sidebar">
                <h3>Your Order</h3>
                <h5 className="h-sub">Product</h5>
                <ul className="cart_lst">
                  {cartItems.map((item, index) => (
                    <li key={index}>
                      <span>{item.name} <div className="quant"> x {item.quantity}</div></span> <span>$ {item.price}</span>
                    </li>
                  ))}

                  <h4>Subtotal <span>${orderSummary.subtotal.toFixed(2)}</span></h4>
                </ul>
                <h5 className="h-sub mt-3">
                  Total <span>${orderSummary.total.toFixed(2)}</span>
                </h5>
                <h6 className="payment-h">Payment Methods</h6>
                <ul className="radiosss radiosss-payments">
                  <li>
                    <input type="radio" name="direct" id="direct" data-bs-toggle="collapse" href="#direct-p" role="button" aria-expanded="false" aria-controls="collapseExample" className="collapsed" />
                    <label for="direct">Direct Bank Transfer</label>
                  </li>
                  <li>
                    <div className="collapse" id="direct-p">
                      <div className="card card-body">
                        <p className="p-same-p">
                          Lorem ipsum dolor sit amet, consectetur adipisicing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua. Ut enim ad minim veniam, quis
                          nostrud exercitation ullamco laboris nisi ut aliquip
                          ex ea commodo
                        </p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input type="radio" name="direct" id="cp" data-bs-toggle="collapse" href="#payment-pp" role="button" aria-expanded="false" aria-controls="collapseExample"
                      className="collapsed" />
                    <label for="cp">Check Pyaments</label>
                  </li>
                  <li>
                    <div className="collapse" id="payment-pp">
                      <div className="card card-body">
                        <p className="p-same-p">
                          Lorem ipsum dolor sit amet, consectetur adipisicing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua. Ut enim ad minim veniam, quis
                          nostrud exercitation ullamco laboris nisi ut aliquip
                          ex ea commodo
                        </p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input type="radio" name="direct" id="cod" data-bs-toggle="collapse" href="#dilivery-pp" role="button" aria-expanded="false" aria-controls="collapseExample"
                      className="collapsed" />
                    <label for="cod">Cash On Delivery</label>
                  </li>
                  <li>
                    <div className="collapse" id="dilivery-pp">
                      <div className="card card-body">
                        <p className="p-same-p">
                          Lorem ipsum dolor sit amet, consectetur adipisicing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua. Ut enim ad minim veniam, quis
                          nostrud exercitation ullamco laboris nisi ut aliquip
                          ex ea commodo
                        </p>
                      </div>
                    </div>
                  </li>
                  <li>
                    <input type="radio" name="direct" id="paypal" data-bs-toggle="collapse" href="#paypal-pp" role="button" aria-expanded="false" aria-controls="collapseExample"
                      className="collapsed" />
                    <label for="paypal">Paypal</label>
                  </li>
                  <li>
                    <div className="collapse" id="paypal-pp">
                      <div className="card card-body">
                        <p className="p-same-p">
                          Lorem ipsum dolor sit amet, consectetur adipisicing
                          elit, sed do eiusmod tempor incididunt ut labore et
                          dolore magna aliqua. Ut enim ad minim veniam, quis
                          nostrud exercitation ullamco laboris nisi ut aliquip
                          ex ea commodo
                        </p>
                      </div>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Checkout;
