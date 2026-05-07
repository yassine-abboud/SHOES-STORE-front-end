import api from './axiosConfig';

export const getAllCategories = () => {
    return api.get('/category'); 
   
};