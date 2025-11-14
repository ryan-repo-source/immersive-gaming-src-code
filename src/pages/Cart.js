import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";
import { useProductContext } from "../context/productcontext";
import Loader from "../Components/Loader";

function Cart() {
  const { products, renderHTML } = useProductContext();
  const [cartItems, setCartItems] = useState([]);
  const [orderSummary, setOrderSummary] = useState(null);

  const fetchCartData = () => {
    let items = [];
    const keys = Object.keys(localStorage);

    keys.forEach((key) => {
      if (key !== "order") {
        const item = JSON.parse(localStorage.getItem(key));
        if (item && item.id && item.name) {
          items.push(item);
        }
      }
    });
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
    localStorage.setItem("order", JSON.stringify(order));
    setOrderSummary(order);
  };

  const updateQuantity = (id, increment) => {
    const updatedCart = cartItems.map((item) => {
      if (item.id === id) {
        const newQuantity = increment
          ? Math.min(item.quantity + 1, 10)
          : Math.max(item.quantity - 1, 1);
        localStorage.setItem(id, JSON.stringify({ ...item, quantity: newQuantity }));
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setCartItems(updatedCart);
    calculateOrderSummary(updatedCart);
  };

  const removeItem = (id) => {
    localStorage.removeItem(id);
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    calculateOrderSummary(updatedCart);
  };

  if (!orderSummary) {
    return <Loader />;
  }

  return (
    <section className="shopping_cart headerAndSection" id="header">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 col-md-12 col-sm-12">
            <div className="shopping_cart_table">
              {/* <h2>Shopping Cart</h2> */}
              {cartItems.length > 0 ? (
                <div className="table-responsive">
                  <table className="w-100">
                    <thead>
                      <tr>
                        <th className="w-40">Product</th>
                        <th>Quantity</th>
                        <th>Total Price</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((cartItem) => {
                        const product = products.find((prod) => prod.id === cartItem.id);
                        return (
                          <tr key={cartItem.id}>
                            <td>
                              <div className="cart_box_product">
                                <div className="cart_product_img brown-feat-col">
                                  <img src={`https://immersive-gaming.demo-customproject.com/backend/assets/images/${product?.photo}`} alt={product?.name} />
                                </div>
                                <div className="cart_product_name">
                                  <p>{product?.name}</p>
                                  {renderHTML(product?.details || "")}
                                </div>
                              </div>
                            </td>
                            <td>
                              <div className="quanity product-detail">
                                <div className="qty-input">
                                  <button className="qty-count qty-count--minus" type="button" onClick={() => updateQuantity(cartItem.id, false)} > - </button>
                                  <input className="product-qty" type="number" value={cartItem.quantity} readOnly />
                                  <button className="qty-count qty-count--add" type="button" onClick={() => updateQuantity(cartItem.id, true)} > + </button>
                                </div>
                              </div>
                            </td>
                            <td>
                              <p className="t_price">
                                ${cartItem.price * cartItem.quantity}
                              </p>
                            </td>
                            <td>
                              <button onClick={() => removeItem(cartItem.id)} className="remove-btn" >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">{/*!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.*/}<path d="M135.2 17.7L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-7.2-14.3C307.4 6.8 296.3 0 284.2 0L163.8 0c-12.1 0-23.2 6.8-28.6 17.7zM416 128L32 128 53.2 467c1.6 25.3 22.6 45 47.9 45l245.8 0c25.3 0 46.3-19.7 47.9-45L416 128z" /></svg>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="no_products_parent">
                  <div className="notfound">No items in Cart</div>
                </div>
              )}
              <div className="cart_recipt">
                <Link to="/accessories">
                  <FaChevronLeft size={14} />
                  <span>Continue Shopping</span>
                </Link>

              </div>
            </div>
          </div>
          <div className="col-lg-4 col-md-12 col-sm-12">
            {/* <div className="payment_card">
              <h3>Payment Info</h3>
              <div className="credit_paypal">
                <h6>TOTAL PRICE</h6>
                <Link to="/">
                  <img src="images/credit.png" alt="Credit Card" /> Credit card
                </Link>
                <Link to="">
                  <img src="images/paypal.png" alt="PayPal" /> Paypal
                </Link>
              </div>
              <form>
                <label>Name On Card:</label>
                <input
                  type="text"
                  name="name_card"
                  placeholder="Your Name"
                  required
                />
                <label>Card Number:</label>
                <input
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9\s]{13,19}"
                  maxLength="19"
                  placeholder="**** **** **** 3271"
                  required
                />
                <div className="expiry_cvv">
                  <div className="expiry_date">
                    <label>Expiration Date:</label>
                    <select required>
                      <option disabled selected>
                        MM
                      </option>
                      {[...Array(12)].map((_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                    <select required>
                      <option disabled selected>
                        YYYY
                      </option>
                      {Array.from({ length: 10 }, (_, i) => 2023 + i).map(
                        (year) => (
                          <option key={year} value={year}>
                            {year}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                  <div className="cvv_box">
                    <label>CVV:</label>
                    <input
                      type="text"
                      pattern="\d{3,4}"
                      maxLength="4"
                      placeholder="123"
                      required
                    />
                  </div>
                </div>
                <div className="siteBtn">
                  <Link to="/checkout" className="order">
                    Submit Now
                  </Link>
                </div>
              </form>
            </div> */}
            <div className="recipt">
              <ul>
                <li>
                  Subtotal: <span>${orderSummary.subtotal.toFixed(2)}</span>
                </li>
                <li>
                  Shipping:{" "}
                  <span className="shipping-price">
                    ${orderSummary.shipping.toFixed(2)}
                  </span>
                </li>
                <li>
                  Total:{" "}
                  <span className="total-price">
                    ${orderSummary.total.toFixed(2)}
                  </span>
                </li>
              </ul>
            </div>
            <div className="cart_recipt">
              <Link to="/checkout">
                <span>Checkout</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cart;
