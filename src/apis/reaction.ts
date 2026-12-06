import getQueryKey from '@/apis/getQueryKey';
import { type EmojiType } from '@/apis/schema/reaction';
import useMutationHandleError from '@/hooks/query/useMutationHandleError';
import { type UseMutationOptions, useQuery } from '@tanstack/react-query';

import apiInstance from './instance.api';

interface MemberProfileType {
  memberId: number;
  nickname: string;
  profileImageUrl: string;
}

interface ReactionItemType {
  reactionId: number;
  createdAt: string;
  updatedAt: string;
  memberProfile: MemberProfileType;
}

export interface ReactionType {
  emojiType: EmojiType;
  count: number;
  reactions: ReactionItemType[];
}

export type GetReactionsResponse = Array<ReactionType>;

interface AddReactionRequest {
  missionRecordId: number;
  emojiType: EmojiType;
}

interface AddReactionResponse {
  reactionId: number;
  emojiType: EmojiType;
  memberId: number;
  missionRecordId: number;
}

interface ModifyReactionRequest {
  reactionId: number;
  emojiType: EmojiType;
}

interface DeleteReactionRequest {
  reactionId: number;
}

export const REACTION_API = {
  getReactions: async (recordId: number): Promise<GetReactionsResponse> => {
    const { data } = await apiInstance.get<GetReactionsResponse>(`/reactions?missionRecordId=${recordId}`);
    return data;
  },
  addReaction: async (request: AddReactionRequest) => {
    const { data } = await apiInstance.post<AddReactionResponse>('/reactions', request);
    return data;
  },
  modifyReaction: async ({ reactionId, emojiType }: ModifyReactionRequest) => {
    const { data } = await apiInstance.put<AddReactionResponse>(`/reactions/${reactionId}`, { emojiType });
    return data;
  },
  deleteReaction: async ({ reactionId }: DeleteReactionRequest) => {
    const { data } = await apiInstance.delete<AddReactionResponse>(`/reactions/${reactionId}`);
    return data;
  },
};

export const useGetReactions = (recordId: number) => {
  return useQuery<GetReactionsResponse>({
    queryKey: getQueryKey('reactions', { recordId }),
    queryFn: () => REACTION_API.getReactions(recordId),
    // 피드 목록이 채워 둔 캐시를 마운트 직후 다시 조회하지 않도록 한다. 리액션 변경 후에는 각 컴포넌트가 refetch한다.
    staleTime: 30 * 1000,
  });
};

export const useAddReaction = (options?: UseMutationOptions<AddReactionResponse, unknown, AddReactionRequest>) =>
  useMutationHandleError(
    { mutationFn: REACTION_API.addReaction, ...options },
    {
      offset: 'default',
    },
  );

export const useModifyReaction = (options?: UseMutationOptions<AddReactionResponse, unknown, ModifyReactionRequest>) =>
  useMutationHandleError(
    { mutationFn: REACTION_API.modifyReaction, ...options },
    {
      offset: 'default',
    },
  );
