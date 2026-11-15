import { ItemProps } from '@/types/item';
import { request } from '@/services/apiClient';

export const fetchAllItems = () => request<ItemProps[]>('/api/items', 'Failed to fetch items');
