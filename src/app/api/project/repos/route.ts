import { SELECTED_REPOS, isSelectedRepo } from "@/constants/projectRepos";
import { apiHandler } from "@/lib/api";
import { projectServices } from "@/services";
import type { GitHubRepo, GitHubRepoWithLanguages } from "@/services";
import { NextRequest } from "next/server";

const REVALIDATE_SECONDS = 60 * 10;

export const revalidate = REVALIDATE_SECONDS;

function orderSelectedRepos(repos: GitHubRepo[]) {
  const repoByName = new Map(repos.map((repo) => [repo.name, repo]));

  return SELECTED_REPOS.map((repoName) => repoByName.get(repoName)).filter(
    (repo): repo is GitHubRepo => Boolean(repo),
  );
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const sort = searchParams.get("sort") || "created";
  const per_page = Number(searchParams.get("per_page") || 100);

  return apiHandler(
    async () => {
      const result = await projectServices.getRepositories({ sort, per_page });
      const selectedRepos = orderSelectedRepos(
        result.data?.filter((repo) => isSelectedRepo(repo.name)) ?? [],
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
