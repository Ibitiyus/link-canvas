import { Link } from "react-router-dom";
import { Brand } from "../components/ui/Brand";
import { AuthPage } from "./AuthPage";

export function parseDemoUrl(raw: string | undefined) {
  if (!raw?.trim()) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || !/^[a-z0-9-]+(?:\.[a-z0-9-]+)?\.apigw\.yandexcloud\.net$/.test(url.hostname)
      || url.username || url.password || url.port || url.search || url.hash || url.pathname !== "/") return null;
    return url.origin + "/";
  } catch {
    return null;
  }
}

export function DemoRegistration() {
  const raw = import.meta.env.VITE_ZIN_DEMO_URL as string | undefined;
  if (!raw?.trim()) return <AuthPage mode="register" />;
  const url = parseDemoUrl(raw);
  return (
    <main className="account-page riot-auth">
      <header><Brand /></header>
      <section className="auth-card" aria-labelledby="demo-registration">
        <p className="eyebrow">ДЕМОНСТРАЦИЯ ZIN</p>
        <h1 id="demo-registration">Создать демо-профиль</h1>
        <p>Первый вход через Яндекс ID создаёт отдельный профиль. Для этого нужен код приглашения.</p>
        <p>Старые аккаунты, облачные черновики и публикации в демо недоступны.</p>
        {url ? <p><a href={url}>Продолжить с Яндекс ID</a></p> : <p role="status">Демо временно недоступно.</p>}
        <div className="auth-links"><Link to="/login">Войти в существующий аккаунт</Link><Link to="/editor">Открыть редактор</Link></div>
      </section>
    </main>
  );
}
