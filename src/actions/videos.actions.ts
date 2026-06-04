
import type { Videos } from "../interfaces/videos";
import { apiClient } from "../lib/axios";
import { API_ENDPOINTS } from "../utils/api-endpoints";

export async function getVideos(): Promise<Videos | null> {
  const response = await apiClient.get(API_ENDPOINTS.video.getVideos);
  return response.data as Videos;
}


