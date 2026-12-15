import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    timeout: 30000
});

api.interceptors.response.use(
    response => response,

    error => {
        const status = error.response?.status;
        const url = error.config?.url;

        const excludedEndpoints = [
            "/auth/login",
            "/auth/signup",
            "/auth/me",
            "/auth/forgot-password",
            "/auth/reset-password"
        ];

        if (
            status === 401 &&
            !excludedEndpoints.includes(url)
        ) {
            window.dispatchEvent(
                new Event("auth:unauthorized")
            );
        }

        return Promise.reject(error);
    }
);

export default api;