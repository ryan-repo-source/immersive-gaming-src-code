const ProductReducer = (state, action) => {
    switch (action.type) {
        case "IS_LOADING":
            return {
                ...state,
                isloading: true,
            };
        case "IS_ERROR":
            return {
                ...state,
                isloading: false,
                isError: true,
            };
        case "MY_PRODUCTS":
            const featuredPRD = action.payload;
            const PRD = action.payload;
            return {
                ...state,
                isloading: false,
                products: PRD,
                featured: featuredPRD,
            }
        case "IS_LOADING_DETAIL":
            return {
                ...state,
                isloadingDet: true,
            }
        case "MY_PRODUCTS_DETAIL":
            return {
                ...state,
                isloadingDet: false,
                productData: action.payload,
            }
        default:
            return state;
    }
}

export default ProductReducer;