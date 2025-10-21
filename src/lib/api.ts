import axios from "axios";


export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "https://mock-api.local",
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchData = async <T>(url: string): Promise<T> => {
  const { data } = await apiClient.get<T>(url);
  return data;
};

