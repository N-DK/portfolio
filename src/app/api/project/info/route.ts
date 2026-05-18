import { projectServices } from "@/services";
import { apiHandler } from "@/lib/api";

export async function GET() {
  return apiHandler(() => projectServices.getInfo());
}
