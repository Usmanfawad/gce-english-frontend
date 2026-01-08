import { apiClient } from './client';
import type { GeneratePaperRequest, PaperGenerationResponse, IngestResponse } from '@/types';

export async function generatePaper(data: GeneratePaperRequest): Promise<PaperGenerationResponse> {
  return apiClient.post<PaperGenerationResponse>('/documents/generate', data);
}

export async function ingestDocument(file: File, language: string = 'eng'): Promise<IngestResponse> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('language', language);
  
  return apiClient.postFormData<IngestResponse>('/documents/ingest', formData);
}

