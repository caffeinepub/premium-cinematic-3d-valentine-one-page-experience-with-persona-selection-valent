import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';
import type { LoveNote, PremiumState } from '../backend';

export function useRecentLoveNotes() {
  const { actor, isFetching } = useActor();

  return useQuery<LoveNote[]>({
    queryKey: ['loveNotes', 'recent'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecentLoveNotes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateLoveNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, message }: { name: string | null; message: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createLoveNote(name, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['loveNotes'] });
    },
  });
}

export function useGetPersonalizedContent() {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();

  return useQuery<PremiumState>({
    queryKey: ['personalizedContent', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) {
        return {
          personalizedName: undefined,
          personalizedMessage: undefined,
          isPremium: false,
        };
      }
      return actor.getPersonalizedContent();
    },
    enabled: !!actor && !actorFetching && !!identity,
    retry: false,
  });
}

export function useSetPersonalizedContent() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, message }: { name: string | null; message: string | null }) => {
      if (!actor) throw new Error('Actor not initialized');
      if (!identity) throw new Error('User not authenticated');
      return actor.setPersonalizedContent(name, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['personalizedContent'] });
      queryClient.invalidateQueries({ queryKey: ['premiumStatus'] });
    },
  });
}

export function useUpgradeToPremium() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.upgradeToPremium();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['premiumStatus'] });
      queryClient.invalidateQueries({ queryKey: ['personalizedContent'] });
    },
  });
}
