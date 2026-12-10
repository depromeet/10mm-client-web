9;
/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['page.tsx', 'page.ts', 'api.tsx', 'api.ts'],
  experimental: {
    appDir: false,
  },
  // 운영(VERCEL_ENV=production) 외 배포(dev, PR 미리보기, 로컬)는 검색 색인을 차단한다.
  // headers()는 빌드 시점에 평가되므로 Vercel 빌드 환경의 VERCEL_ENV를 기준으로 한다.
  async headers() {
    if (process.env.VERCEL_ENV === 'production') {
      return [];
    }
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'kr.object.ncloudstorage.com',
        port: '',
      },
      {
        protocol: 'https',
        hostname: 'image.10mm.today',
        port: '',
      },
      {
        protocol: 'https',
        hostname: 'image.tenmm.app',
        port: '',
      },
    ],
  },
};

module.exports = nextConfig;
