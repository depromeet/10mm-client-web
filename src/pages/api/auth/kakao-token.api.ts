import type { NextApiRequest, NextApiResponse } from 'next';

const KAKAO_TOKEN_URL = 'https://kauth.kakao.com/oauth/token';

// 카카오 인가 코드를 서버에서 id_token으로 교환한다. client secret이 브라우저 번들에 노출되지 않도록 서버 환경변수로만 읽는다.
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }

  const code = req.body?.code;
  if (typeof code !== 'string' || !code) {
    return res.status(400).json({ message: 'code is required' });
  }

  const clientId = process.env.KAKAO_REST_API_KEY;
  const clientSecret = process.env.KAKAO_CLIENT_SECRET;
  const redirectUri = process.env.NEXT_PUBLIC_KAKAO_LOGIN_REDIRECT_URI;
  if (!clientId || !clientSecret || !redirectUri) {
    return res.status(500).json({ message: 'Kakao login is not configured' });
  }

  const kakaoResponse = await fetch(KAKAO_TOKEN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: redirectUri,
      code,
    }),
  });
  const data = await kakaoResponse.json();

  if (!kakaoResponse.ok || typeof data.id_token !== 'string') {
    return res.status(502).json({ message: 'Kakao token exchange failed' });
  }

  // 클라이언트에는 로그인에 필요한 id_token만 넘긴다.
  return res.status(200).json({ idToken: data.id_token });
}
