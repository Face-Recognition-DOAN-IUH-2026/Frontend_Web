export interface ApiError {
  detail: string;
}

export interface ErrorPattern {
  pattern: RegExp;
  message: string | ((match: RegExpMatchArray) => string);
}

export interface ReportErrorParams {
  title: string;
  description?: string;
  priority?: 'Highest' | 'High' | 'Medium' | 'Low';
  labels?: string[];
  service?: string;
  endpoint?: string;
  method?: string;
  stacktrace?: string;
  requestBody?: string;
}
