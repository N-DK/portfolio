import { NextResponse } from "next/server";
import type { IBaseResponse } from "@/lib/types";

function isBaseResponse(value: unknown): value is IBaseResponse<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    "status" in value
  );
}

function toHttpStatus(status: number) {
  return status >= 100 && status <= 599 ? status : 500;
}

export async function apiHandler<T>(
  fn: () => Promise<T>,
  transform?: (data: T) => unknown,
  responseInit?: ResponseInit,
) {
  try {
    const result = await fn();
    if (!result) throw new Error();

    if (isBaseResponse(result) && !result.success) {
      return NextResponse.json(result, {
        status: toHttpStatus(result.status),
      });
    }

    const data = transform ? transform(result) : result;
    return NextResponse.json(data, { status: 200, ...responseInit });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
