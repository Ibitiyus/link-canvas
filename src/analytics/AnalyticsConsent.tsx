import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { analyticsConfig, CONSENT_KEY, CONSENT_MAX_AGE, makeMetrika, publicPath, readConsent } from "./metrika";
import type { Consent } from "./metrika";
import "./analytics.css";

export function AnalyticsConsent() {
  const config = analyticsConfig(import.meta.env, window.location.origin);
  return config ? <EnabledConsent {...config} /> : null;
}

function readStored(version: string) {
  try {
    return readConsent(localStorage.getItem(CONSENT_KEY), version);
  } catch {
    return null;
  }
}

function EnabledConsent({ version, notice }: { version: string; notice: string }) {
  const { pathname } = useLocation();
  const path = publicPath(pathname);
  const [consent, setConsent] = useState<Consent | null>(() => readStored(version));
  const [editing, setEditing] = useState(false);
  const runtime = useRef<ReturnType<typeof makeMetrika> | null>(null);
  const privacyButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const counter = makeMetrika(window, document);
    runtime.current = counter;
    return () => { counter.stop(); runtime.current = null; };
  }, []);

  useLayoutEffect(() => {
    if (path && consent?.choice === "allow" && consent.until > Date.now()) {
      runtime.current?.update(path);
    } else {
      runtime.current?.stop();
    }
  }, [path, consent]);

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === CONSENT_KEY || event.key === null) {
        setConsent(readStored(version));
      }
    }
    window.addEventListener("storage", sync);
    const timer = consent ? window.setInterval(
      () => setConsent((current) => current && current.until <= Date.now() ? null : current),
      Math.min(60_000, Math.max(1, consent.until - Date.now())),
    ) : undefined;
    return () => {
      window.removeEventListener("storage", sync);
      window.clearInterval(timer);
    };
  }, [consent, version]);

  function pick(choice: Consent["choice"]) {
    if (choice === "deny") runtime.current?.stop();
    const next = { choice, version, until: Date.now() + CONSENT_MAX_AGE };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(next));
    } catch { /* The preference still applies inside this tab. */ }
    setConsent(next);
    setEditing(false);
    if (editing) privacyButton.current?.focus();
  }

  if (!path) return null;
  const showChoice = !consent || editing;
  return (
    <aside className="zin-analytics" aria-label="Настройки аналитики">
      {showChoice && (
        <section className="zin-analytics__panel" id="zin-analytics-options" aria-labelledby="zin-analytics-title">
          <h2 id="zin-analytics-title">Статистика посещений</h2>
          <p>Если разрешить, Яндекс Метрика будет считать просмотры главной, шаблонов и галереи. Она может использовать cookie. Вебвизор выключен. Без аналитики сайт работает так же.</p>
          <a href={notice}>О конфиденциальности</a>
          <div className="zin-analytics__actions">
            <button type="button" onClick={() => pick("deny")}>Не разрешать</button>
            <button type="button" onClick={() => pick("allow")}>Разрешить аналитику</button>
          </div>
        </section>
      )}
      <button ref={privacyButton} type="button" className="zin-analytics__settings"
        aria-expanded={showChoice} aria-controls={showChoice ? "zin-analytics-options" : undefined}
        onClick={() => setEditing(!editing)} hidden={!consent}>
        Настройки аналитики
      </button>
    </aside>
  );
}
