import React, { useEffect, useState } from "react";
import ProductBox from "../Components/ProductBox";
import { useProductContext } from "../context/productcontext";
import Loader from "../Components/Loader";
import axios from "axios";
import { Link, useLocation } from "react-router-dom";

function Accessories() {
  const { products } = useProductContext();
  const [dropdown, setDropdown] = useState("");
  const [categories, setCategories] = useState(null);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("");
  const [showCount, setShowCount] = useState(6);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const categoryId = queryParams.get("category");
  const subcategoryId = queryParams.get("subcategory");

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}get-categories`);
      setCategories(response.data.data);
    } catch (error) {
      console.error("Error fetching categories:", error.message);
    }
  };

  const filterProducts = () => {
    let filtered = products;
    if (categoryId || subcategoryId) {
      filtered = products.filter((product) => {
        if (subcategoryId) {
          return (
            product.category_id === parseInt(categoryId) &&
            product.subcategory_id === parseInt(subcategoryId)
          );
        }
        return product.category_id === parseInt(categoryId);
      });
    }
    if (sortBy === "AtoZ") {
      filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "ZtoA") {
      filtered = [...filtered].sort((a, b) => b.name.localeCompare(a.name));
    }

    setFilteredProducts(filtered);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [categoryId, subcategoryId, products, sortBy]);

  const dropdownHandler = (menu) => {
    setDropdown((prev) => (prev === menu ? "" : menu));
  };

  if (!categories || products.length === 0) {
    return <Loader />;
  }

  return (
    <>
      <section className="shop headerAndSection" id="header">
        <div className="container-fluid">
          <div className="row topRow">
            <div className="col-lg-3 col-md-3 col-12 sideLeft">
              <div className="tilt-cate">
                <h4>Shop by Category</h4>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-12 sideCenter">
              <div className="shop-menu-list">
                <ul>
                  <li>
                    <p className="m-0">{filteredProducts.length} Products found</p>
                  </li>
                  <li>
                    <span className="sort">Sort by:</span>
                    <select name="sort" id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                      <option value="">Default</option>
                      <option value="AtoZ">A to Z</option>
                      <option value="ZtoA">Z to A</option>
                    </select>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-12 sideRight">
              <ul>
                <li>
                  <Link to="#" onClick={(e) => e.preventDefault()}> Show:{" "}
                    <select name="show" className="sortedbyy" onChange={(e) => setShowCount(parseInt(e.target.value))} defaultValue={6}>
                      <option value={6}>6</option>
                      <option value={12}>12</option>
                      <option value={24}>24</option>
                    </select>
                  </Link>
                </li>
                <li>
                  <div className="tootip">
                    <Link to="#" onClick={(e) => e.preventDefault()}>
                      <span onClick={() => setViewMode("grid")}>Grid</span> |{" "}
                      <span onClick={() => setViewMode("list")}>List</span>
                    </Link>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="row bottom">
            <div className="col-lg-3 col-md-3 col-12 sideLeft">
              <div className="categoryList">
                <ul>
                  <li className="all-categories">
                    <Link
                      to="/accessories" onClick={(e) => { e.preventDefault(); setFilteredProducts(products); }}>
                      <span className="dropdown-title all-dp">All</span>
                    </Link>
                  </li>
                  {categories.map((category, index) => (
                    <li key={category.id}>
                      <span className="dropdown-title" onClick={() => dropdownHandler(index)} style={{ cursor: "pointer" }} >
                        {category.name}
                      </span>
                      {dropdown === index && (
                        <ul className="dropdown">
                          {category.subcategory.map((sub) => (
                            <li key={sub.id}>
                              <Link to={`/accessories?category=${category.id}&subcategory=${sub.id}`}>
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                          {!category.subcategory.length && (
                            <li>
                              <Link to={`/accessories?category=${category.id}`}>
                                View All {category.name} Products
                              </Link>
                            </li>
                          )}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-lg-9 col-md-9 col-12 sideRight">
              <div className="produts">
                <div className={viewMode === "grid" ? "row grid-view" : "list-view"}>
                  {filteredProducts.slice(0, showCount).length > 0 ? (
                    filteredProducts
                      .slice(0, showCount)
                      .map((product) => <ProductBox key={product.id} {...product} />)
                  ) : (
                    <div className="no_products_parent">
                      <div className="notfound">No products found</div>
                    </div>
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

export default Accessories;
