import React, { useState } from 'react';
import { useProductContext } from '../context/productcontext';
import { FaSearch } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

function SearchBar() {
    const { products } = useProductContext();
    const [searchKey, setSearchKey] = useState('');
    // const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        // if (searchKey.trim() !== '') {
        //     navigate(`/accessories?query=${searchKey.trim()}`);
        //     setSearchKey('');
        // }
    };

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(searchKey.toLowerCase())
    );

    return (
        <div className="sear_box_wpr">
            <form onSubmit={handleSearchSubmit}>
                <input type="search" placeholder="Search Anything..." value={searchKey} onChange={(e) => setSearchKey(e.target.value)} />
                <button type="submit"><FaSearch /></button>
            </form>
            {searchKey !== '' && products.length > 0 && (
                <div className="product-searched">
                    {filteredProducts.length > 0 ? (
                        filteredProducts.slice(0, 10).map((product) => (
                            <div className="product-verticle product-item-mew" key={product.id}>
                                <img src={`https://immersive-gaming.demo-customproject.com/backend/assets/images/${product.photo}`} alt={product.name} />
                                <div>
                                    <Link to={`/product-detail/${product.id}`} onClick={() => setSearchKey('')}>
                                        <h5>{product.name}</h5>
                                    </Link>
                                    <div>
                                        <strike>${product.previous_price}</strike>
                                        <span className="dis-price">${product.discount_price}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="notfound">No Products Found</div>
                    )}
                </div>
            )}
        </div>
    );
}

export default SearchBar;
