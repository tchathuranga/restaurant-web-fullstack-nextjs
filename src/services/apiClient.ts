import { ApiResponse } from '@/types/api';

// Reads an /api route and returns its envelope. Network failures become a failed envelope instead of throwing.
export async function request<T>(url: string, fallbackError: string, init?: RequestInit): Promise<ApiResponse<T>> {
  try {
    const response = await fetch(url, init);
    const result: ApiResponse<T> = await response.json();
    if (!result.success && !result.error) {
      return { ...result, error: result.message || fallbackError };
    }
    return result;
  } catch (error) {
    return { success: false, error: error instanceof Error && error.message ? error.message : fallbackError };
  }
}

// Content edited in the dashboard should show up on the next visit, not after a cache expires
export const FRESH: RequestInit = { cache: 'no-store' };
