import type { ServicePriceId } from "@/lib/pricingData";

const SUPABASE_SERVICE_IMAGE_BUCKET = "service_image";
const FALLBACK_SERVICE_IMAGE = "/logo.png";

interface ServiceImageAsset {
  file: string;
  version: string;
}

const SERVICE_IMAGE_ASSETS: Record<ServicePriceId, ServiceImageAsset> = {
  "basic-service": { file: "general_service.png", version: "6b2ff690" },
  "service-engine-oil": { file: "engine_oil_img.png", version: "6dffe45b" },
  diagnosis: { file: "book_mechanic_img.png", version: "ee014448" },
  "jump-start": { file: "jump_start_img.png", version: "271e9b21" },
  puncture: { file: "puncture_img.png", version: "b34960f4" },
  "running-repair": { file: "fixwheel_service_img.png", version: "f831722f" },
  "engine-half": { file: "half_emgine_img.png", version: "eb937ffd" },
  "engine-full": { file: "full_engine_img.png", version: "59e86e2a" },
  "carburetor-cleaning": { file: "carborater_img.png", version: "b23e591f" },
  "obd-inspection": { file: "obd_scanner_img.png", version: "f94f91b9" },
  "battery-replacement": { file: "battery_replc_img.png", version: "f79cb7fc" },
  "disc-replacement": { file: "disc_replc_img.png", version: "a1045ca8" },
  "chain-sprocket": { file: "chain_replc_img.png", version: "bfc0fd75" },
  "pick-drop": { file: "pick_drop_img.png", version: "79aa7238" },
  "ev-service": { file: "fixwheel_service_img.png", version: "f831722f" },
};

export function getServiceImageUrl(serviceId: ServicePriceId): string {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");

  if (!supabaseUrl) return FALLBACK_SERVICE_IMAGE;

  const asset = SERVICE_IMAGE_ASSETS[serviceId];

  return `${supabaseUrl}/storage/v1/object/public/${SUPABASE_SERVICE_IMAGE_BUCKET}/${asset.file}?v=${asset.version}`;
}

