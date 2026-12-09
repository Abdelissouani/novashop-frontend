import { NextResponse } from "next/server";

export function GET() {
  const backend = process.env.BACKEND_PUBLIC_URL ?? process.env.BACKEND_URL ?? "http://localhost:8080";
  return NextResponse.redirect(`${backend}/swagger-ui.html`);
}
