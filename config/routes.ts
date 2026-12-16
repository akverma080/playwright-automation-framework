
export const API_ROUTES = {

    // USERS
    USERS: {
        GET_USERS: '/api/practice/users/',
        GET_USER: (id: number) => `/api/practice/users/${id}`,
        CREATE_USER: '/api/practice/users/',
        UPDATE_USER: (id: number) => `/api/practice/users/${id}`,
        DELETE_USER: (id: number) => `/api/practice/users/${id}`,
    },

    // PRODUCTS
    PRODUCTS: {
        GET_PRODUCTS: '/api/practice/products/',
        GET_PRODUCT: (id: number) => `/api/practice/products/${id}`,
        CREATE_PRODUCT: '/api/practice/products/',
        UPDATE_PRODUCT: (id: number) => `/api/practice/products/${id}`,
        DELETE_PRODUCT: (id: number) => `/api/practice/products/${id}`,
    },

    // AUTHENTICATION
    AUTH: {
        LOGIN: '/api/practice/perf/login',
        LOGOUT: '/api/practice/logout',
    },

};
