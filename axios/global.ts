"use client"
import axios from "axios";


axios.defaults.baseURL=  "https://api.spacexdata.com/v4"

axios.defaults.headers.common["Content-Type"] = "application/json";

const axiosInstance = axios.create({
  baseURL: "https://api.spacexdata.com/v4",
  headers: {
    "Content-Type": "application/json",
  },
}); 
export default axiosInstance;
