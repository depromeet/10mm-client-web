import { getSafeRedirectPath } from './getSafeRedirectPath';

describe('getSafeRedirectPath', () => {
  it.each([
    ['/', '/'],
    ['/feed', '/feed'],
    ['/mission/42/stopwatch', '/mission/42/stopwatch'],
    ['/result?tab=record#top', '/result?tab=record#top'],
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
    ['javascript 스킴', 'javascript:alert(1)'],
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
