import { BranchProps } from '@/types/branch';
import { FRESH, request } from '@/services/apiClient';

// Banner images keyed by page
export const getBanners = () =>
  request<Record<string, string[]>>('/api/banners', 'Failed to fetch banners', FRESH);

export const getBranches = () => request<BranchProps[]>('/api/branches', 'Failed to fetch branches', FRESH);
