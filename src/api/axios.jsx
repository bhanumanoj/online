import axios from "axios";

const api=axios.create({
    baseURL: 'http://localhost:8080',
});

//Attach a token if present
api.interceptors.request.use((config)=>{
    const token=localStorage.getItem('accessToken'); //or keep in memory for better security
    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

//Optional: handle 401 and redirect to login
api.interceptors.response.use(
    (res)=>res,
    (err)=>{
        if(err.response && err.response.status===401) {
            //logout or refresh flow
            localStorage.removeItem('accessToken');
            window.location.href='/login';
        }
        return Promise.reject(err);
    }
)

export default api;