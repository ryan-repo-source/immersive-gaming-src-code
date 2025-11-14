import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Loader from '../Components/Loader';
import axios from 'axios';
import { omit } from 'lodash'
import Side_bar from '../Components/Side_bar';

function Profile() {

    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState(null);
    const navigate = useNavigate();
    if (localStorage.getItem('login_data') == null) {
        navigate('/login');
    }
    const getUsr = JSON.parse(localStorage.getItem('login_data'));
    const [user, setUser] = useState(null);

    useEffect(() => {
        setUser(getUsr)
    }, [])

    const updateUser = async (e) => {
        e.preventDefault();
        e.target.classList.add("loadin");
        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL}update-user`, { ...user });
            if (response.status === 200) {
                localStorage.setItem("login_data", JSON.stringify(response.data.data.attributes));
                setMessage("User updated successfully!");
                setMessageType("success");
            } else {
                setMessage("Something went wrong. Please try again.");
                setMessageType("error");
            }
        } catch (error) {
            console.error("Error updating user:", error);
            setMessage("Failed to update user. Please check your connection or try again later.");
            setMessageType("error");
        } finally {
            e.target.classList.remove("loadin");
        }
    };


    const setVal = (e) => {
        setUser((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        validate(e.target.name, e.target.value);
    }

    const [errors, setErrors] = useState({});

    const validate = (name, value) => {
        switch (name) {
            case 'fname':
            case 'lname':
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

            case 'contact':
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
                        ...errors,
                        [name]: 'Enter a valid email address.',
                    });
                } else {
                    const newObj = omit(errors, name);
                    setErrors(newObj);
                }
                break;

            case 'address_1':
                if (value.length < 4) {
                    setErrors({
                        ...errors,
                        [name]: 'Address must be at least 4 characters.',
                    });
                } else {
                    const newObj = omit(errors, name);
                    setErrors(newObj);
                }
                break;

            case 'country':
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

            case 'city':
                if (!/^[A-Za-z\s]+$/.test(value)) {
                    setErrors({
                        ...errors,
                        [name]: 'Invalid city format. Only letters are allowed.',
                    });
                } else {
                    const newObj = omit(errors, name);
                    setErrors(newObj);
                }
                break;

            case 'state':
                if (!/^[A-Za-z\s]+$/.test(value)) {
                    setErrors({
                        ...errors,
                        [name]: 'Invalid state format. Only letters are allowed.',
                    });
                } else {
                    const newObj = omit(errors, name);
                    setErrors(newObj);
                }
                break;

            case 'zip':
                if (!/^\d{5}(-\d{4})?$/i.test(value)) {
                    setErrors({
                        ...errors,
                        [name]: 'Invalid US postcode format.',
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

    if (user === null) {
        return <Loader />
    }

    return (
        <div>
            <section className='profile_sec'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-4 col-md-5'>
                            <Side_bar />
                        </div>
                        <div className='col-lg-8 col-md-7'>
                            <div className='profile_wrpr'>
                                <h2>Your Info</h2>
                                <form>
                                    <div className='form-grp'>
                                        <div>
                                            <label>First Name</label>
                                            <input type='text' name='fname' value={user.fname} onChange={setVal} />
                                            {errors.fname ? <div className='errorr'>{errors.fname}</div> : false}
                                        </div>
                                        <div>
                                            <label>last Name</label>
                                            <input type='text' name='lname' value={user.lname} onChange={setVal} />
                                            {errors.lname ? <div className='errorr'>{errors.lname}</div> : false}
                                        </div>
                                    </div>
                                    <div className='form-grp'>
                                        <div>
                                            <label>Email</label>
                                            <input type='email' name='email' value={user.email} onChange={setVal} />
                                            {errors.email ? <div className='errorr'>{errors.email}</div> : false}
                                        </div>
                                        <div>
                                            <label>Phone Number</label>
                                            <input type='number' name='contact' value={user.contact} onChange={setVal} />
                                            {errors.contact ? <div className='errorr'>{errors.contact}</div> : false}
                                        </div>
                                    </div>
                                    <div className='form-grp'>
                                        <div className='w-100'>
                                            <label>Address</label>
                                            <input type='text' name='address_1' value={user.address_1} onChange={setVal} />
                                            {errors.address_1 ? <div className='errorr'>{errors.address_1}</div> : false}
                                        </div>
                                    </div>
                                    <div className='form-grp'>
                                        <div>
                                            <label>Country</label>
                                            <input type='text' name='country' value={user.country} onChange={setVal} />
                                            {errors.country ? <div className='errorr'>{errors.country}</div> : false}
                                        </div>
                                        <div>
                                            <label>City</label>
                                            <input type='text' name='city' value={user.city} onChange={setVal} />
                                            {errors.city ? <div className='errorr'>{errors.city}</div> : false}
                                        </div>
                                    </div>
                                    <div className='form-grp'>
                                        <div>
                                            <label>State</label>
                                            <input type='text' name='state' value={user.state} onChange={setVal} />
                                            {errors.state ? <div className='errorr'>{errors.state}</div> : false}
                                        </div>
                                        <div>
                                            <label>Postal Code</label>
                                            <input type='text' name='zip' value={user.zip} onChange={setVal} />
                                            {errors.zip ? <div className='errorr'>{errors.zip}</div> : false}
                                        </div>
                                    </div>
                                    <button type='submit' onClick={updateUser}>Update Info</button>
                                    {message && (
                                        <p className={`message ${messageType === "success" ? 'success-message' : 'error-message'}`}>
                                            {message}
                                        </p>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Profile
