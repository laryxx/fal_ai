import { NextResponse } from "next/server";
import { z } from "zod";
import { readSession } from "@/lib/auth/session";
import { getServerEnvSafe } from "@/lib/env";
import {
  convexCreateCreativeBatch,
  convexGetCreativeForEnhancement,
  convexGetUserById,
} from "@/lib/convex";
import { submitFalJob } from "@/lib/fal";
import { extendSecondsOptions, prepareExtendRequest } from "@/lib/models";

// Extend a finished gallery video with LTX 2.3 on fal. The job is queued like
// any fal generation; the sync route collects the result.
const schema = z.object({
  creativeId: z.string().min(1),
  addSeconds: z.number().int().refine((value) => (extendSecondsOptions as readonly number[]).includes(value)),
  position: z.enum(["start", "end"]),
  prompt: z.string().trim().max(10000).optional(),
});

export async function POST(request: Request) {
  if (!getServerEnvSafe().ok) {
    return NextResponse.json(
      { error: "Configure Convex, fal.ai, and Cloudflare R2 first" },
      { status: 503 },
    );
  }

  const session = await readSession();
  if (!session) {
    return NextResponse.json({ error: "Sign in first" }, { status: 401 });
  }

  const user = await convexGetUserById(session.userId);
  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const source = await convexGetCreativeForEnhancement(user._id, parsed.data.creativeId);
  if (!source || source.kind !== "video" || source.status !== "completed" || !source.outputUrl) {
    return NextResponse.json({ error: "Only finished videos can be extended" }, { status: 400 });
  }

  const spec = prepareExtendRequest({
    videoUrl: source.outputUrl,
    prompt: parsed.data.prompt,
    addSeconds: parsed.data.addSeconds,
    position: parsed.data.position,
  });

  let falRequestId: string;
  try {
    falRequestId = await submitFalJob(spec.endpointId, spec.input);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Could not submit the extend job" },
      { status: 502 },
    );
  }

  await convexCreateCreativeBatch(user._id, [
    {
      batchId: crypto.randomUUID(),
      kind: "video",
      status: "queued",
      modelFamily: spec.modelFamily,
      modelLabel: spec.modelLabel,
      endpointId: spec.endpointId,
      prompt: parsed.data.prompt?.trim() || source.prompt,
      aspectRatio: source.aspectRatio,
      position: 1,
      referenceAssetIds: [],
      // The result is the original clip plus the added seconds.
      durationSeconds: (source.durationSeconds ?? 0) + parsed.data.addSeconds || undefined,
      resolution: spec.resolution,
      falRequestId,
      estimatedCostUsdCents: spec.estimatedCostUsdCents,
      billableUnits: spec.billableUnits,
      billingUnit: spec.billingUnit,
    },
  ]);

  return NextResponse.json({ ok: true, costUsdCents: spec.estimatedCostUsdCents });
}
