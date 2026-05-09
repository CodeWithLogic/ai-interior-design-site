import { NextResponse } from "next/server";

import { getOpenAIClient } from "@/lib/openai";

export const runtime = "nodejs";

type StyleRequest = {
  answers?: Record<string, string>;
  selectedValues?: string[];
};

function buildRecommendation(selectedValues: string[]) {
  const joined = selectedValues.join(", ").toLowerCase();
  const isDramatic = joined.includes("bold") || joined.includes("monochrome");
  const isClassic = joined.includes("classic") || joined.includes("wood");

  if (isDramatic) {
    return {
      styleName: "Cinematic Noir Luxe",
      summary:
        "A dramatic luxury direction with sculptural furniture, black and ivory contrast, brass accents, and controlled ambient lighting.",
      palette: ["Ivory", "Charcoal", "Warm brass", "Smoked oak"],
      priorities: ["Statement lighting", "High contrast materials", "Gallery-like focal points"],
      prompt:
        "Cinematic luxury Indian residence, charcoal and ivory palette, brass accents, sculptural furniture, warm ambient lighting.",
    };
  }

  if (isClassic) {
    return {
      styleName: "Modern Heritage Luxe",
      summary:
        "A warm classic direction with crafted wood, soft stone, tailored upholstery, and refined decorative restraint.",
      palette: ["Warm oak", "Ivory", "Antique gold", "Stone beige"],
      priorities: ["Custom millwork", "Balanced symmetry", "Layered textiles"],
      prompt:
        "Modern classic luxury Indian home, warm oak, ivory stone, antique gold, tailored upholstery, elegant lighting.",
    };
  }

  return {
    styleName: "Quiet Luxe",
    summary:
      "A serene minimalist direction with natural stone, linen texture, concealed storage, and soft gold details.",
    palette: ["Ivory", "Warm beige", "Soft gold", "Layered grey"],
    priorities: ["Calm space planning", "Natural textures", "Soft lighting scenes"],
    prompt:
      "Warm minimalist luxury Indian home, natural stone, linen, soft gold accents, concealed storage, calm cinematic light.",
  };
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as StyleRequest;
  const selectedValues = body.selectedValues ?? [];
  const client = getOpenAIClient();

  const recommendation = buildRecommendation(selectedValues);

  return NextResponse.json({
    ...recommendation,
    aiReady: Boolean(client),
  });
}
