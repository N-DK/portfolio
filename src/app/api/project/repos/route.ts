import { GitHubRepo, projectServices } from "@/services";
import { apiHandler } from "@/lib/api";
import { NextRequest } from "next/server";

const SELECTED_REPOS = ["portfolio"];

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const sort = searchParams.get("sort") || "created";
  const per_page = Number(searchParams.get("per_page") || 12);

  return apiHandler(
    () => projectServices.getRepositories({ sort, per_page }),
    (result) => ({
      ...result,
      data: result?.data?.filter((repo: GitHubRepo) =>
        SELECTED_REPOS.includes(repo.name.toLowerCase()),
      ),
    }),
  );
}
