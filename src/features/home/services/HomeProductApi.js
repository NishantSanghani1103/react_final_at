import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_HOME_API
})

export const getHomeProduct = () => {
    return api.get("/products")
}