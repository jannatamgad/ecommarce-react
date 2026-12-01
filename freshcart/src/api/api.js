import axios from "axios";

export const BASE_URL = "https://ecommerce.routemisr.com/api/v1";

const http = axios.create({ baseURL: BASE_URL });

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.token = token;
  return config;
});

const data = (promise) => promise.then((res) => res.data);


export const signup = (body) => data(http.post("/auth/signup", body));
export const signin = (body) => data(http.post("/auth/signin", body));
export const forgotPassword = (email) =>
  data(http.post("/auth/forgotPasswords", { email }));
export const verifyResetCode = (resetCode) =>
  data(http.post("/auth/verifyResetCode", { resetCode }));
export const resetPassword = (body) =>
  data(http.put("/auth/resetPassword", body));
export const changePassword = (body) =>
  data(http.put("/users/changeMyPassword", body));


export const getProducts = (params = {}) =>
  data(http.get("/products", { params }));
export const getProduct = (id) => data(http.get(`/products/${id}`));
export const getBrands = (params = {}) => data(http.get("/brands", { params }));
export const getBrand = (id) => data(http.get(`/brands/${id}`));
export const getCategories = () => data(http.get("/categories"));
export const getCategory = (id) => data(http.get(`/categories/${id}`));
export const getSubCategories = (categoryId) =>
  data(http.get(`/categories/${categoryId}/subcategories`));


export const getCart = () => data(http.get("/cart"));
export const addToCart = (productId) =>
  data(http.post("/cart", { productId }));
export const updateCartItem = ({ productId, count }) =>
  data(http.put(`/cart/${productId}`, { count }));
export const removeCartItem = (productId) =>
  data(http.delete(`/cart/${productId}`));
export const clearCart = () => data(http.delete("/cart"));


export const getWishlist = () => data(http.get("/wishlist"));
export const addToWishlist = (productId) =>
  data(http.post("/wishlist", { productId }));
export const removeFromWishlist = (productId) =>
  data(http.delete(`/wishlist/${productId}`));


export const createCashOrder = ({ cartId, shippingAddress }) =>
  data(http.post(`/orders/${cartId}`, { shippingAddress }));
export const createCheckoutSession = ({ cartId, shippingAddress }) =>
  data(
    http.post(
      `/orders/checkout-session/${cartId}`,
      { shippingAddress },
      { params: { url: window.location.origin } },
    ),
  );
export const getUserOrders = (userId) =>
  data(http.get(`/orders/user/${userId}`));

export const errorMessage = (err) =>
  err?.response?.data?.message ||
  err?.response?.data?.errors?.msg ||
  err?.message ||
  "Something went wrong";
