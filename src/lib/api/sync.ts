import { apiClient } from './client';
import type { SyncRequest, SyncResponse, SyncStatus } from '@/types';

export async function startSync(data: SyncRequest = {}): Promise<SyncResponse> {
  return apiClient.post<SyncResponse>('/sync', data);
}

export async function getSyncStatus(): Promise<SyncStatus> {
  return apiClient.get<SyncStatus>('/sync/status');
}

