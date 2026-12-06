import { ExploreSelection } from "../explore/ExploreSelection";
import { ServiceArrow } from "../components/ui/ServiceArrow";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, MoveUpRight } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { Brand } from "../components/ui/Brand";
import { Showcase } from "../components/Showcase";
import {
  CollageAssembly,
  CollageEditor,
  CollageFinal,
  CollageHero,
} from "./HomeCollage";
import { useHomeMotion } from "./useHomeMotion";
import "../styles/home-collage.css";

export function Home() {
  const home = useRef<HTMLDivElement>(null);
  useHomeMotion(home);
  const { session } = useAuth();
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (!menu) return;
    document.querySelector<HTMLAnchorElement>("#home-navigation a")?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        document.querySelector<HTMLButtonElement>(".raw-menu-button")?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [menu]);
  return (
    <div className="raw-home home-page collage-home" ref={home}>
      <a className="skip-link" href="#home-main">
        К содержимому
      </a>
      <header className="raw-nav">
        <Brand />
        <span className="raw-edition">ISSUE 001 / XEROX RIOT</span>
        <button
          className="raw-menu-button"
          aria-label={menu ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={menu}
          aria-controls="home-navigation"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav
          id="home-navigation"
          className={menu ? "is-open" : ""}
          aria-label="Основная навигация"
        >
          <Link to="/explore">
            Смотреть ZIN <ServiceArrow />
          </Link>
          <a href="#playground" onClick={() => setMenu(false)}>
            Попробовать
          </a>
          <Link to="/dashboard">{session ? "Мой аккаунт" : "Войти"}</Link>
        </nav>
      </header>
      <main id="home-main" tabIndex={-1}>
        <CollageHero />
        <CollageAssembly />
        <CollageEditor />
        <section
          className="raw-playground"
          id="playground"
          aria-labelledby="product-title"
        >
          <div className="raw-section-heading">
            <span className="eyebrow">ПОПРОБУЙТЕ РУКАМИ</span>
            <h2 id="product-title">
              НЕ СМОТРИ.
              <br />
              <em>ДВИГАЙ.</em>
            </h2>
            <p>
              Выберите блок, потяните за ручку или измените размер. Песочница
              работает с отдельной копией страницы.
            </p>
          </div>
          <div className="raw-demo">
            <span className="raw-demo-caption">
              ЖИВОЙ ПРИМЕР / 8 ТИПОВ БЛОКОВ
            </span>
            <Showcase />
            <Link to="/editor">
              Открыть свой редактор <MoveUpRight size={18} />
            </Link>
          </div>
        </section>
        <div className="collage-gallery" id="home-gallery">
          <ExploreSelection />
        </div>
        <CollageFinal />
      </main>
      <footer className="raw-footer">
        <Brand />
        <p>
          НЕЗАВИСИМЫЙ ИНСТРУМЕНТ.
          <br />
          ДЛЯ ТЕХ, КТО ДЕЛАЕТ ПО-СВОЕМУ.
        </p>
        <nav aria-label="Ссылки в подвале">
          <Link to="/explore">Галерея</Link>
          <Link to="/preview">
            Мой предпросмотр <ServiceArrow />
          </Link>
        </nav>
        <span>
          BUILT WITH ZIN
          <br />© 2026
        </span>
      </footer>
    </div>
  );
}
