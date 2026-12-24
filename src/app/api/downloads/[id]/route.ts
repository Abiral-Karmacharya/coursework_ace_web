import { getDownload, readDownloadFile } from "@/lib/downloads";
import { getCurrentUser } from "@/lib/session";
import { getActiveSubscription } from "@/lib/subscriptions";

function refuse(status: number, message: string) {
  return new Response(`${message}\n`, { status, headers: { "Cache-Control": "no-store" } });
}

export async function GET(_request: Request, { params }: RouteContext<"/api/downloads/[id]">) {
  const user = await getCurrentUser();
  if (!user) return refuse(401, "Log in to download files.");
  if (!getActiveSubscription(user.id)) return refuse(403, "You need an active subscription to download files.");

  const download = getDownload((await params).id);
  if (!download) return refuse(404, "Download not found.");

  const file = await readDownloadFile(download.filename);
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Disposition": `attachment; filename="${download.filename}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
