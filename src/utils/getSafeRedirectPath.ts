import { ROUTER } from '@/constants/router';

// 실제로 요청을 보내지 않는 기준 출처. 입력이 이 출처 밖으로 나가는지만 판단한다.
const BASE_ORIGIN = 'https://redirect.invalid';

// 브라우저 URL 파서는 탭·개행을 지우고 `\`를 `/`로 읽는다. 이런 문자가 있으면 해석 결과를 믿지 않고 거부한다.
const UNSAFE_CHARACTERS = /[\u0000-\u001F\u007F\\]/;

/**
 * 로그인 후 이동할 경로를 같은 출처의 상대 경로로 제한한다.
 * `/`로 시작하지 않거나, 다른 출처로 해석되거나, 정규화 후 `//`로 시작하는 값은 fallback으로 바꾼다.
 */
export function getSafeRedirectPath(value: unknown, fallback: string = ROUTER.HOME): string {
  if (typeof value !== 'string' || !value.startsWith('/') || UNSAFE_CHARACTERS.test(value)) {
    return fallback;
  }

  let url: URL;
  try {
    url = new URL(value, BASE_ORIGIN);
  } catch {
    return fallback;
  }

  if (url.origin !== BASE_ORIGIN) {
    return fallback;
  }

  const path = `${url.pathname}${url.search}${url.hash}`;

  // `/.//host`처럼 점 세그먼트가 정리되면서 `//host`가 되는 경우를 막는다.
  if (path.startsWith('//')) {
    return fallback;
  }

  return path;
}
