import { SELECTED_REPOS, isSelectedRepo } from "@/constants/projectRepos";
import { apiHandler } from "@/lib/api";
import { projectServices } from "@/services";
import type { GitHubRepo, GitHubRepoWithLanguages } from "@/services";
import { NextRequest } from "next/server";

const REVALIDATE_SECONDS = 600;
const SORT_OPTIONS = ["created", "updated", "pushed", "full_name"] as const;
type SortOption = (typeof SORT_OPTIONS)[number];

export const revalidate = 600;

function orderSelectedRepos(repos: GitHubRepo[]) {
  const repoByName = new Map(repos.map((repo) => [repo.name, repo]));

  return SELECTED_REPOS.map((repoName) => repoByName.get(repoName)).filter(
    (repo): repo is GitHubRepo => Boolean(repo),
  );
}

function isSortOption(value: string | null): value is SortOption {
  return SORT_OPTIONS.some((option) => option === value);
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const sortParam = searchParams.get("sort");
  const sort = isSortOption(sortParam) ? sortParam : "created";
  const requestedPerPage = Number(searchParams.get("per_page") || 100);
  const per_page = Number.isFinite(requestedPerPage)
    ? Math.min(Math.max(requestedPerPage, 1), 100)
    : 100;

  return apiHandler(
    async () => {
      const result = await projectServices.getRepositories({ sort, per_page });
      if (!result.success || !Array.isArray(result.data)) {
        return result;
      }

      const selectedRepos = orderSelectedRepos(
        result.data.filter((repo) => isSelectedRepo(repo.name)),
      );

      const data: GitHubRepoWithLanguages[] = await Promise.all(
        selectedRepos.map(async (repo) => {
          const languagesResult = await projectServices.getLanguage(repo.name);

          return {
            ...repo,
            languages: languagesResult.data ?? {},
          };
        }),
      );

      return {
        ...result,
        data,
      };
    },
    undefined,
    {
      headers: {
        "Cache-Control": `s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
      },
    },
  );
}
