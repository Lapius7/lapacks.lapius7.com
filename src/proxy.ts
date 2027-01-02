import { NextResponse, type NextRequest } from "next/server";
import { packages } from "@/lib/packages";

const known = new Set(["/opengraph-image", ...packages.flatMap((p) => [`/${p.slug}`, `/${p.slug}/opengraph-image`])]);

// [slug] は先に殻を 200 で返すので、ないパッケージは画面のない URL に回して 404 にする
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  if (url.pathname === "/" || known.has(url.pathname.replace(/\/$/, ""))) return NextResponse.next();
  url.pathname = "/not-found/page";
  return NextResponse.rewrite(url);
}

export const config = { matcher: ["/((?!_next/|.*\\.).*)"] };
