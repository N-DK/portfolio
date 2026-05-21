export const SELECTED_REPOS = [
  "movie-web",
  "QuanLiDatBanNhaHang",
  "Game_AI",
  "api_music",
  "solfive-app-clone",
  "perfume",
  "sell-watch-nodejs-ndk",
] as const;

export function isSelectedRepo(repoName: string) {
  return SELECTED_REPOS.some((repo) => repo === repoName);
}
