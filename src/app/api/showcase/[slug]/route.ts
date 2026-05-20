import { showcaseServices } from "@/services";
import { NextRequest } from "next/server";
import { NextResponse } from "next/server";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(_req: NextRequest, ctx: RouteContext) {
  const { slug } = await ctx.params;
  const result = await showcaseServices.getBySlug(slug);
  if (!result) {
    return NextResponse.json({ message: "Showcase not found" }, { status: 404 });
  }

  return NextResponse.json(result, { status: 200 });
}
