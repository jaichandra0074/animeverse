import axios from "axios";

const api = axios.create({
  baseURL:
    "https://animeverse-backend-zf7c.onrender.com"
});

export default api;