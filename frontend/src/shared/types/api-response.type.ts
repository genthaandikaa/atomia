export interface ApiSuccessResponse<T> {
  status: true;
  message: string;
  data: T;
}

export interface ApiPaginationMeta {
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
}

export interface ApiPaginatedResponse<T> {
  status: true;
  message: string;
  data: T[];
  pagination: ApiPaginationMeta;
}

export interface ApiErrorResponse {
  status: false;
  message: string;
  errors?: Record<string, string[]>;
}
