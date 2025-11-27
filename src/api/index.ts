import type { IRawDocumentItem } from '@/types/document.types';
import request from './instance';

export const searchDocument = async (params: { search: string }) => request<IRawDocumentItem[]>({
  url: `user/docs`,
  method: 'GET',
  params
});