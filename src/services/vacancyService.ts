import { VacancyProps } from '@/types/vacancy';
import { request } from '@/services/apiClient';

const BASE_URL = '/api/vacancy';

export const getAllVacancies = () => request<VacancyProps[]>(BASE_URL, 'Failed to fetch vacancies');

export const getVacancyById = (id: string) => request<VacancyProps>(`${BASE_URL}/${id}`, 'Failed to fetch vacancy');
