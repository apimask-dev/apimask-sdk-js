/** Standard response envelope returned by every ApiMask endpoint. */
export interface Envelope<T> {
  success: boolean;
  data: T | null;
  error: ApiError | null;
  meta: Record<string, unknown>;
}

export interface ApiError {
  code: string;
  message: string;
  retry_after?: number;
}
