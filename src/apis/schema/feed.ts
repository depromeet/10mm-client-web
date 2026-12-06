import { type GetReactionsResponse } from '@/apis/reaction';

export interface FeedItemType extends FeedBaseType {
  remark?: string;
  nickname: string;
  profileImage?: string;
  memberId: number;
  recordStartedAt: string;
  reactions?: GetReactionsResponse;
}

export interface FeedBaseType {
  missionId: number;
  recordId: number;
  name: string;
  recordImageUrl: string;
  duration: number;
  sinceDay: number;
  startedAt: string;
  finishedAt: string;
}
