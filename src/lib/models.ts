import { z } from "zod";

export type MediaKind = "image" | "video";
export type ImageModelId =
  | "nano-banana"
  | "nano-banana-pro"
  | "seedream-v4"
  | "nano-banana-2.1"
  | "nano-banana-3"
  | "wan-2.7"
  | "wan-2.7-pro"
  | "gpt-image-2.5-sunburst"
  | "gpt-image-2.5-flare";

const imageModelIds = [
  "nano-banana",
  "nano-banana-pro",
  "seedream-v4",
  "nano-banana-2.1",
  "nano-banana-3",
  "wan-2.7",
  "wan-2.7-pro",
  "gpt-image-2.5-sunburst",
  "gpt-image-2.5-flare",
] as const;

export type ImageQuality = "low" | "medium" | "high" | "xhigh" | "max";
export type VideoModelId =
  | "ltx-2.3-fast"
  | "veo-3"
  | "seedance-2"
  | "wan-2.2"
  | "kling-o1"
  | "kling-o1-pro"
  | "kling-3"
  | "kling-3-pro";

const videoModelIds = [
  "ltx-2.3-fast",
  "veo-3",
  "seedance-2",
  "wan-2.2",
  "kling-o1",
  "kling-o1-pro",
  "kling-3",
  "kling-3-pro",
] as const;
export type AspectRatio = "1:1" | "4:3" | "3:4" | "16:9" | "9:16";

export const imageModelOptions = [
  {
    id: "nano-banana",
    label: "Nano Banana",
    description: "Fast Gemini 2.5 Flash image generation and edits.",
    priceLabel: "$0.039 / image",
  },
  {
    id: "nano-banana-pro",
    label: "Nano Banana Pro",
    description: "Gemini 3 Pro image quality with multi-reference editing.",
    priceLabel: "$0.15 / image",
  },
  {
    id: "seedream-v4",
    label: "Seedream V4",
    description: "ByteDance Seedream 4.0 for clean prompt following.",
    priceLabel: "$0.03 / image",
  },
  {
    id: "nano-banana-2.1",
    label: "Nano Banana 2.1",
    description: "Google's next-gen flagship image model (1K).",
    priceLabel: "$0.04 / image",
  },
  {
    id: "nano-banana-3",
    label: "Nano Banana 3",
    description: "Google's newest image model (1K); up to 4 references here.",
    priceLabel: "~$0.04 / image",
  },
  {
    id: "wan-2.7",
    label: "Wan 2.7",
    description: "Alibaba Wan 2.7: strong posters, infographics and Chinese text; up to 4 references.",
    priceLabel: "$0.03 / image",
  },
  {
    id: "wan-2.7-pro",
    label: "Wan 2.7 Pro",
    description: "Wan 2.7 Pro: higher quality; up to 4 references.",
    priceLabel: "$0.075 / image",
  },
  {
    id: "gpt-image-2.5-sunburst",
    label: "GPT Image 2.5 Sunburst",
    description: "OpenAI: exceptional quality and precise edits (slower).",
    priceLabel: "$0.004-0.21 / image (by quality)",
  },
  {
    id: "gpt-image-2.5-flare",
    label: "GPT Image 2.5 Flare",
    description: "OpenAI: stunning everyday images, fast.",
    priceLabel: "$0.004-0.21 / image (by quality)",
  },
] as const;

