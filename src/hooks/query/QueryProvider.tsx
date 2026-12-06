import React, { type PropsWithChildren, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { isAxiosError } from 'axios';

const MAX_RETRY_COUNT = 1;

// 기본값(3회, 1s→2s→4s 백오프)이면 실패한 쿼리가 약 7초간 로딩 상태로 남는다.
// 4xx는 재시도해도 결과가 같으므로 바로 실패시키고, 그 외(네트워크·5xx)만 1회 재시도한다.
const shouldRetry = (failureCount: number, error: unknown) => {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  if (status && status >= 400 && status < 500) return false;
  return failureCount < MAX_RETRY_COUNT;
};

const QueryProvider = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { retry: shouldRetry },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      {children}
    </QueryClientProvider>
  );
};

export default QueryProvider;
