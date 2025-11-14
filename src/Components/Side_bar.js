import React, { useEffect } from 'react'
import { FaKey, FaShoppingBag, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

function Side_bar() {

    const Logout = (e) => {
        e.preventDefault();
        localStorage.removeItem('login_data');
        window.location.replace('/');
    };

    const location = useLocation();
    useEffect(() => {
        const currentUrl = window.location.href;
        const sidebarItems = document.querySelectorAll(".profile_side_bar ul > li");

        sidebarItems.forEach((item) => {
            if (item.querySelector("a")?.href === currentUrl) {
                sidebarItems.forEach((li) => li.classList.remove("active"));
                item.classList.add("active");
            }
        });
    }, [location.pathname]);

    return (
        <>
            <div className='profile_side_bar'>
                <ul>
                    <li>
                        <Link to="/profile"><FaUserCircle /> Profile</Link>
                    </li>
                    <li>
                        <Link to="/orders"><FaShoppingBag />  Orders</Link>
                    </li>
                    <li>
                        <Link to="/reset-password"><FaKey /> Reset Password</Link>
                    </li>
                    <li>
                        <Link to="javacript:void(0);" onClick={Logout}><FaSignOutAlt /> Logout</Link>
                    </li>
                </ul>
            </div>
        </>
    )
}

export default Side_bar