export const videoModelOptions = [
  {
    id: "ltx-2.3-fast",
    label: "LTX 2.3 Fast",
    description: "Fast open-source video generation with 1080p support.",
    priceLabel: "$0.06 / second",
  },
  {
    id: "veo-3",
    label: "Veo 3",
    description: "Google video generation with native audio.",
    priceLabel: "$0.40 / second",
  },
  {
    id: "seedance-2",
    label: "Seedance 2.0",
    description: "ByteDance cinematic video generation.",
    priceLabel: "$0.30 / second",
  },
  {
    // fal removes Wan 2.2 on 2027-01-04 (suggested successor: MiniMax H3 Max).
    id: "wan-2.2",
    label: "Wan 2.2",
    description: "Alibaba Wan 2.2 A14B, 720p, no audio. Leaving fal on Jan 4, 2027.",
    priceLabel: "$0.08 / second",
  },
  {
    id: "kling-o1",
    label: "Kling O1",
    description: "Kling Omni (Standard). Needs at least one reference image; up to 7.",
    priceLabel: "$0.084 / second",
  },
  {
    id: "kling-o1-pro",
    label: "Kling O1 Pro",
    description: "Kling Omni (Pro). Needs at least one reference image; up to 7.",
    priceLabel: "$0.112 / second",
  },
  {
    id: "kling-3",
    label: "Kling 3.0",
    description: "Kling 3.0 Standard, cinematic motion, optional native audio.",
    priceLabel: "$0.084 / second ($0.126 with audio)",
  },
  {
    id: "kling-3-pro",
    label: "Kling 3.0 Pro",
    description: "Kling 3.0 Pro, top quality, optional native audio.",
    priceLabel: "$0.112 / second ($0.168 with audio)",
  },
] as const;

export const imageGenerationSchema = z.object({
  kind: z.literal("image"),
  prompt: z.string().trim().min(8).max(10000),
  modelId: z.enum(imageModelIds),
  aspectRatio: z.enum(["1:1", "4:3", "3:4", "16:9", "9:16"]),
  count: z.coerce.number().int().min(1).max(4),
  // Only used by GPT Image models.
  quality: z.enum(["low", "medium", "high", "xhigh", "max"]).default("medium"),
});

/** Quality levels a model offers (empty = the model has no quality setting). */
export function getImageQualityOptions(modelId: string): ImageQuality[] {
  if (modelId === "gpt-image-2.5-sunburst" || modelId === "gpt-image-2.5-flare") {
    return ["low", "medium", "high", "xhigh", "max"];
  }
  return [];
}

export const imageQualityLabels: Record<ImageQuality, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  xhigh: "Extra high",
  max: "Max",
};

// fal's published per-image output prices (USD) for GPT Image 2.5, by quality, for
// the two sizes the app uses: 1024x1024 (1:1) and 1024x768. 4:3, 3:4, 16:9 and
// 9:16 presets are 1024x768 or smaller, so the 1024x768 price is used for them.
// fal bills by tokens, so these are close estimates rather than exact charges.
const gptImagePrices: Record<"square" | "other", Record<ImageQuality, number>> = {
  square: { low: 0.00588, medium: 0.01317, high: 0.05268, xhigh: 0.09366, max: 0.21072 },
  other: { low: 0.00402, medium: 0.00903, high: 0.03612, xhigh: 0.0642, max: 0.14445 },
};

// Approximate input cost of each reference image sent to a GPT Image edit (USD).
const GPT_IMAGE_REFERENCE_COST = 0.008;

function getFalImageSize(aspectRatio: AspectRatio) {
  switch (aspectRatio) {
    case "1:1":
      return "square_hd";
    case "4:3":
      return "landscape_4_3";
    case "3:4":
      return "portrait_4_3";
    case "16:9":
      return "landscape_16_9";
    case "9:16":
      return "portrait_16_9";
    default:
      return "square_hd";
  }
}

export const videoGenerationSchema = z.object({
  kind: z.literal("video"),
  prompt: z.string().trim().min(8).max(10000),
  modelId: z.enum(videoModelIds),
  aspectRatio: z.enum(["16:9", "9:16"]),
  quality: z.enum(["720p", "1080p"]),
  duration: z.coerce.number().int().refine((value) => [3, 4, 5, 6, 8, 10, 12, 15, 16, 20].includes(value)),
  count: z.coerce.number().int().min(1).max(3),
  // Only used by models with optional audio (Kling 3.0).
  audio: z.enum(["on", "off"]).default("off"),
});

export function getAspectRatioOptions(kind: MediaKind) {
  return kind === "image"
    ? ["1:1", "9:16", "16:9", "3:4", "4:3"]
    : ["16:9", "9:16"];
}

