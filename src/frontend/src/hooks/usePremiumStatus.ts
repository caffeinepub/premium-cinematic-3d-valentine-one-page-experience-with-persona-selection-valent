import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useInternetIdentity } from './useInternetIdentity';

interface UsePremiumStatusOptions {
  pollInterval?: number;
  pollTimeout?: number;
  enabled?: boolean;
}

export function usePremiumStatus(options: UsePremiumStatusOptions = {}) {
  const { actor, isFetching: actorFetching } = useActor();
  const { identity } = useInternetIdentity();
  const { pollInterval = 0, pollTimeout = 0, enabled = true } = options;

  const query = useQuery<boolean>({
    queryKey: ['premiumStatus', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!actor || !identity) return false;
      try {
        return await actor.checkPremiumStatus();
      } catch (error) {
        console.error('Premium status check failed:', error);
        return false;
      }
    },
    enabled: !!actor && !actorFetching && !!identity && enabled,
    refetchInterval: pollInterval > 0 ? pollInterval : false,
    retry: false,
    staleTime: 1000, // Consider data stale after 1 second for quick updates
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && !!identity && query.isFetched,
  };
}
