import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from '../Components/Loader';
import Side_bar from '../Components/Side_bar';
import { FaEye } from 'react-icons/fa';

function Orders() {
    const [orderList, setOrderList] = useState(null);
    const getUsr = JSON.parse(localStorage.getItem('login_data'));

    const getOrder = async () => {
        try {
            const response = await axios.post(`${process.env.REACT_APP_API_URL}listing-order`, { user_id: getUsr.id });
            setOrderList(response.data.data.data.order);
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    };

    useEffect(() => {
        getOrder();
    }, []);

    if (orderList === null) {
        return <Loader />
    }

    console.log(orderList)

    return (
        <div>
            <section className='orders_area_secc'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-md-4 col-lg-4'>
                            <Side_bar />
                        </div>
                        <div className='col-md-8 col-lg-8'>
                            <h2>Orders</h2>
                            {orderList.length > 0 ? (
                                <table className='table-bordered'>
                                    <thead>
                                        <tr>
                                            <th>No#</th>
                                            <th>Order Number</th>
                                            <th>Buyer Name</th>
                                            <th>Total Price</th>
                                            <th>Order Status</th>
                                            <th>Date</th>
                                            <th>Order Detail</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orderList.map((ordr, index) => (
                                            <tr key={ordr.id}>
                                                <td>0{index + 1}</td>
                                                <td>ord{ordr.order_number}</td>
                                                <td>{ordr.billing_first_name}</td>
                                                <td>${ordr.total}</td>
                                                <td>{ordr.order_status === "0" ? "Order Processing" : "Order Approved"}</td>
                                                <td>{new Date(ordr.created_at).toLocaleDateString("en-GB")}</td>
                                                <td><a href={`/order-detail/${ordr.id}`}><FaEye /></a></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <div className="no_products_parent m-auto">
                                    <div className="notfound">No orders found.</div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Orders;