export function getVideoQualityOptions(modelId: string): string[] {
  if (modelId === "ltx-2.3-fast") return ["1080p"];
  if (modelId === "seedance-2") return ["720p", "1080p"];
  // Kling Standard and Pro are separate models; this shows their usual output.
  if (modelId === "kling-o1-pro" || modelId === "kling-3-pro") return ["1080p"];
  return ["720p"]; // veo-3, wan-2.2, kling-o1, kling-3
}

export function getVideoDurationOptions(modelId: string): string[] {
  if (modelId === "veo-3") return ["4", "6", "8"];
  if (modelId === "seedance-2") return ["5", "10", "15"];
  if (modelId === "wan-2.2") return ["5", "10"];
  if (modelId === "kling-o1" || modelId === "kling-o1-pro") return ["3", "5", "8", "10"];
  if (modelId === "kling-3" || modelId === "kling-3-pro") return ["3", "5", "10", "15"];
  return ["6", "8", "12", "16", "20"]; // ltx-2.3-fast (fal accepts 6-20s; no 4s)
}

/** Models with an optional native-audio switch (priced differently with audio on). */
export function videoModelSupportsAudioToggle(modelId: string) {
  return modelId === "kling-3" || modelId === "kling-3-pro";
}

/** How many reference images a video model can take. */
export function getVideoMaxReferences(modelId: string) {
  if (modelId === "seedance-2") return 5;
  if (modelId === "kling-o1" || modelId === "kling-o1-pro") return 7;
  return 1;
}

export function videoModelRequiresReference(modelId: string) {
  return modelId === "kling-o1" || modelId === "kling-o1-pro";
}

export type ReferenceVideoRules = {
  maxVideos: number;
  minSecondsEach?: number;
  maxSecondsEach?: number;
  minTotalSeconds?: number;
  maxTotalSeconds?: number;
  maxBytesEach?: number;
  maxTotalBytes?: number;
  minShortSide?: number;
  maxImagesWithVideo: number;
  hint: string;
};

/** Which video models accept reference videos, and fal's limits for them (null = images only). */
export function getReferenceVideoRules(modelId: string): ReferenceVideoRules | null {
  if (modelId === "seedance-2") {
    return {
      maxVideos: 3,
      minTotalSeconds: 2,
      maxTotalSeconds: 15,
      maxTotalBytes: 50 * 1024 * 1024,
      maxImagesWithVideo: 9,
      hint: "Videos: up to 3, 2-15 s in total, under 50 MB. Mention them as @Video1, @Video2.",
    };
  }
  if (modelId === "kling-o1" || modelId === "kling-o1-pro") {
    return {
      maxVideos: 1,
      minSecondsEach: 3,
      maxSecondsEach: 10,
      maxBytesEach: 200 * 1024 * 1024,
      minShortSide: 720,
      maxImagesWithVideo: 4,
      hint: "Video: 1, 3-10 s, MP4/MOV, at least 720p. Mention it as @Video1.",
    };
  }
  return null;
}

export type ReferenceVideo = { url: string; seconds: number };
export type VideoReferenceMode = "reference" | "edit";

/** LTX 2.3 "extend video": adds 2-20 s at the start or end of an existing clip ($0.10 per generated second). */
export const extendSecondsOptions = [2, 3, 5, 8, 10, 15, 20] as const;

export function prepareExtendRequest(args: {
  videoUrl: string;
  prompt?: string;
  addSeconds: number;
  position: "start" | "end";
}) {
  if (!(extendSecondsOptions as readonly number[]).includes(args.addSeconds)) {
    throw new Error("Extend supports 2, 3, 5, 8, 10, 15 or 20 seconds");
  }
  const input: Record<string, unknown> = {
    video_url: args.videoUrl,
    duration: args.addSeconds,
    mode: args.position,
  };
  if (args.prompt?.trim()) input.prompt = args.prompt.trim();

  return {
    endpointId: "fal-ai/ltx-2.3/extend-video",
    modelLabel: "LTX 2.3 Extend",
    modelFamily: "ltx-2.3-extend",
    estimatedCostUsdCents: args.addSeconds * 10,
    billingUnit: "second",
    billableUnits: args.addSeconds,
    resolution: `+${args.addSeconds}s at ${args.position}`,
    input,
  };
}

