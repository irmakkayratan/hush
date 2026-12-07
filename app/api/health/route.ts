// Lightweight endpoint for uptime pings that keep the Render instance awake.
export function GET() {
  return new Response("ok", { headers: { "Cache-Control": "no-store" } });
}
