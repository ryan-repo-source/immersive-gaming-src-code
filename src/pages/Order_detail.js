import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Side_bar from '../Components/Side_bar';
import Loader from '../Components/Loader';

function OrderDetail() {
    const [data, setData] = useState(null);
    const { id } = useParams();
    const getOrderDetail = async () => {
        try {
            const resp = await axios.get(`${process.env.REACT_APP_API_URL}view-order?order_id=${id}`);
            setData(resp.data.data.data);
        } catch (error) {
            console.error("Error fetching order:", error);
        }
    };

    useEffect(() => {
        getOrderDetail();
    }, [id]);

    if (data === null) {
        return <Loader />;
    }

    return (
        <>
            <section className='order_detail_secc'>
                <div className='container'>
                    <div className='row'>
                        <div className='col-lg-4 col-md-4'>
                            <Side_bar />
                        </div>
                        <div className='col-lg-8 col-md-8'>
                            <div className='order_detail_wrpr'>
                                <h3>Thanks for your Order, <span>{data.order.billing_first_name}</span></h3>
                                <ul>
                                    <li>ord{data.order.order_number}</li>
                                    <li>Status: <span>{data.order.order_status === "0" ? "Order Processing" : "Order Approved"}</span></li>
                                </ul>
                                <div className='custmer_details_wrp'>
                                    <div className='grp_box'>
                                        <div>
                                            <h4>Buyer Name:</h4>
                                            <span>{`${data.order.billing_first_name} ${data.order.billing_last_name}`.trim()}</span>
                                        </div>
                                        <div>
                                            <h4>contact:</h4>
                                            <span>{data.order.billing_contact}</span>
                                        </div>
                                        <div>
                                            <h4>email:</h4>
                                            <span>{data.order.billing_email}</span>
                                        </div>
                                    </div>
                                    <div className='grp_box'>
                                        <div>
                                            <h4>country:</h4>
                                            <span>{data.order.billing_country}</span>
                                        </div>
                                        <div>
                                            <h4>state:</h4>
                                            <span>{data.order.billing_state}</span>
                                        </div>
                                        <div>
                                            <h4>city:</h4>
                                            <span>{data.order.billing_city}</span>
                                        </div>
                                    </div>
                                    <div className='grp_box'>
                                        <div>
                                            <h4>address:</h4>
                                            <span>{`${data.order.billing_address1} ${data.order.billing_address2}`.trim()}</span>
                                        </div>

                                        <div>
                                            <h4>Zip:</h4>
                                            <span>{data.order.billing_zipcode}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='ordtop_wrp'>
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Product Image</th>
                                                <th>Product Name</th>
                                                <th>quantity</th>
                                                <th>Stock Code</th>
                                                <th>price</th>
                                            </tr>
                                        </thead>
                                        {data.product.map((itm, index) => {
                                            return <tbody>
                                                <tr key={index}>
                                                    <td><img src={`https://immersive-gaming.demo-customproject.com/backend/assets/images/${itm.data.image}`} /></td>
                                                    <td>{itm.data.name}</td>
                                                    <td style={{ position: 'relative', width: 'fit-content', display: 'block', paddingTop: '40px', left: '30px' }}>{itm.data.quantity}</td>
                                                    <td>{itm.data.sku}</td>
                                                    <td>${itm.data.price}</td>
                                                </tr>
                                            </tbody>
                                        })}
                                    </table>
                                </div>
                                <div className='ordbtm_wpr'>
                                    <h5>shipping fee: <span>${data.order.shipping}</span></h5>
                                    <h5>subtotal: <span>${data.order.subtotal}</span></h5>
                                    <h5>total Paid: <span>${data.order.total}</span></h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section >
        </>
    );
}

export default OrderDetail;