export function getModelLabel(modelId: string) {
  return (
    [...imageModelOptions, ...videoModelOptions].find((option) => option.id === modelId)?.label ??
    modelId
  );
}

function getSeedreamImageSize(aspectRatio: AspectRatio) {
  switch (aspectRatio) {
    case "1:1":
      return "square_hd";
    case "3:4":
      return "portrait_4_3";
    case "4:3":
      return "landscape_4_3";
    case "9:16":
      return "portrait_16_9";
    case "16:9":
      return "landscape_16_9";
    default:
      return "square_hd";
  }
}

export function prepareImageRequest(args: {
  modelId: ImageModelId;
  prompt: string;
  aspectRatio: AspectRatio;
  quality?: ImageQuality;
  referenceUrls: string[];
}) {
  const hasReferences = args.referenceUrls.length > 0;
  const toCents = (usd: number) => Math.round(usd * 100 * 1000) / 1000;

  if (args.modelId === "gpt-image-2.5-sunburst" || args.modelId === "gpt-image-2.5-flare") {
    const options = getImageQualityOptions(args.modelId);
    const quality = args.quality && options.includes(args.quality) ? args.quality : "medium";
    const sizeKey = args.aspectRatio === "1:1" ? "square" : "other";
    const outputUsd = gptImagePrices[sizeKey][quality];
    const usd = outputUsd + (hasReferences ? args.referenceUrls.length * GPT_IMAGE_REFERENCE_COST : 0);
    const variant = args.modelId === "gpt-image-2.5-sunburst" ? "sunburst" : "flare";
    const endpointId = `openai/gpt-image-2.5/${variant}/${hasReferences ? "edit" : "text-to-image"}`;
    const input: Record<string, unknown> = {
      prompt: args.prompt,
      image_size: getFalImageSize(args.aspectRatio),
      quality,
      num_images: 1,
      output_format: "png",
    };
    if (hasReferences) input.image_urls = args.referenceUrls;

    return {
      endpointId,
      modelLabel: getModelLabel(args.modelId),
      modelFamily: args.modelId,
      estimatedCostUsdCents: toCents(usd),
      billingUnit: "image",
      billableUnits: 1,
      resolution: quality,
      input,
    };
  }

  if (args.modelId === "wan-2.7" || args.modelId === "wan-2.7-pro") {
    const pro = args.modelId === "wan-2.7-pro";
    if (args.referenceUrls.length > 4) {
      throw new Error(`${pro ? "Wan 2.7 Pro" : "Wan 2.7"} accepts up to 4 reference images`);
    }
    const base = pro ? "fal-ai/wan/v2.7/pro" : "fal-ai/wan/v2.7";
    const input: Record<string, unknown> = {
      prompt: args.prompt,
      image_size: getFalImageSize(args.aspectRatio),
      num_images: 1,
      output_format: "png",
    };
    if (hasReferences) input.image_urls = args.referenceUrls;

    return {
      endpointId: `${base}/${hasReferences ? "edit" : "text-to-image"}`,
      modelLabel: pro ? "Wan 2.7 Pro" : "Wan 2.7",
      modelFamily: args.modelId,
      estimatedCostUsdCents: pro ? 7.5 : 3,
      billingUnit: "image",
      billableUnits: 1,
      resolution: getFalImageSize(args.aspectRatio),
      input,
    };
  }

  if (args.modelId === "nano-banana-2.1" || args.modelId === "nano-banana-3") {
    // Token-billed; about $0.040-0.041 per 1K image, plus ~$0.002 per input image.
    // fal returns the real charge (usage.cost) with the result; the sync route records that.
    const v3 = args.modelId === "nano-banana-3";
    const base = v3 ? "google/nano-banana-3" : "google/nano-banana-2.1";
    const input: Record<string, unknown> = {
      prompt: args.prompt,
      aspect_ratio: args.aspectRatio,
      resolution: "1K",
      num_images: 1,
      output_format: "png",
    };
    if (hasReferences) input.image_urls = args.referenceUrls;

    return {
      endpointId: hasReferences ? `${base}/edit` : base,
      modelLabel: v3 ? "Nano Banana 3" : "Nano Banana 2.1",
      modelFamily: args.modelId,
      estimatedCostUsdCents: toCents((v3 ? 0.0413 : 0.04) + args.referenceUrls.length * 0.002),
      billingUnit: "image",
      billableUnits: 1,
      resolution: "1K",
      input,
    };
  }

  if (args.modelId === "nano-banana") {
    return {
      endpointId: hasReferences
        ? "fal-ai/gemini-25-flash-image/edit"
        : "fal-ai/gemini-25-flash-image",
      modelLabel: "Nano Banana",
      modelFamily: args.modelId,
      estimatedCostUsdCents: 4,
      billingUnit: "image",
      billableUnits: 1,
      resolution: "adaptive",
      input: hasReferences
        ? {
            prompt: args.prompt,
            aspect_ratio: args.aspectRatio,
            image_urls: args.referenceUrls,
            output_format: "png",
            num_images: 1,
          }
        : {
            prompt: args.prompt,
            aspect_ratio: args.aspectRatio,
            output_format: "png",
            num_images: 1,
          },
    };
  }

  if (args.modelId === "nano-banana-pro") {
    return {
      endpointId: hasReferences
        ? "fal-ai/nano-banana-pro/edit"
        : "fal-ai/nano-banana-pro",
      modelLabel: "Nano Banana Pro",
      modelFamily: args.modelId,
      estimatedCostUsdCents: 15,
      billingUnit: "image",
      billableUnits: 1,
      resolution: "1K",
      input: hasReferences
        ? {
            prompt: args.prompt,
            aspect_ratio: args.aspectRatio,
            image_urls: args.referenceUrls,
            output_format: "png",
            resolution: "1K",
            num_images: 1,
          }
        : {
            prompt: args.prompt,
            aspect_ratio: args.aspectRatio,
            output_format: "png",
            resolution: "1K",
            num_images: 1,
          },
    };
  }

  return {
    endpointId: hasReferences
      ? "fal-ai/bytedance/seedream/v4/edit"
      : "fal-ai/bytedance/seedream/v4/text-to-image",
    modelLabel: "Seedream V4",
    modelFamily: args.modelId,
    estimatedCostUsdCents: 3,
    billingUnit: "image",
    billableUnits: 1,
    resolution: getSeedreamImageSize(args.aspectRatio),
    input: hasReferences
      ? {
          prompt: args.prompt,
          image_size: getSeedreamImageSize(args.aspectRatio),
          image_urls: args.referenceUrls,
          num_images: 1,
          max_images: 1,
          enable_safety_checker: true,
          enhance_prompt_mode: "standard",
        }
      : {
          prompt: args.prompt,
          image_size: getSeedreamImageSize(args.aspectRatio),
          num_images: 1,
          max_images: 1,
          enable_safety_checker: true,
          enhance_prompt_mode: "standard",
        },
  };
}

