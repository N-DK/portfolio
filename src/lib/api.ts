import { NextResponse } from "next/server";

export async function apiHandler<T>(
  fn: () => Promise<T>,
  transform?: (data: T) => unknown,
  responseInit?: ResponseInit,
) {
  try {
    const result = await fn();
    if (!result) throw new Error();

    const data = transform ? transform(result) : result;
    return NextResponse.json(data, { status: 200, ...responseInit });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 },
    );
  }
}
