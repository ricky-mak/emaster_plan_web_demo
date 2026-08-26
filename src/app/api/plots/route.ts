import { NextResponse } from "next/server";
import { generatePlots } from "@/lib/plots";
import type { Plot, StrapiListResponse } from "@/lib/types";

// MOCK of the Strapi 5 endpoint `GET /api/plots`.
// It returns the same flattened envelope Strapi 5 produces, so the frontend
// data layer is byte-for-byte what it will consume in production — only the
// base URL changes (see src/lib/strapi.ts).
//
// Real request:  GET {STRAPI_URL}/api/plots?populate=*&pagination[pageSize]=100
export async function GET() {
  const plots = generatePlots();

  const body: StrapiListResponse<Plot> = {
    data: plots,
    meta: {
      pagination: {
        page: 1,
        pageSize: plots.length,
        pageCount: 1,
        total: plots.length,
      },
    },
  };

  // Small artificial delay so the TanStack Query loading state is visible.
  await new Promise((resolve) => setTimeout(resolve, 250));

  return NextResponse.json(body);
}
