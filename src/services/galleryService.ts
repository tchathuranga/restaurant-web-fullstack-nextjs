import { IGallery } from '@/types/gallery';
import { request } from '@/services/apiClient';

export const getAllGalleryItems = () => request<IGallery[]>('/api/gallery', 'Failed to fetch gallery items');