export function prepareVideoRequest(args: {
  modelId: VideoModelId;
  prompt: string;
  aspectRatio: "16:9" | "9:16";
  quality: "720p" | "1080p";
  duration: number;
  audio?: boolean;
  referenceUrls: string[];
  referenceVideos?: ReferenceVideo[];
  videoMode?: VideoReferenceMode;
}) {
  const hasReferences = args.referenceUrls.length > 0;
  const primaryReference = args.referenceUrls[0];
  const referenceVideos = args.referenceVideos ?? [];

  if (referenceVideos.length > 0) {
    const rules = getReferenceVideoRules(args.modelId);
    if (!rules) {
      throw new Error(`${getModelLabel(args.modelId)} doesn't accept reference videos`);
    }
    if (referenceVideos.length > rules.maxVideos) {
      throw new Error(`${getModelLabel(args.modelId)} accepts up to ${rules.maxVideos} reference video(s)`);
    }
    if (args.referenceUrls.length > rules.maxImagesWithVideo) {
      throw new Error(
        `${getModelLabel(args.modelId)} accepts up to ${rules.maxImagesWithVideo} images alongside a video`,
      );
    }
    const inputSeconds = referenceVideos.reduce((sum, v) => sum + v.seconds, 0);
    if (rules.minTotalSeconds && inputSeconds < rules.minTotalSeconds) {
      throw new Error(`Reference videos must be at least ${rules.minTotalSeconds}s in total`);
    }
    if (rules.maxTotalSeconds && inputSeconds > rules.maxTotalSeconds + 0.5) {
      throw new Error(`Reference videos can be at most ${rules.maxTotalSeconds}s in total`);
    }
    for (const video of referenceVideos) {
      if (rules.minSecondsEach && video.seconds < rules.minSecondsEach - 0.1) {
        throw new Error(`The reference video must be at least ${rules.minSecondsEach}s long`);
      }
      if (rules.maxSecondsEach && video.seconds > rules.maxSecondsEach + 0.5) {
        throw new Error(`The reference video can be at most ${rules.maxSecondsEach}s long`);
      }
    }

    if (args.modelId === "seedance-2") {
      if (![5, 10, 15].includes(args.duration)) {
        throw new Error("Seedance 2.0 is configured for 5s, 10s, or 15s clips here");
      }
      // With video input fal bills 0.6x per token, but the input video's seconds
      // count too: tokens scale with (input + output) duration.
      const centsPerSecond = args.quality === "1080p" ? 68.2 * 0.6 : 30.24 * 0.6;
      const input: Record<string, unknown> = {
        prompt: args.prompt,
        video_urls: referenceVideos.map((v) => v.url),
        duration: args.duration,
        resolution: args.quality,
        aspect_ratio: args.aspectRatio,
      };
      if (hasReferences) input.image_urls = args.referenceUrls;

      return {
        endpointId: "bytedance/seedance-2.0/reference-to-video",
        modelLabel: "Seedance 2.0",
        modelFamily: args.modelId,
        estimatedCostUsdCents:
          Math.round((args.duration + inputSeconds) * centsPerSecond * 100) / 100,
        billingUnit: "second",
        billableUnits: args.duration,
        resolution: `${args.quality} + video ref`,
        input,
      };
    }

    // Kling O1 / O1 Pro with a video: "reference" makes a new shot with the
    // video's motion and camera style; "edit" changes the video itself.
    const pro = args.modelId === "kling-o1-pro";
    const label = pro ? "Kling O1 Pro" : "Kling O1";
    const tier = pro ? "" : "standard/";
    const centsPerSecond = pro ? 16.8 : 12.6;
    const mode: VideoReferenceMode = args.videoMode === "edit" ? "edit" : "reference";
    const video = referenceVideos[0];

    if (mode === "edit") {
      // Output has the same length as the input video, and is billed on it.
      const seconds = Math.max(3, Math.min(10, Math.ceil(video.seconds)));
      const input: Record<string, unknown> = {
        prompt: args.prompt,
        video_url: video.url,
        keep_audio: true,
      };
      if (hasReferences) input.image_urls = args.referenceUrls;

      return {
        endpointId: `fal-ai/kling-video/o1/${tier}video-to-video/edit`,
        modelLabel: `${label} Edit`,
        modelFamily: args.modelId,
        estimatedCostUsdCents: Math.round(seconds * centsPerSecond * 100) / 100,
        billingUnit: "second",
        billableUnits: seconds,
        outputDurationSeconds: seconds,
        resolution: "video edit",
        input,
      };
    }

    if (![3, 5, 8, 10].includes(args.duration)) {
      throw new Error(`${label} is configured for 3s, 5s, 8s, or 10s clips here`);
    }
    const input: Record<string, unknown> = {
      prompt: args.prompt,
      video_url: video.url,
      duration: String(args.duration),
      aspect_ratio: args.aspectRatio,
      keep_audio: false,
    };
    if (hasReferences) input.image_urls = args.referenceUrls;

    return {
      endpointId: `fal-ai/kling-video/o1/${tier}video-to-video/reference`,
      modelLabel: label,
      modelFamily: args.modelId,
      estimatedCostUsdCents: Math.round(args.duration * centsPerSecond * 100) / 100,
      billingUnit: "second",
      billableUnits: args.duration,
      resolution: "video ref",
      input,
    };
  }

  if (args.modelId === "wan-2.2") {
    if (![5, 10].includes(args.duration)) {
      throw new Error("Wan 2.2 is configured for 5s or 10s clips here");
    }
    // Wan sets length in frames; fal bills "video seconds" counted at 16 fps.
    const numFrames = args.duration === 10 ? 161 : 81;
    const billedSeconds = numFrames / 16;
    const input: Record<string, unknown> = {
      prompt: args.prompt,
      num_frames: numFrames,
      frames_per_second: 16,
      resolution: "720p",
      aspect_ratio: args.aspectRatio,
    };
    if (hasReferences) input.image_url = primaryReference;

    return {
      endpointId: hasReferences
        ? "fal-ai/wan/v2.2-a14b/image-to-video"
        : "fal-ai/wan/v2.2-a14b/text-to-video",
      modelLabel: "Wan 2.2",
      modelFamily: args.modelId,
      estimatedCostUsdCents: Math.round(billedSeconds * 8 * 100) / 100,
      billingUnit: "second",
      billableUnits: args.duration,
      resolution: "720p",
      input,
    };
  }

  if (args.modelId === "kling-o1" || args.modelId === "kling-o1-pro") {
    const pro = args.modelId === "kling-o1-pro";
    const label = pro ? "Kling O1 Pro" : "Kling O1";
    if (!hasReferences) {
      throw new Error(`${label} needs at least one reference image or video`);
    }
    if (![3, 5, 8, 10].includes(args.duration)) {
      throw new Error(`${label} is configured for 3s, 5s, 8s, or 10s clips here`);
    }
    if (args.referenceUrls.length > 7) {
      throw new Error(`${label} accepts up to 7 reference images`);
    }
    const tier = pro ? "" : "standard/";
    // One image = first frame; several = reference images the prompt can mention as @Image1, @Image2, ...
    const multiReference = args.referenceUrls.length > 1;

    return {
      endpointId: multiReference
        ? `fal-ai/kling-video/o1/${tier}reference-to-video`
        : `fal-ai/kling-video/o1/${tier}image-to-video`,
      modelLabel: label,
      modelFamily: args.modelId,
      estimatedCostUsdCents: Math.round(args.duration * (pro ? 11.2 : 8.4) * 100) / 100,
      billingUnit: "second",
      billableUnits: args.duration,
      resolution: pro ? "1080p" : "720p",
      input: multiReference
        ? {
            prompt: args.prompt,
            image_urls: args.referenceUrls,
            duration: String(args.duration),
            aspect_ratio: args.aspectRatio,
          }
        : {
            prompt: args.prompt,
            start_image_url: primaryReference,
            duration: String(args.duration),
          },
    };
  }

  if (args.modelId === "kling-3" || args.modelId === "kling-3-pro") {
    const pro = args.modelId === "kling-3-pro";
    const label = pro ? "Kling 3.0 Pro" : "Kling 3.0";
    if (![3, 5, 10, 15].includes(args.duration)) {
      throw new Error(`${label} is configured for 3s, 5s, 10s, or 15s clips here`);
    }
    const audio = Boolean(args.audio);
    const centsPerSecond = pro ? (audio ? 16.8 : 11.2) : audio ? 12.6 : 8.4;
    const tier = pro ? "pro" : "standard";
    const input: Record<string, unknown> = {
      prompt: args.prompt,
      duration: String(args.duration),
      generate_audio: audio,
    };
    // With a start image, Kling takes the aspect ratio from the image.
    if (hasReferences) input.start_image_url = primaryReference;
    else input.aspect_ratio = args.aspectRatio;

    return {
      endpointId: `fal-ai/kling-video/v3/${tier}/${hasReferences ? "image-to-video" : "text-to-video"}`,
      modelLabel: label,
      modelFamily: args.modelId,
      estimatedCostUsdCents: Math.round(args.duration * centsPerSecond * 100) / 100,
      billingUnit: "second",
      billableUnits: args.duration,
      resolution: audio ? `${pro ? "1080p" : "720p"} + audio` : pro ? "1080p" : "720p",
      input,
    };
  }

  if (args.modelId === "veo-3") {
    if (![4, 6, 8].includes(args.duration)) {
      throw new Error("Veo 3 is configured for 4s, 6s, or 8s clips here");
    }

    return {
      endpointId: "fal-ai/veo3",
      modelLabel: "Veo 3",
      modelFamily: args.modelId,
      estimatedCostUsdCents: args.duration * 40,
      billingUnit: "second",
      billableUnits: args.duration,
      resolution: "720p",
      input: {
        prompt: args.prompt,
        duration: `${args.duration}s`,
        aspect_ratio: args.aspectRatio,
      },
    };
  }

  if (args.modelId === "seedance-2") {
    if (![5, 10, 15].includes(args.duration)) {
      throw new Error("Seedance 2.0 is configured for 5s, 10s, or 15s clips here");
    }

    const costPerSecond = args.quality === "1080p" ? 68 : 30;

    const multiReference = args.referenceUrls.length > 1;
    const endpointId = !hasReferences
      ? "bytedance/seedance-2.0/text-to-video"
      : multiReference
        ? "bytedance/seedance-2.0/reference-to-video"
        : "bytedance/seedance-2.0/image-to-video";

    return {
      endpointId,
      modelLabel: "Seedance 2.0",
      modelFamily: args.modelId,
      estimatedCostUsdCents: args.duration * costPerSecond,
      billingUnit: "second",
      billableUnits: args.duration,
      resolution: args.quality,
      input: multiReference
        ? {
            prompt: args.prompt,
            image_urls: args.referenceUrls,
            duration: args.duration,
            resolution: args.quality,
            aspect_ratio: args.aspectRatio,
          }
        : hasReferences
          ? {
              prompt: args.prompt,
              image_url: primaryReference,
              duration: args.duration,
              resolution: args.quality,
              aspect_ratio: args.aspectRatio,
            }
          : {
              prompt: args.prompt,
              duration: args.duration,
              resolution: args.quality,
              aspect_ratio: args.aspectRatio,
            },
    };
  }

  if (![6, 8, 12, 16, 20].includes(args.duration)) {
    throw new Error("LTX 2.3 Fast is configured for 6s, 8s, 12s, 16s, or 20s clips here");
  }

  return {
    endpointId: hasReferences
      ? "fal-ai/ltx-2.3/image-to-video/fast"
      : "fal-ai/ltx-2.3/text-to-video/fast",
    modelLabel: "LTX 2.3 Fast",
    modelFamily: args.modelId,
    estimatedCostUsdCents: args.duration * 6,
    billingUnit: "second",
    billableUnits: args.duration,
    resolution: "1080p",
    input: hasReferences
      ? {
          prompt: args.prompt,
          image_url: primaryReference,
          duration: args.duration,
          resolution: "1080p",
          aspect_ratio: args.aspectRatio,
          fps: 25,
          generate_audio: true,
        }
      : {
          prompt: args.prompt,
          duration: args.duration,
          resolution: "1080p",
          aspect_ratio: args.aspectRatio,
          fps: 25,
          generate_audio: true,
        },
  };
}
