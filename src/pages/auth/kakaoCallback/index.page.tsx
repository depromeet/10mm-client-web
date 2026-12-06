import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useSocialLogin } from '@/apis/auth';
import Loading from '@/components/Loading';
import { AUTH_PROVIDER } from '@/constants/common';
import { EVENT_LOG_CATEGORY, EVENT_LOG_NAME } from '@/constants/eventLog';
import { ROUTER } from '@/constants/router';
import { eventLogger } from '@/utils';
import { getSafeRedirectPath } from '@/utils/getSafeRedirectPath';

export default function KakaoCallbackPage() {
  const router = useRouter();
  const { code, state } = router.query;

  const { mutateAsync } = useSocialLogin();

  useEffect(() => {
    (async () => {
      if (!code || !state) return;
      const response = await fetch('/api/auth/kakao-token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code }),
      });
      if (!response.ok) {
        router.replace(ROUTER.AUTH.LOGIN);
        return;
      }
      const { idToken } = await response.json();

      mutateAsync(
        {
          provider: AUTH_PROVIDER.KAKAO,
          idToken,
        },
        {
          onSuccess: (successData) => {
            if (successData?.memberId) {
              eventLogger.identify(successData.memberId.toString());
            }

            if (successData.landingStatus === 'TO_ONBOARDING') {
              eventLogger.logEvent(EVENT_LOG_CATEGORY.ONBOARDING, EVENT_LOG_NAME.ONBOARDING.SUCCESS_SIGNUP);
              router.push(ROUTER.ONBOARDING.HOME);
              return;
            }
            router.push(getSafeRedirectPath(state));
          },
        },
      );
    })();
  }, [code, state]);

  return (
    <main>
      <Loading />
    </main>
  );
}
