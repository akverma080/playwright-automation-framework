
export const API_ROUTES = {

    BASE_URL: 'https://targetqa.com/api/practice',
    USERS: {
        
        GET_USERS: '/api/practice/users',
        GET_USER_BY_ID: (id: number) => `${API_ROUTES.BASE_URL}/api/practice/users/${id}`,
        CREATE_USER: '/api/practice/users',
        UPDATE_USER: (id: number) => `${API_ROUTES.BASE_URL}/api/practice/users/${id}`,
        DELETE_USER: (id: number) => `${API_ROUTES.BASE_URL}/api/practice/users/${id}`
    },

    PRODUCTS: {
        GET_PRODUCTS: '/api/practice/products',
        GET_PRODUCT_BY_ID: (id: number) => `/api/practice/products/${id}`
    },

    AUTH: {
        LOGIN: '/api/practice/auth/login',
        LOGOUT: '/api/practice/auth/logout'
    }

};
