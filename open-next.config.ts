import { defineCloudflareConfig } from "@opennextjs/cloudflare/config";

// This app has no ISR / revalidation (all pages are static or dynamic),
// so no incremental cache backend is required.
//
// If you later add ISR, switch to the R2 incremental cache:
//   import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
//   export default defineCloudflareConfig({ incrementalCache: r2IncrementalCache });
// and add an R2 bucket binding (NEXT_INC_CACHE_R2_BUCKET) to wrangler.jsonc.
export default defineCloudflareConfig({});
