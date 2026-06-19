import client from './client'

export interface WorkCategory {
  id: number
  name: string
}

export const getWorkCategories = async (): Promise<WorkCategory[]> => {
  const { data } = await client.get<WorkCategory[]>('/work-categories')
  return data
}
