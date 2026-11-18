import { NewsProps } from '@/types/news';
import { request } from '@/services/apiClient';

export const getAllNews = () => request<NewsProps[]>('/api/news', 'Failed to fetch news');
