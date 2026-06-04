"use server";

import { apiClient } from "../../lib/axios";
import { API_ENDPOINTS } from "../../utils/api-endpoints";

export async function getTypes(): Promise<unknown | null> {
  const response = await apiClient.get(API_ENDPOINTS.general.types);
  return response.data;
}
