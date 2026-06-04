import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import { API_BASE_URL, X_RAPID_API_HOST, X_RAPID_API_KEY } from "../config/env";
import axios from "axios";

class ApiClient {
  private axiosInstance: AxiosInstance;

  constructor(baseURL = API_BASE_URL) {
    this.axiosInstance = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
        "x-rapidapi-key": X_RAPID_API_KEY,
        "x-rapidapi-host": X_RAPID_API_HOST,
      },
    });
  }

  public async get<T>(
    url: string,
    config?: AxiosRequestConfig<unknown> | undefined,
  ): Promise<AxiosResponse<T, unknown>> {
    return await this.axiosInstance.get<T>(url, config);
  }

  public async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig<unknown> | undefined,
  ): Promise<AxiosResponse<T, unknown>> {
    return await this.axiosInstance.post<T>(url, data, config);
  }

  public async patch<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig<unknown> | undefined,
  ): Promise<AxiosResponse<T, unknown>> {
    return await this.axiosInstance.patch<T>(url, data, config);
  }

  public async delete<T>(
    url: string,
    config?: AxiosRequestConfig<unknown> | undefined,
  ): Promise<AxiosResponse<T, unknown>> {
    return await this.axiosInstance.delete<T>(url, config);
  }
}

export const apiClient = new ApiClient();
