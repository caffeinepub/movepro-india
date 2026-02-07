import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { QuoteRequest } from '../backend';

export function useSubmitQuoteRequestMutation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      email: string;
      movingFrom: string;
      movingTo: string;
      date: string;
      serviceType: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      
      // Map frontend fields to backend fields
      // Note: Backend expects childcare-related fields, mapping logistics data accordingly
      const requestId = await actor.requestQuote(
        data.name, // childName -> name
        data.phone, // parentsNames -> phone
        `${data.movingFrom} to ${data.movingTo}`, // address -> route
        data.date, // preferredHours -> date
        data.phone, // telephone
        data.email, // email
        `Service: ${data.serviceType}` // message -> serviceType
      );
      
      return requestId;
    },
    onSuccess: () => {
      // Invalidate quote requests list if we add a query for it later
      queryClient.invalidateQueries({ queryKey: ['quoteRequests'] });
    },
  });
}

export function useGetQuoteRequests() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<QuoteRequest[]>({
    queryKey: ['quoteRequests'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getQuoteRequests();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}
