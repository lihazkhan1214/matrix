/** Shared API response shapes for future real implementations */
export type ApiSuccess<T> = {
  ok: true;
  data: T;
  message?: string;
};

export type ApiError = {
  ok: false;
  error: string;
  code?: string;
};

export type ApiResult<T> = ApiSuccess<T> | ApiError;
