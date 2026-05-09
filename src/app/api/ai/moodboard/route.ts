import { NextResponse } from "next/server";

import { getOpenAIClient } from "@/lib/openai";

export const runtime = "nodejs";

type MoodboardRequest = {
  styleName?: string;
  room?: string;
  palette?: string[];
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as MoodboardRequest;
  const client = getOpenAIClient();
  const styleName = body.styleName ?? "Quiet Luxe";
  const room = body.room ?? "living room";
  const palette = body.palette?.length
    ? body.palette
    : ["ivory", "warm beige", "soft gold"];

  return NextResponse.json({
    status: "ready-for-model",
    aiReady: Boolean(client),
    styleName,
    room,
    palette,
    prompt: `Create a luxury interior moodboard for a ${room} in the ${styleName} direction using ${palette.join(
      ", "
    )}. Include materials, lighting, furniture silhouettes, and styling notes.`,
    assets: [
      "material palette",
      "lighting direction",
      "furniture silhouettes",
      "styling accents",
    ],
  });
}
