import axios from "axios";
const api = axios.create({
baseURL: "https://reqres.in/api", 
headers: {
    "Content-Type": "application/json",
    "x-api-key": "reqres_7b9000cf031241c2a284da55bca9819c",
},
});
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("authToken"); 
        if (token) {
            config.headers.Authorization =`Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
// ex: rediriger vers /login ou nettoyer le storage
// localStorage.removeItem("authToken");
        }
        return Promise.reject(error);
    }
);
export default api;