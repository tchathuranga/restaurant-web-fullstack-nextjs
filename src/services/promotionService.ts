import { PromotionProps } from '@/types/promotion';
import { request } from '@/services/apiClient';

export const getAllPromotions = () => request<PromotionProps[]>('/api/promotions', 'Failed to fetch promotions');
