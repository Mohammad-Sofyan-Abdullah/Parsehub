import { NextRequest } from "next/server";
import { proxyToBackend } from "../../../_proxy";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { token: string } },
) {
  return proxyToBackend(request, `/api/projects/${params.token}/delete`);
}

export async function POST(
  request: NextRequest,
  { params }: { params: { token: string } },
) {
  return proxyToBackend(request, `/api/projects/${params.token}/delete`);
}
