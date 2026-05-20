import { apiHandler } from "@/lib/api";
import { showcaseServices } from "@/services";

export async function GET() {
  return apiHandler(() => showcaseServices.getList());
}
