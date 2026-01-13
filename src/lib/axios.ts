import axios, { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { toast } from 'sonner';

const API_URL = import.meta.env.VITE_API_URL || '/mmmWeb/app';

/**
 * Custom Axios instance for API calls
 * Features:
 * - Cookie based session support (withCredentials: true)
 * - Base URL from environment variables
 * - Automated error handling via interceptors
 * - Success response data extraction
 */
const axiosInstance: AxiosInstance = axios.create({
    baseURL: API_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Request Interceptor: Add headers or handle logic before request is sent
axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // Headers like Origin and Referer are set by the browser and cannot be manually overridden.

        // Ensure manual cookie is included if specified (though browser withCredentials usually handles this)
        // config.headers.Cookie = 'JSESSIONID=oihY-ziQ1aFKIpsmjqpLQf58_h1STn6nHLeXYUQrthmybEI_NIke!266825100; _WL_AUTHCOOKIE_JSESSIONID=TTd6zCDb3cXG9P-wrydS';

        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(error);
    }
);

// Response Interceptor: Handle data and errors globally
axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => {
        // Return only the data from the response
        return response.data;
    },
    (error: AxiosError) => {
        const status = error.response?.status;
        const data = error.response?.data as { message?: string; error?: string } | undefined;
        const errorMessage = data?.message || data?.error || error.message || 'Something went wrong';

        switch (status) {
            case 401:
                // Unauthorized: Handle session expiration
                toast.error('Session expired. Please login again.');
                // Optional: clear auth state and redirect to login
                // window.location.href = '/login';
                break;

            case 403:
                // Forbidden: User doesn't have permission
                toast.error('Access denied. You do not have permission for this.');
                break;

            case 404:
                // Not Found
                toast.error('The requested resource was not found.');
                break;

            case 422:
                // Validation Errors (common in some APIs)
                toast.error(errorMessage || 'Validation failed. Please check your input.');
                break;

            case 500:
                // Internal Server Error
                toast.error('Server error. Please try again later.');
                break;

            case 502:
            case 503:
            case 504:
                // Gateway/Service issues
                toast.error('Service is currently unavailable. Please try again in a moment.');
                break;

            default:
                // Handle other errors
                if (!error.response) {
                    // Network errors (e.g., CORS, DNS, No connection)
                    toast.error('Network error. Please check your internet connection.');
                } else {
                    toast.error(errorMessage);
                }
        }

        // You can add more error cases here as needed

        return Promise.reject(error);
    }
);

export default axiosInstance;
