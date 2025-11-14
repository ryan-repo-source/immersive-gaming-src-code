import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Thankyou() {
    const navigate = useNavigate();

    useEffect(() => {
        const loginData = localStorage.getItem('login_data');
        if (!loginData) {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div>
            <section className='thankyou_secc'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-12'>
                            <h1>Thank You!</h1>
                            <p>Thank you for your purchase! Your order has been successfully placed.</p>
                            <div className="siteBtn">
                                <Link to="/" className="p-btn">
                                    <span>Back To Home</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Thankyou;
