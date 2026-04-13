"use client"
import axiosInstance from "@/axios/global";


export const getLaunches = async () => {
  try {
    const {data} = await axiosInstance.get("/launches" );
    return data;
  } catch (error) {
    throw error;
  }
};


