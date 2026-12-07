import { getSafeRedirectPath } from './getSafeRedirectPath';

describe('getSafeRedirectPath', () => {
  it.each([
    ['/', '/'],
    ['/feed', '/feed'],
    ['/mission/42/stopwatch', '/mission/42/stopwatch'],
    ['/result?tab=record#top', '/result?tab=record#top'],
    ['/%2F%2Fevil.example', '/%2F%2Fevil.example'],
    ['/가', '/%EA%B0%80'],
  ])('같은 출처의 상대 경로 %s는 그대로 허용한다', (input, expected) => {
    expect(getSafeRedirectPath(input)).toBe(expected);
  });

  it.each([
    ['절대 URL', 'https://evil.example'],
    ['프로토콜 상대 URL', '//evil.example'],
    ['역슬래시 우회', '/\\evil.example'],
    ['역슬래시만 사용', '\\\\evil.example'],
    ['탭 문자 우회', '/\t/evil.example'],
    ['개행 문자 우회', '/\n/evil.example'],
    ['스킴만 있는 URL', 'http:evil.example'],
    ['userinfo 포함 URL', '//evil.example@tenmm.app'],
    ['디코딩된 슬래시 세 개', '///evil.example'],
    ['점 세그먼트 우회', '/.//evil.example'],
    ['상위 경로 세그먼트 우회', '/..//evil.example'],
    ['인코딩된 점 세그먼트 우회', '/%2e%2e//evil.example'],
    ['점 세그먼트와 역슬래시', '/.\\/evil.example'],
    ['점 세그먼트와 탭', '/.\t//evil.example'],
    ['캐리지 리턴 우회', '/\r/evil.example'],
    ['NUL 문자 포함', '/feed\u0000'],
    ['javascript 스킴', 'javascript:alert(1)'],
    ['대소문자 섞은 javascript 스킴', 'JaVaScRiPt:alert(1)'],
    ['탭을 앞에 붙인 javascript 스킴', '\tjavascript:alert(1)'],
    ['경로 뒤 javascript 스킴', '/\t/javascript:alert(1)'],
    ['전각 슬래시', '／／evil.example'],
    ['상대 경로가 아닌 문자열', 'feed'],
    ['문자열 undefined', 'undefined'],
    ['빈 문자열', ''],
  ])('%s(%s)는 홈으로 보낸다', (_, input) => {
    expect(getSafeRedirectPath(input)).toBe('/');
  });

  it.each([
    ['undefined', undefined],
    ['null', null],
    ['배열 쿼리', ['/feed', '/result']],
  ])('문자열이 아닌 값(%s)은 홈으로 보낸다', (_, input) => {
    expect(getSafeRedirectPath(input)).toBe('/');
  });

  it('fallback을 지정하면 그 경로로 보낸다', () => {
    expect(getSafeRedirectPath('https://evil.example', '/feed')).toBe('/feed');
  });
});
