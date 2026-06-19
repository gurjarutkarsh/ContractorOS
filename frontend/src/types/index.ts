export interface AuthResponse {
  token: string;
  email: string;
  role: 'ADMIN' | 'CONTRACTOR';
}

export interface ContractorProfileRequest {
  companyName: string;
  district: string;
  contractorClass: string;
  maxTenderValue: number;
}

export interface ContractorProfileResponse {
  id: number;
  email: string;
  companyName: string;
  district: string;
  contractorClass: string;
  maxTenderValue: number;
  createdAt: string;
  updatedAt: string;
}

export interface TenderResponse {
  id: number;
  tenderRefId: string;
  title: string;
  department: string;
  district: string;
  workCategoryId: number;
  workCategoryName: string;
  estimatedCost: number;
  emd: number;
  startDate: string;
  submissionDeadline: string;
  contractorClassRequired: string;
  sourceUrl: string | null;
  documentUrl: string | null;
  createdAt: string;
}

export interface TenderMatchResponse {
  tender: TenderResponse;
  matchScore: number;
  matchSummary: string;
}
