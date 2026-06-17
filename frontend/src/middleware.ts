import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@backend/supabase/middleware";

// Very basic in-memory rate limit (Note: in serverless edge, this map resets often. Use Redis or Cloudflare for robust limits)
const rateLimitMap = new Map<string, { count: number; lastTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 5; // max 5 requests per minute

export async function middleware(request: NextRequest) {
  // Rate Limiting Logic for login routes to prevent brute-force attacks
  if (request.nextUrl.pathname.startsWith("/admin/login")) {
    const ip = request.ip ?? request.headers.get("x-forwarded-for") ?? "unknown";
    
    if (ip !== "unknown") {
      const currentTime = Date.now();
      const rateLimitData = rateLimitMap.get(ip);

      if (rateLimitData) {
        if (currentTime - rateLimitData.lastTime < RATE_LIMIT_WINDOW) {
          if (rateLimitData.count >= MAX_REQUESTS) {
            return new NextResponse("Too Many Requests - Please try again later.", { status: 429 });
          }
          rateLimitData.count += 1;
        } else {
          rateLimitMap.set(ip, { count: 1, lastTime: currentTime });
        }
      } else {
        rateLimitMap.set(ip, { count: 1, lastTime: currentTime });
      }
    }
  }

  return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
