import { ROUTER } from '@/constants/router';

// 실제로 요청을 보내지 않는 기준 출처. 입력이 이 출처 밖으로 나가는지만 판단한다.
const BASE_ORIGIN = 'https://redirect.invalid';

/**
 * 로그인 후 이동할 경로를 같은 출처의 상대 경로로 제한한다.
 * `/`로 시작하지 않거나, `//`·`/\`처럼 다른 호스트로 해석되는 값은 fallback으로 바꾼다.
 */
export function getSafeRedirectPath(value: unknown, fallback: string = ROUTER.HOME): string {
  if (typeof value !== 'string' || !value.startsWith('/')) {
    return fallback;
  }

  let url: URL;
  try {
    url = new URL(value, BASE_ORIGIN);
  } catch {
    return fallback;
  }

  // URL 파서는 `\`를 `/`로 보고 탭·개행을 지운다. 브라우저가 실제로 이동할 출처를 기준으로 판단한다.
  if (url.origin !== BASE_ORIGIN) {
    return fallback;
  }

  return `${url.pathname}${url.search}${url.hash}`;
}
