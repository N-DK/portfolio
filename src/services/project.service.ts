import { request } from "@/lib";
import type { GitHubLanguages, GitHubRepo, GitHubUserInfo } from "./type";

const PROJECT_API = {
  INFO: "/users/N-DK",
  REPOSITORIES: "/users/N-DK/repos",
  REPO_DETAIL: "/repos/N-DK",
};

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;

const githubHeaders = {
  ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
  "X-GitHub-Api-Version": "2022-11-28",
};

const getInfo = async () => {
  return request<GitHubUserInfo>(PROJECT_API.INFO, null, {
    method: "GET",
    headers: githubHeaders,
  });
};

interface GetRepoParams {
  sort?: string;
  per_page?: number;
}

const getRepositories = async ({
  sort = "created",
  per_page = 12,
}: GetRepoParams) => {
  return request<GitHubRepo[]>(PROJECT_API.REPOSITORIES, null, {
    method: "GET",
    params: { sort, per_page },
    headers: githubHeaders,
  });
};

const getLanguage = async (repoName: string) => {
  return request<GitHubLanguages>(
    `${PROJECT_API.REPO_DETAIL}/${encodeURIComponent(repoName)}/languages`,
    null,
    {
      method: "GET",
      headers: githubHeaders,
    },
  );
};

const projectServices = {
  getInfo,
  getRepositories,
  getLanguage,
};

export default projectServices;
