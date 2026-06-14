import { api } from "@/lib/axios"
export const getCaterers = async () => {
  const response = await api.get("/caterers")
  return response.data;
}