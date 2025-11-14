import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useProductContext } from "../context/productcontext";
import axios from "axios";
import Loader from "../Components/Loader";

function ProductDetail() {
  const { id } = useParams();
  const { renderHTML } = useProductContext();
  const [data, setData] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState("");

  if (localStorage.getItem('login_data') == null) {
    navigate('/login');
  }

  const getPRD = async () => {
    try {
      const response = await axios.get(`https://immersive-gaming.demo-customproject.com/backend/api/get-product/${id}`);
      setData(response.data.data.product_detail);
      const existingCartItem = JSON.parse(localStorage.getItem(response.data.data.product_detail.id));
      if (existingCartItem) {
        setQuantity(existingCartItem.quantity);
      }
    } catch (error) {
      console.error("Failed to fetch product details:", error);
      navigate("/404");
    }
  };

  const updateCart = (product, newQuantity) => {
    const updatedCart = {
      ...product,
      quantity: newQuantity,
      price: product.price || product.previous_price,
    };
    localStorage.setItem(product.id, JSON.stringify(updatedCart));
  };

  const updateQuantity = (productId, increment) => {
    const newQuantity = increment ? quantity + 1 : quantity - 1;
    if (newQuantity < 1) return;
    setQuantity(newQuantity);
    if (data) {
      updateCart(
        {
          id: data.id,
          name: data.name,
          price: data.previous_price,
          photo: data.photo,
        },
        newQuantity
      );
    }
  };

  const addCart = (e) => {
    e.preventDefault();
    setIsAdding(true);
    updateCart(
      {
        id: data.id,
        name: data.name,
        price: data.previous_price,
        photo: data.photo,
      },
      quantity
    );

    setShowMessage(true);
    setTimeout(() => {
      setIsAdding(false);
      setShowMessage(false);
      navigate("/cart");
    }, 1000);
  };

  
  useEffect(() => {
    if (data?.photo) {
      setSelectedImage(data.photo);
    }
  }, [data]);

  const handleImageClick = (img) => {
    setSelectedImage(img.image);
  };

  const loginData = JSON.parse(localStorage.getItem('login_data')) || {};
  const prodData = id;
  const [formData, setFormData] = useState({
    user_id: loginData.id,
    item_id: prodData,
    name: '',
    email: '',
    review: '',
    rating: ''
  });;

  const [status, setStatus] = useState({ success: null, message: '' });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const setVal = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Submitting Form Data:", formData);
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}review`, formData);
      setStatus({ success: true, message: 'Review Added!' });
      setFormData({ user_id: loginData.id || '', product_id: prodData, name: '', email: '', review: '', rating: '' });
      document.querySelectorAll('[name="rating"]').forEach(el => el.checked = false);
    } catch (error) {
      console.error("Submission Error:", error.response ? error.response.data : error.message);
      setStatus({ success: false, message: 'Failed to send message. Please try again.' });
    }
  };


  useEffect(() => {
    getPRD();
  }, [id]);

  if (data === null) {
    return <Loader />;
  }

  return (
    <>
      <section className="pd-detail headerAndSection" id="header">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-5 col-md-5 colLeft">
              <div className="pdt-img">
                <img
                  src={`https://immersive-gaming.demo-customproject.com/backend/assets/images/${selectedImage}`}
                  alt={data.name}
                  className="img-fluid"
                />
              </div>
              <ul className="pd-listing">
                {data.images.map((img, index) => (
                  <li key={index} onClick={() => handleImageClick(img)}>
                    <img
                      src={`https://immersive-gaming.demo-customproject.com/backend/assets/images/${img.image}`}
                      alt={`${data.name} - ${index + 1}`}
                      className="img-fluid"
                    />
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-lg-7 col-md-7 colright">
              <div className="pdt-txt">
                <h4>{data.name}</h4>
                <div className="rates d-flex">
                  <span className="rating">4.5k Reviews </span>
                  <span className="bar mx-4">|</span>
                  <span className="write">Write your Review</span>
                </div>
                <div className="price">
                  <h6>
                    <del>${data.previous_price}</del>
                  </h6>
                  <h2>
                    <ins>${data.discount_price}</ins>
                  </h2>
                </div>
                <div className="des">{renderHTML(data.details)}</div>
                <div className="quantity">
                  <h5>Quantity</h5>
                  <div className="quantity_wpr">
                    <button className="qty-count qty-count--minus" type="button" disabled={quantity <= 1} onClick={() => updateQuantity(data.id, false)}>-</button>
                    <input className="product-qty" type="number" value={quantity} readOnly />
                    <button className="qty-count qty-count--add" type="button" onClick={() => updateQuantity(data.id, true)}>+</button>
                  </div>
                  <div className="btnsGp">
                    <div className="siteBtn">
                      <Link to="#" onClick={addCart} className="oreder m-0">
                        <span>{isAdding ? "Adding..." : "Add to cart"}</span>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="cateGory">
                  <p>Category: {data.category.name}</p>
                </div>
                {showMessage && <div className="msg-box green">Product added to Cart</div>}
                <div className="btmshape">
                  <img src="/images/battlbgShapeIMg.png" alt="Img" className="img-fluid" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="more-dt">
        <div className="container-fluid">
          <div className="row">
            <ul className="nav nav-pills mb-3" id="pills-tab" role="tablist">
              <li className="nav-item" role="presentation">
                <button className="nav-link active" id="pills-home-tab" data-bs-toggle="pill" data-bs-target="#pills-home" type="button" role="tab" aria-controls="pills-home" aria-selected="true"> Description </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className="nav-link" id="pills-profile-tab" data-bs-toggle="pill" data-bs-target="#pills-profile" type="button" role="tab" aria-controls="pills-profile" aria-selected="false" > Additional Information </button>
              </li>
              <li className="nav-item" role="presentation">
                <button className="nav-link" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills-contact" type="button" role="tab" aria-controls="pills-contact"
                  aria-selected="false" > Reviews </button>
              </li>
            </ul>
            <div className="tab-content" id="pills-tabContent">
              <div className="tab-pane fade show active" id="pills-home" role="tabpanel" aria-labelledby="pills-home-tab">
                <div className="description">
                  <div className="row">
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing.</p>
                    <div className="rig-txt">
                      <ul className="list">
                        <li><img src="/images/pdt-check.png" alt="Check" className="img-fluid" /><span>dolor sit amet </span></li>
                        <li><img src="/images/pdt-check.png" alt="Check" className="img-fluid" /><span>consectetur adipisicing sed do </span></li>
                        <li><img src="/images/pdt-check.png" alt="Check" className="img-fluid" /><span>dolor sit amet </span></li>
                        <li><img src="/images/pdt-check.png" alt="Check" className="img-fluid" /><span>consectetur adipisicing sed do </span></li>
                      </ul>
                    </div>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="pills-profile" role="tabpanel" aria-labelledby="pills-profile-tab">
                <div className="description">
                  <div className="row">
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</p>
                  </div>
                </div>
              </div>
              <div className="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab">
                <div className="description">
                  <form onSubmit={handleSubmit}>
                    <div className="row">
                      <div className="col-12">
                        <label className="d-block"> <h6>Add Your Review</h6></label>
                        <div className="rating">
                          <input type="radio" id="star-1" onClick={setVal} name="rating" defaultValue="5" />
                          <label htmlFor="">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path pathLength={360} d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" /></svg>
                          </label>
                          <input type="radio" id="star-2" onClick={setVal} name="rating" defaultValue="4" />
                          <label htmlFor="star-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path pathLength={360} d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" /></svg>
                          </label>
                          <input type="radio" id="star-3" onClick={setVal} name="rating" defaultValue="3" />
                          <label htmlFor="star-3">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path pathLength={360} d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" /></svg>
                          </label>
                          <input type="radio" id="star-4" onClick={setVal} name="rating" defaultValue="2" />
                          <label htmlFor="star-4">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path pathLength={360} d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" /></svg>
                          </label>
                          <input type="radio" id="star-5" onClick={setVal} name="rating" defaultValue="1" />
                          <label htmlFor="star-5">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path pathLength={360} d="M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" /></svg>
                          </label>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <input type="text" placeholder="Your Name" name="name" onChange={handleChange} value={formData.name} required />
                      </div>
                      <div className="col-md-6">
                        <input type="text" placeholder="Your Eamil" name="email" onChange={handleChange} value={formData.email} required />
                      </div>
                      <div className="col-md-12">
                        <textarea placeholder="Write Your Review" name="review" onChange={handleChange} value={formData.review} required />
                        <div className="rev-btn">
                          <button type="submit" className="btn-1 tabs-btn"> Post</button>
                        </div>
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetail;
