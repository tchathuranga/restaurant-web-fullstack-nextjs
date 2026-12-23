import { BranchProps } from '@/types/branch';
import { BannerSettings } from '@/types/siteBanner';
import { FRESH, request } from '@/services/apiClient';

// Banner images and subtitle links, each keyed by page
export const getBanners = () =>
  request<BannerSettings>('/api/banners', 'Failed to fetch banners', FRESH);

export const getBranches = () => request<BranchProps[]>('/api/branches', 'Failed to fetch branches', FRESH);
