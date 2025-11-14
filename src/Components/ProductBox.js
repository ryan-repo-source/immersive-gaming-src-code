import React, { useEffect, useState } from 'react'
import { useProductContext } from '../context/productcontext'
import { Link } from 'react-router-dom';
import Skeleton from './Skeleton';

const ProductBox = ({ id, details, name, photo }) => {

    const [isLoading, setIsLoading] = useState(true);
    const { products, renderHTML } = useProductContext();

    useEffect(() => {
        setTimeout(() => {
            setIsLoading(false);
        }, 500);
    }, []);

    if (isLoading) {
        return <Skeleton />
    }

    return (
        <>
            <div className="col-lg-4 col-md-4">
                <div className="shop-item">
                    <div className="item-img">
                        <img src={`https://immersive-gaming.demo-customproject.com/backend/assets/images/${photo}`} alt="Img" className="img-fluid" />
                    </div>
                    <div className="item-txt">
                        <h5>{name}</h5>
                        {renderHTML(details)}
                        <div className="btnsg">
                            <Link to={`/product-detail/${id}`} className="oreder"> View Detail </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ProductBox
