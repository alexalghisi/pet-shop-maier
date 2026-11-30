import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

const STORE_SECRETS = ["SUPABASE_SERVICE_ROLE_KEY"] as const;

type SecretBinding = { get: () => Promise<string> };

let storeSecretsPromise: Promise<void> | undefined;

function isSecretBinding(value: unknown): value is SecretBinding {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { get?: unknown }).get === "function"
  );
}

async function loadStoreSecrets(env: unknown): Promise<void> {
  const bindings = (env ?? (globalThis as { __env__?: unknown }).__env__ ?? {}) as Record<
    string,
    unknown
  >;
  let complete = true;
  await Promise.all(
    STORE_SECRETS.map(async (name) => {
      if (process.env[name]) return;
      const binding = bindings[name];
      try {
        if (typeof binding === "string") process.env[name] = binding;
        else if (isSecretBinding(binding)) process.env[name] = await binding.get();
      } catch (error) {
        console.error(error);
      }
      if (!process.env[name]) complete = false;
    }),
  );
  if (!complete) storeSecretsPromise = undefined;
}

function ensureStoreSecrets(env: unknown): Promise<void> {
  storeSecretsPromise ??= loadStoreSecrets(env);
  return storeSecretsPromise;
}

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      await ensureStoreSecrets(env);
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
