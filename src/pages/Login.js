import axios from "axios";
import { omit } from 'lodash'
import React, { useEffect, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('login_data') !== null) {
      navigate('/')
    }
  }, [])

  const [visible, setVisible] = useState({
    passwordd: false,
    c_password: false,
    l_password: false,
  });

  const [login, setLogin] = useState({
    email: '',
    password: '',
  });

  const [userRegister, setUserRegister] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    confirm_password: ''
  });

  const setLoginParam = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };
  const [errors, setErrors] = useState({});
  const setVal = (e) => {
    e.persist();
    setUserRegister({ ...userRegister, [e.target.name]: e.target.value });
    validate(e.target.name, e.target.value);
  };

  const validate = (name, value) => {
    switch (name) {
      case 'first_name':
      case 'last_name':
        if (!/^[A-Za-z\s]+$/.test(value)) {
          setErrors({ ...errors, [name]: 'Invalid format. Only letters are allowed.', });
        } else {
          const newObj = omit(errors, name);
          setErrors(newObj);
        }
        break;

      case 'phone':
        if (!/^\d{10,15}$/.test(value)) {
          setErrors({
            ...errors,
            phone: 'Invalid phone format. Only numbers (10-15 digits) are allowed.',
          });
        } else {
          const newObj = omit(errors, 'phone');
          setErrors(newObj);
        }
        break;

      case 'address':
        if (value.length < 4) {
          setErrors({
            ...errors,
            address: 'Address must be at least 4 characters.',
          });
        } else {
          const newObj = omit(errors, 'address');
          setErrors(newObj);
        }
        break;

      case 'email':
        if (
          !/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(value)
        ) {
          setErrors({
            ...errors,
            email: 'Enter a valid email address.',
          });
        } else {
          const newObj = omit(errors, 'email');
          setErrors(newObj);
        }
        break;

      case 'password':
        if (
          !/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/.test(value)
        ) {
          setErrors({
            ...errors,
            password:
              'Password must be at least 8 characters with uppercase, lowercase, and numbers.',
          });
        } else {
          const newObj = omit(errors, 'password');
          setErrors(newObj);
        }
        break;

      case 'confirm_pass':
        if (value !== userRegister.password) {
          setErrors({
            ...errors,
            confirm_pass: 'Passwords do not match.',
          });
        } else {
          const newObj = omit(errors, 'confirm_pass');
          setErrors(newObj);
        }
        break;

      default:
        break;
    }
  };

  const togglePasswordVisibility = (field) => {
    setVisible({ ...visible, [field]: !visible[field] });
  };

  const [loginMessage, setLoginMessage] = useState({ type: '', text: '' });
  const [registerMessage, setRegisterMessage] = useState({ type: '', text: '' });

  const LoginForm = async (e) => {
    e.preventDefault();
    setLoginMessage({ type: '', text: '' });
    if (login.email && login.password) {
      e.target.classList.add('loadin');
      try {
        const response = await axios.post(`${process.env.REACT_APP_API_URL}user-login`, login);
        if (response.status === 200 && response.data.status === true) {
          setLoginMessage({ type: 'success', text: 'Login successful! Redirecting...' });
          setLogin({ email: '', password: '' });
          setTimeout(() => {
            localStorage.setItem('login_data', JSON.stringify(response.data.data));
            window.location.replace('/profile');
          }, 1000);
        } else {
          setLoginMessage({ type: 'error', text: 'Incorrect email or password' });
        }
      } catch (error) {
        if (error.response && error.response.status === 401) {
          setLoginMessage({ type: 'error', text: 'Incorrect email or password' });
        } else {
          setLoginMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
        }
      } finally {
        e.target.classList.remove('loadin');
      }
    } else {
      setLoginMessage({ type: 'error', text: 'Please enter email and password' });
    }
  };

  const userRegistation = async (e) => {
    e.preventDefault();
    setRegisterMessage({ type: '', text: '' });
    if (userRegister.first_name && userRegister.last_name && userRegister.email && userRegister.password &&
      userRegister.password === userRegister.confirm_password) {
      e.target.classList.add('loadin');
      try {
        const response = await axios.post(`${process.env.REACT_APP_API_URL}register-user`, userRegister);
        if (response.data.data.message === 'Success') {
          setRegisterMessage({ type: 'success', text: 'Registration successful! Redirecting...' });
          setUserRegister({ first_name: '', last_name: '', email: '', password: '', confirm_password: '' });
          localStorage.setItem('login_data', JSON.stringify(response.data.data.attributes));
          setTimeout(() => {
            // navigate('/');
            window.location.replace('/profile');
          }, 1000);
        } else {
          setRegisterMessage({ type: 'error', text: 'Registration failed. Please try again.' });
        }
      } catch (error) {
        setRegisterMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
        console.error(error);
      } finally {
        e.target.classList.remove('loadin');
      }
    } else {
      setRegisterMessage({ type: 'error', text: 'Please fill all fields correctly.' });
    }
  };

  return (
    <section className="ls-fold1" id="header">
      <div className="container">
        <div className="row justify-content-center mt-5">
          <div className="col-md-6">
            <form className="login-form" noValidate>
              <h2>Log in Your Account</h2>
              <input type="email" name="email" placeholder="User Name" onChange={setLoginParam} value={login.email} required />
              <div className="pass">
                <input type={visible.l_password ? 'text' : "password"} name="password" placeholder="Password" onChange={setLoginParam} value={login.password} required />
                <i onClick={() => togglePasswordVisibility("l_password")}>
                  {visible.l_password ? <FaEye /> : <FaEyeSlash />}
                </i>
              </div>
              <div className="form-btm">
                <div>
                  <input type="checkbox" id="remember" name="remember_me" />
                  <label htmlFor="remember">Remember me</label>
                </div>
                <Link to="https://immersive-gaming.demo-customproject.com/backend/user/forgot">Forgot Password</Link>
              </div>
              <button type="submit" onClick={LoginForm}>LogIn</button>
              {loginMessage.text && (
                <p className={loginMessage.type === 'success' ? 'success-message' : 'error-message'}>
                  {loginMessage.text}
                </p>
              )}
            </form>
          </div>

          <div className="col-md-6">
            <form className="login-form">
              <h2>Register Your Account</h2>
              <div className="row">
                <div className="col-md-6">
                  <input type="text" name="first_name" placeholder="First Name" onChange={setVal} value={userRegister.first_name} required />
                  {errors.first_name ? <div className='errorr'>{errors.first_name}</div> : false}
                </div>
                <div className="col-md-6">
                  <input type="text" name="last_name" placeholder="Last Name" onChange={setVal} value={userRegister.last_name} required />
                  {errors.last_name ? <div className='errorr'>{errors.last_name}</div> : false}
                </div>
              </div>
              <input type="email" name="email" placeholder="Email Address" onChange={setVal} value={userRegister.email} required />
              {errors.email ? <div className='errorr'>{errors.email}</div> : false}
              <div className="pass">
                <input type={visible.passwordd ? "text" : "password"} name="password" placeholder="Password" onChange={setVal} value={userRegister.password} required />
                {errors.password ? <div className='errorr'>{errors.password}</div> : false}
                <i onClick={() => togglePasswordVisibility("passwordd")}>
                  {visible.passwordd ? <FaEye /> : <FaEyeSlash />}
                </i>
              </div>
              <div className="pass">
                <input type={visible.c_password ? "text" : "password"} name="confirm_password" placeholder="Retype Password" onChange={setVal} value={userRegister.confirm_password} required />
                {errors.confirm_password ? <div className='errorr'>{errors.confirm_password}</div> : false}
                <i onClick={() => togglePasswordVisibility("c_password")}>
                  {visible.c_password ? <FaEye /> : <FaEyeSlash />}
                </i>
              </div>
              <div className="reg-frombtm">
                <span> By creating an account, you agree to our <Link to="#">Terms and Conditions</Link></span>
              </div>
              <button type="submit" onClick={userRegistation}>CREATE ACCOUNT</button>
              {registerMessage.text && (
                <p className={registerMessage.type === 'success' ? 'success-message' : 'error-message'}>
                  {registerMessage.text}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Login;
