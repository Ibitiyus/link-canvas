const ORIGIN = "https://zinpages.ru";
const PUBLIC_PATHS = new Set(["/", "/templates", "/explore"]);
const COUNTER = 115010664;
const DISABLED = "disableYaCounter115010664";
export const CONSENT_KEY = "zin.analytics.consent";
export const CONSENT_MAX_AGE = 180 * 24 * 60 * 60 * 1000;

type Choice = "allow" | "deny";
export type Consent = { choice: Choice; version: string; until: number };
type CounterWindow = Window & {
  ym?: (...args: unknown[]) => void;
  [DISABLED]?: boolean;
};

export function publicPath(path: string) {
  const clean = path.replace(/\/+$/, "") || "/";
  return PUBLIC_PATHS.has(clean) ? clean : null;
}

export function analyticsConfig(env: Record<string, unknown>, origin: string) {
  const version = env.VITE_ZIN_METRIKA_POLICY_VERSION;
  const notice = env.VITE_ZIN_METRIKA_NOTICE_PATH;
  const localTest = env.DEV === true && env.MODE === "metrika-test" &&
    origin === "http://127.0.0.1:5180";
  if (
    env.VITE_ZIN_METRIKA_ENABLED !== "true" || (!localTest && origin !== ORIGIN) ||
    typeof version !== "string" || !/^\d{4}-\d{2}-\d{2}(?:-\d+)?$/.test(version) ||
    typeof notice !== "string" || !/^\/privacy(?:\/[a-z0-9-]+)*(?:\.html)?\/?$/.test(notice)
  ) return null;
  return { version, notice };
}

export function readConsent(raw: string | null, version: string, now = Date.now()): Consent | null {
  try {
    const data = JSON.parse(raw ?? "null");
    if (!data || data.version !== version ||
      (data.choice !== "allow" && data.choice !== "deny") ||
      !Number.isSafeInteger(data.until) || data.until <= now || data.until > now + CONSENT_MAX_AGE
    ) return null;
    return data;
  } catch {
    return null;
  }
}

export function referrerOrigin(raw: string, currentOrigin: string) {
  try {
    const {protocol, origin} = new URL(raw);
    return (protocol === "http:" || protocol === "https:") && origin !== currentOrigin
      ? origin + "/" : "";
  } catch {
    return "";
  }
}

// No tag, queue, pixel, or preconnect is created here until update receives an
// eligible route and an explicit, current opt-in. Never use raw URLs as hits.
export function makeMetrika(w: CounterWindow, doc: Document) {
  let allowedPath: string | null = null;
  let tag: HTMLScriptElement | undefined;
  let initialized = false;
  let last: string | null = null;

  function send() {
    // When the script loads asynchronously, check the actual current route again.
    if (!allowedPath || w[DISABLED] || !w.ym || publicPath(w.location.pathname) !== allowedPath) return;
    if (!initialized) {
      w.ym(COUNTER, "init", {
        defer: true, accurateTrackBounce: false, clickmap: false,
        disableYtm: true, ecommerce: false, trackHash: false,
        trackLinks: false, webvisor: false,
      });
      initialized = true;
    }
    if (last === allowedPath) return;
    const referer = last ? ORIGIN + last : referrerOrigin(doc.referrer, w.location.origin);
    w.ym(COUNTER, "hit", ORIGIN + allowedPath, { referer, title: "" });
    last = allowedPath;
  }

  return {
    stop() {
      allowedPath = null;
      last = null;
      w[DISABLED] = true;
      if (initialized) w.ym?.(COUNTER, "destruct");
      initialized = false;
      if (!w.ym && tag) {
        tag.remove();
        tag = undefined;
      }
    },
    update(path: string) {
      allowedPath = publicPath(path);
      if (!allowedPath) return;
      w[DISABLED] = false;
      if (w.ym) return send();
      if (tag) return;
      const script = doc.createElement("script");
      tag = script;
      script.async = true;
      script.referrerPolicy = "no-referrer";
      script.src = "https://mc.yandex.ru/metrika/tag.js?id=" + COUNTER;
      script.onload = () => {
        if (tag === script) send();
      };
      script.onerror = () => {
        if (tag !== script) return;
        script.remove();
        tag = undefined;
      };
      doc.head.append(script);
    },
  };
}
