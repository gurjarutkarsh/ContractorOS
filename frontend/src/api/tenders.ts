import client from './client';
import { TenderResponse, TenderMatchResponse } from '../types';

export const getAllTenders = async (params?: {
  district?: string;
  workCategoryId?: number;
  contractorClass?: string;
  maxCost?: number;
}): Promise<TenderResponse[]> => {
  const { data } = await client.get<TenderResponse[]>('/tenders', { params });
  return data;
};

export const getExpiringSoon = async (days = 7): Promise<TenderResponse[]> => {
  const { data } = await client.get<TenderResponse[]>('/tenders/expiring-soon', {
    params: { days },
  });
  return data;
};

export const getMatchedTenders = async (): Promise<TenderMatchResponse[]> => {
  const { data } = await client.get<TenderMatchResponse[]>('/match/all');
  return data;
};

export const getRecommendedTenders = async (): Promise<TenderMatchResponse[]> => {
  const { data } = await client.get<TenderMatchResponse[]>('/match/recommended');
  return data;
};

export const saveTender = async (tenderId: number): Promise<TenderResponse> => {
  const { data } = await client.post<TenderResponse>(`/saved-tenders/${tenderId}`);
  return data;
};

export const getSavedTenders = async (): Promise<TenderResponse[]> => {
  const { data } = await client.get<TenderResponse[]>('/saved-tenders');
  return data;
};

export const unsaveTender = async (tenderId: number): Promise<void> => {
  await client.delete(`/saved-tenders/${tenderId}`);
};

export const createTender = async (request: any): Promise<TenderResponse> => {
  const { data } = await client.post<TenderResponse>('/tenders', request)
  return data
}

export const updateTender = async (id: number, request: any): Promise<TenderResponse> => {
  const { data } = await client.put<TenderResponse>(`/tenders/${id}`, request)
  return data
}

export const deleteTender = async (id: number): Promise<void> => {
  await client.delete(`/tenders/${id}`)
}
