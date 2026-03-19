import { useMutation } from "@tanstack/react-query";
import type { MaterialType, ServiceType } from "../backend.d";
import { useActor } from "./useActor";

export function useSubmitQuoteRequest() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      company: string;
      serviceType: ServiceType;
      materialType: MaterialType;
      projectDetails: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitQuoteRequest(
        data.name,
        data.email,
        data.company,
        data.serviceType,
        data.materialType,
        data.projectDetails,
      );
    },
  });
}

export function useSubmitContactMessage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactMessage(data.name, data.email, data.message);
    },
  });
}
