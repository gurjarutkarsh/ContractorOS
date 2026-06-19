import client from './client'
import { ContractorProfileRequest, ContractorProfileResponse } from '../types'

export const getMyProfile = async (): Promise<ContractorProfileResponse> => {
  const { data } = await client.get<ContractorProfileResponse>('/profile')
  return data
}

export const createProfile = async (
  request: ContractorProfileRequest
): Promise<ContractorProfileResponse> => {
  const { data } = await client.post<ContractorProfileResponse>('/profile', request)
  return data
}

export const updateProfile = async (
  request: ContractorProfileRequest
): Promise<ContractorProfileResponse> => {
  const { data } = await client.put<ContractorProfileResponse>('/profile', request)
  return data
}
