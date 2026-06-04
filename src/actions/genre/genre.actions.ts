import { apiClient } from "../../lib/axios";
import { API_ENDPOINTS } from "../../utils/api-endpoints";

export async function getGenre(): Promise<string[] | null> {
  const response = await apiClient.get(API_ENDPOINTS.general.genres);

  return response.data as string[];
}
