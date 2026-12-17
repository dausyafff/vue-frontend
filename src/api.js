import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api", // Replace with your API base URL
  headers: {
    "Accept": "application/json",
  },
});

// sebelum terjadi request, tempelkan token kalau ada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    const isLoginRequest = error.config?.url === "/login"

    if (status === 401 && !isLoginRequest){
      localStorage.removeItem("item")
      localStorage.remoteItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  }
)


export default api;