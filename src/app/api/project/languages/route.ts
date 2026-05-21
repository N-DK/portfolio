import { isSelectedRepo } from "@/constants/projectRepos";
import { projectServices } from "@/services";
import { apiHandler } from "@/lib/api";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const repo = searchParams.get("repo");
  if (!repo) {
    return new Response("Missing repo parameter", { status: 400 });
  }

  if (!isSelectedRepo(repo)) {
    return new Response("Unknown repo", { status: 404 });
  }

  return apiHandler(() => projectServices.getLanguage(repo));
}
