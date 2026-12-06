import { type EventLogger, type Properties } from '@/utils/event/event.types';
import type { OverridedMixpanel } from 'mixpanel-browser';

const MIXPANEL_ID = process.env.NEXT_PUBLIC_MIXPANEL;

export class MixpanelEventLogger implements EventLogger {
  mixpanelId: string;
  private mixpanel?: Promise<OverridedMixpanel>;

  constructor(id: string) {
    this.mixpanelId = id;
  }

  // mixpanel-browser를 _app 공용 청크에서 분리해, 첫 화면 JS가 실행되기 전에 받지 않도록 지연 로드한다.
  private load() {
    this.mixpanel ??= import('mixpanel-browser').then(({ default: mixpanel }) => {
      mixpanel.init(this.mixpanelId ?? '', { track_pageview: true, debug: true });
      return mixpanel;
    });
    return this.mixpanel;
  }

  initialize() {
    this.load();
  }

  logEvent(eventName: string, category: string, label: string, properties?: Properties) {
    this.load().then((mixpanel) => mixpanel.track(eventName, { label, category, ...properties }));
  }

  identify(userId: string) {
    this.load().then((mixpanel) => mixpanel.identify(userId));
  }
}

export const mixpanelLogger = MIXPANEL_ID ? new MixpanelEventLogger(MIXPANEL_ID) : null;
