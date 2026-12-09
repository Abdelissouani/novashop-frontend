import { NextResponse } from "next/server";

/** Raccourci vers le Swagger UI du backend (URL publique du backend, ou BACKEND_URL par défaut). */
export function GET() {
  const backend = process.env.BACKEND_PUBLIC_URL ?? process.env.BACKEND_URL ?? "http://localhost:8080";
  return NextResponse.redirect(`${backend}/swagger-ui.html`);
}
