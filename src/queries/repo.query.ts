import { useQuery } from "@tanstack/react-query";

export const useRepoQuery = (
  sort: string = "created",
  per_page: number = 12,
) => {
  return useQuery({
    queryKey: ["repo", sort, per_page],
    queryFn: async () => {
      const res = await fetch(`/api/project/repos?sort=${sort}&per_page=${per_page}`);
      if (!res.ok) throw new Error("Failed to fetch repos");
      return res.json();  
    },
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
};
