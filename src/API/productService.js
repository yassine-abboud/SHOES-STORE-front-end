import api from './axiosConfig';

export const getAllProducts = () => {
    return api.get('/products'); 
    // هادا كايجيب كاع الصبابط لي فـ الداتابيز
};
export const getAllTopProducts = () => {
    return api.get('/top_products'); 
    
};
