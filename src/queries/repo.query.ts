import { useQuery } from "@tanstack/react-query";
import type { IBaseResponse } from "@/lib";
import type { GitHubRepoWithLanguages } from "@/services";

export const useRepoQuery = (
  sort: string = "created",
  per_page: number = 100,
) => {
  return useQuery<IBaseResponse<GitHubRepoWithLanguages[]>>({
    queryKey: ["repo", sort, per_page],
    queryFn: async () => {
      const params = new URLSearchParams({
        sort,
        per_page: String(per_page),
      });
      const res = await fetch(`/api/project/repos?${params.toString()}`);

      if (!res.ok) throw new Error("Failed to fetch repos");
      return res.json();
    },
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
};
