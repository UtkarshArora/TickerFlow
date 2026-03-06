"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { PortfolioPosition } from "@/lib/types";

const QUERY_KEY = ["portfolio"];

async function fetchPortfolio(): Promise<PortfolioPosition[]> {
  const res = await fetch("/api/portfolio");
  if (!res.ok) throw new Error("Failed to fetch portfolio");
  return res.json();
}

async function addPosition(
  position: Omit<PortfolioPosition, "id">
): Promise<PortfolioPosition> {
  const res = await fetch("/api/portfolio", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(position),
  });
  if (!res.ok) throw new Error("Failed to add position");
  return res.json();
}

async function deletePosition(id: string): Promise<void> {
  await fetch(`/api/portfolio?id=${id}`, { method: "DELETE" });
}

export function usePortfolio() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchPortfolio,
    staleTime: 1000 * 60,
  });

  const addMutation = useMutation({
    mutationFn: addPosition,
    onMutate: async (newPosition) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<PortfolioPosition[]>(QUERY_KEY);
      queryClient.setQueryData<PortfolioPosition[]>(QUERY_KEY, (old = []) => [
        ...old,
        { ...newPosition, id: `temp-${Date.now()}` },
      ]);
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(QUERY_KEY, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  const deleteMutation = useMutation({
    mutationFn: deletePosition,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEY });
      const previous = queryClient.getQueryData<PortfolioPosition[]>(QUERY_KEY);
      queryClient.setQueryData<PortfolioPosition[]>(QUERY_KEY, (old = []) =>
        old.filter((p) => p.id !== id)
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      if (context?.previous) queryClient.setQueryData(QUERY_KEY, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });

  return { ...query, addMutation, deleteMutation };
}
