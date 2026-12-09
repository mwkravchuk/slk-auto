import { bindings, defineConfig, defineWorker, type InferEnv } from "cf/config";

function optionalText(value: string | undefined) {
  return value ? bindings.text(value) : undefined;
}

function createWorker(isPreview: boolean) {
  const emailMode = process.env.SLK_EMAIL_MODE || "disabled";

  return defineWorker({
    name: process.env.SLK_WORKER_NAME || "slk-auto",
    entrypoint: "./worker.ts",
    compatibilityDate: "2026-12-08",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/api/*", "/_vinext/static-cache/*"],
    },
    observability: {
      enabled: true,
      redactQueryString: true,
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
    env: {
      ASSETS: bindings.assets(),
      SLK_DEPLOYMENT_ENV: bindings.text(isPreview ? "preview" : process.env.SLK_DEPLOYMENT_ENV || "preview"),
      SLK_EMAIL_MODE: bindings.text(isPreview && emailMode !== "test" ? "disabled" : emailMode),
      SLK_QUOTE_FROM_EMAIL: optionalText(process.env.SLK_QUOTE_FROM_EMAIL),
      SLK_TEST_EMAIL: optionalText(process.env.SLK_TEST_EMAIL),
      SLK_QUOTE_TO_EMAIL: isPreview ? undefined : optionalText(process.env.SLK_QUOTE_TO_EMAIL),
      TURNSTILE_EXPECTED_HOSTNAME: optionalText(process.env.TURNSTILE_EXPECTED_HOSTNAME),
      QUOTE_RATE_LIMITER: bindings.rateLimit({
        namespace: isPreview ? "72522002" : "72522001",
        simple: { limit: 10, period: 60 },
      }),
    },
  });
}

export type WorkerEnv = InferEnv<ReturnType<typeof createWorker>>;

export default defineConfig(({ isPreview }) => ({ worker: createWorker(isPreview) }));
