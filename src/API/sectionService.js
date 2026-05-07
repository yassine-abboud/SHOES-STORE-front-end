import api from './axiosConfig';

// 1. جيب كاع الـ Sections (MEN, WOMEN, KIDS) معاهم ولادهم دقة وحدة
// هادي هي اللي غاتخدم بها فـ الـ Mega Menu باش يجي الـ Hover سريع
export const getAllSectionsWithCategories = () => {
    return api.get('/sections'); 
};

// 2. جيب الكاتيكوريات ديال سيكشن محددة (إلا حتاجيتيها فـ شي Page أخرى)
export const getCategoriesBySection = (sectionId) => {
    return api.get(`/categories/section/${sectionId}`);
};

// 3. جيب كاتيكوري وحدة بالـ ID ديالها
export const getCategoryById = (id) => {
    return api.get(`/categories/${id}`);
};