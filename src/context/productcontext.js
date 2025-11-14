import axios from "axios";
import React, { createContext, useContext, useEffect, useReducer, useState } from "react";
import ProductReducer from '../reducer/ProductsReducer';

const API = "https://immersive-gaming.demo-customproject.com/backend/api/get-all-products";
const AppContext = createContext();


const initailState = {
    isloading: false,
    isError: false,
    products: [],
    featured: [],
    newArrival: [],
}

const AppProvider = ({ children }) => {
    const renderHTML = (escapedHTML) => React.createElement("div", { dangerouslySetInnerHTML: { __html: escapedHTML } });
    const [state, dispatch] = useReducer(ProductReducer, initailState);
    const [infoFooter, setInfoFooter] = useState({});

    const getProducts = async (url) => {
        dispatch({ type: "IS_LOADING" })
        try {
            const res = await axios.get(url);
            const products = await res.data.data;
            dispatch({ type: "MY_PRODUCTS", payload: products });
        } catch (error) {
            dispatch({ type: "IS_ERROR" })
        }
    };
    const getDetail = async (url) => {
        dispatch({ type: "IS_LOADING_DETAIL" })
        try {
            const res = await axios.get(url);
            const productDetail = await res.data.data;
            dispatch({ type: "MY_PRODUCTS_DETAIL", payload: productDetail });
        } catch (error) {
            dispatch({ type: "IS_ERROR_DETAIL" })
        }
    }

    const footerInfo = async () => {
        try {
            await axios.get(`${process.env.REACT_APP_API_URL}get-settings`).then(function (res) {
                setInfoFooter(res.data.data);
            })
        } catch (error) {
            console.error("Error fetching footer info:", error.message);
        }
    }


    useEffect(() => {
        getProducts(API);
    }, [])

    return <AppContext.Provider value={{ ...state, renderHTML, getDetail, footerInfo, infoFooter }} > {children} </AppContext.Provider>
}

const useProductContext = () => {
    return useContext(AppContext);
}
export { AppProvider, AppContext, useProductContext };