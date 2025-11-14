import React, { useState } from 'react';
import { omit } from 'lodash'
import Side_bar from '../Components/Side_bar';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import axios from 'axios';

function Reset_password() {
    const [data, setData] = useState({
        id: JSON.parse(localStorage.getItem('login_data'))?.id || '',
        old_password: '',
        password: '',
        confirm_password: ''
    });

    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [visibility, setVisibility] = useState({
        old_password: false,
        password: false,
        confirm_password: false
    });
    const [errors, setErrors] = useState({});

    const toggleVisibility = (field) => {
        setVisibility(prevState => ({ ...prevState, [field]: !prevState[field] }));
    };

    const setVal = (e) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
        validate(e.target.name, e.target.value);
    };

    const validate = (name, value) => {
        switch (name) {
            case 'password':
                if (
                    !new RegExp(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$/).test(value)
                ) {
                    setErrors({
                        ...errors,
                        password: 'Password should contains atleast 8 charaters and containing uppercase,lowercase and numbers'
                    })
                } else {

                    let newObj = omit(errors, "password");
                    setErrors(newObj);

                }
                break;
            case 'confirm_pass':
                if (value !== data.password) {
                    setErrors({
                        ...errors,
                        confirm_pass: "Password does not match"
                    })
                } else {
                    let newObj = omit(errors, "confirm_pass");
                    setErrors(newObj);
                }
                break;

            default:
                break;
        }
    }

    const ResetPass = async (e) => {
        e.preventDefault();
        e.target.classList.add("loadin");
        try {
            const resp = await axios.post(`${process.env.REACT_APP_API_URL}reset-password`, { ...data });
            if (resp.data.code === 200) {
                setMessage("Password Changed Successfully");
                setMessageType('success');
                setData({ id: data.id, old_password: '', password: '', confirm_password: '' });
            } else {
                setMessage(resp.data.data);
                setMessageType('error');
            }
        } catch (error) {
            setMessage(error.response?.data?.message || "Server error. Please try again.");
            setMessageType("error");
        } finally {
            e.target.classList.remove("loadin");
        }
    };

    return (
        <section className='profile_sec'>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-4 col-md-4'>
                        <Side_bar />
                    </div>
                    <div className='col-lg-8 col-md-8'>
                        <div className='profile_wrpr'>
                            <h2>Reset Password</h2>
                            <form>
                                <div className='form-grp'>
                                    <div>
                                        <label>Enter Old Password</label>
                                        <div className='password-field'>
                                            <input type={visibility.old_password ? 'text' : 'password'} name='old_password' value={data.old_password} onChange={setVal} required />
                                            <span onClick={() => toggleVisibility('old_password')}>
                                                {visibility.old_password ? <FaEyeSlash /> : <FaEye />}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <label>Enter New Password</label>
                                        <div className='password-field'>
                                            <input type={visibility.password ? 'text' : 'password'} name='password' value={data.password} onChange={setVal} required />
                                            <span onClick={() => toggleVisibility('password')}>
                                                {visibility.password ? <FaEyeSlash /> : <FaEye />}
                                            </span>
                                            {errors.password ? <div className='errorr'>{errors.password}</div> : false}
                                        </div>
                                    </div>
                                </div>
                                <div className='form-grp'>
                                    <div className='w-100'>
                                        <label>Confirm Password</label>
                                        <div className='password-field'>
                                            <input type={visibility.confirm_password ? 'text' : 'password'} name='confirm_password' value={data.confirm_password} onChange={setVal} required />
                                            <span onClick={() => toggleVisibility('confirm_password')}>
                                                {visibility.confirm_password ? <FaEyeSlash /> : <FaEye />}
                                            </span>
                                            {errors.confirm_password ? <div className='errorr'>{errors.confirm_password}</div> : false}
                                        </div>
                                    </div>
                                </div>
                                <button type='submit' onClick={ResetPass}>Update Password</button>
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
    );
}

export default Reset_password;
