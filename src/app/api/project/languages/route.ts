import { isSelectedRepo } from "@/constants/projectRepos";
import { projectServices } from "@/services";
import { apiHandler } from "@/lib/api";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const repo = searchParams.get("repo");
  if (!repo) {
    return NextResponse.json({ message: "Missing repo parameter" }, { status: 400 });
  }

  if (!isSelectedRepo(repo)) {
    return NextResponse.json({ message: "Unknown repo" }, { status: 404 });
  }

  return apiHandler(() => projectServices.getLanguage(repo));
}
