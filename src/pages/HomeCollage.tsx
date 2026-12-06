import {
  ArrowDown,
  ArrowUpRight,
  Expand,
  Layers,
  MousePointer2,
  Play,
  RotateCw,
  ScanLine,
} from "lucide-react";
import { Link } from "react-router-dom";

const art = import.meta.env.BASE_URL;
const tape = "CUT / PASTE / PUBLISH  /  YOUR PAGE / YOUR RULES";

function Letters({ text }: { text: string }) {
  return Array.from(text, (letter, index) => (
    <i className="collage-letter" key={index}>
      {letter}
    </i>
  ));
}

function CreateLink({ final = false }: { final?: boolean }) {
  return (
    <Link
      className="collage-button collage-button-red"
      to="/editor"
      aria-label={final ? "Собери свой ZIN" : "Создать ZIN"}
    >
      Создать ZIN <ArrowUpRight aria-hidden="true" size={19} />
    </Link>
  );
}

export function CollageHero() {
  return (
    <section className="collage-flight" aria-labelledby="manifest-title">
      <div className="collage-pin collage-opening">
        <div className="collage-registration" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="riot-hero">
          <div className="riot-hero-copy">
            <div className="collage-kicker">
              <span>01</span> МАНИФЕСТ / XEROX RIOT
            </div>
            <h1
              className="riot-headline"
              id="manifest-title"
              aria-label="САЙТ НЕ ОБЯЗАН БЫТЬ НОРМАЛЬНЫМ."
            >
              <span>
                <strong>
                  <Letters text="САЙТ" />
                </strong>{" "}
                <b>
                  <Letters text="НЕ" />
                </b>
              </span>
              <span>
                <Letters text="ОБЯЗАН" />
              </span>
              <span>
                <Letters text="БЫТЬ" />
              </span>
              <span className="collage-last-line">
                <b>
                  <Letters text="НОРМАЛЬ" />
                </b>
              </span>
              <span className="collage-last-line">
                <b>
                  <Letters text="НЫМ." />
                </b>
              </span>
            </h1>
            <p className="collage-intro">
              ZIN — визуальный редактор персональных страниц. Смешивай фото,
              текст и звук прямо на полотне.
            </p>
            <div className="raw-actions">
              <CreateLink />
              <Link className="collage-button" to="/explore">
                Смотреть ZIN <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <p className="collage-note">Можно начать без регистрации.</p>
          </div>
          <div className="riot-collage" aria-hidden="true">
            <div className="collage-camera">
              <div
                className="collage-sheet collage-sheet-back"
                data-flight-layer
              >
                <span>
                  НЕЗАВИСИМАЯ
                  <br />
                  КУЛЬТУРА
                  <br />
                  ИНТЕРНЕТА.
                </span>
              </div>
              <div
                className="collage-sheet collage-sheet-photo"
                data-flight-layer
              >
                <img src={art + "templates/v1/architecture.webp"} alt="" />
              </div>
              <div
                className="collage-sheet collage-sheet-poster"
                data-flight-layer
              >
                <img src={art + "demo/poster.svg"} alt="" />
              </div>
              <div
                className="collage-sheet collage-sheet-signal"
                data-flight-layer
              >
                <img src={art + "demo/signal-still.svg"} alt="" />
              </div>
              <div
                className="collage-sheet collage-sheet-star"
                data-flight-layer
              />
              <div
                className="collage-sheet collage-sheet-stamp"
                data-flight-layer
              >
                БУДЬ
                <br />
                СОБОЙ <ArrowUpRight aria-hidden="true" />
              </div>
              <div
                className="collage-sheet collage-sheet-barcode"
                data-flight-layer
              >
                <i />
                ZIN / 001
              </div>
            </div>
          </div>
        </div>
        <div className="collage-portal" aria-hidden="true">
          <img src={art + "demo/light-xerox.webp"} alt="" />
        </div>
        <div className="collage-depth">
          <p className="collage-kicker">
            <span>02</span> ПОГРУЖЕНИЕ
          </p>
          <h2 aria-label="Под бумагой.">
            ПОД
            <br />
            <em>БУМАГОЙ.</em>
          </h2>
          <p>У страницы есть глубина. Ныряй между слоями.</p>
        </div>
        <div className="collage-paper-tear" aria-hidden="true" />
        <a className="collage-scroll" href="#assembly">
          <ArrowDown size={16} aria-hidden="true" /> К сборке страницы
        </a>
      </div>
    </section>
  );
}

export function CollageAssembly() {
  return (
    <section
      className="collage-assembly"
      id="assembly"
      aria-labelledby="assembly-title"
    >
      <div className="collage-pin collage-assembly-stage">
        <div className="collage-scene-copy">
          <p className="collage-kicker">
            <span>03</span> СБОРКА СТРАНИЦЫ
          </p>
          <h2 id="assembly-title">
            СОБЕРИ.
            <br />
            <em>РАЗБЕРИ.</em>
          </h2>
          <p>
            Начни по сетке. Освободи блоки, накладывай их друг на друга и собери
            страницу со своим ритмом.
          </p>
        </div>
        <div className="collage-board" aria-hidden="true">
          <div className="collage-board-grid" />
          <div className="collage-assembly-cursor">
            <MousePointer2 size={26} />
          </div>
          <div className="collage-block collage-block-text">
            <small>ТЕКСТ / 01</small>
            <strong>
              МОЯ
              <br />
              ЧАСТОТА.
            </strong>
          </div>
          <div className="collage-block collage-block-photo">
            <img loading="lazy" src={art + "templates/v1/light.webp"} alt="" />
            <small>ФОТО / 02</small>
          </div>
          <div className="collage-block collage-block-gif">
            <picture>
              <source
                media="(prefers-reduced-motion: reduce), (max-width: 899px), (pointer: coarse)"
                srcSet={art + "demo/signal-still.svg"}
              />
              <img loading="lazy" src={art + "demo/signal.gif"} alt="" />
            </picture>
          </div>
          <div className="collage-block collage-block-music">
            <Play size={22} /> <i /> <small>ЗВУК / 04</small>
          </div>
          <div className="collage-block collage-block-link">
            МОИ ССЫЛКИ <ArrowUpRight size={20} />
          </div>
          <div className="collage-block collage-block-mark" />
        </div>
      </div>
    </section>
  );
}

const operations = [
  [MousePointer2, "Перемещение"],
  [Expand, "Размер"],
  [RotateCw, "Поворот"],
  [Layers, "Слои"],
  [ScanLine, "Эффекты"],
] as const;

export function CollageEditor() {
  return (
    <section className="collage-editor" aria-labelledby="editor-scene-title">
      <div className="collage-pin collage-editor-stage">
        <div className="collage-scene-copy">
          <p className="collage-kicker">
            <span>04</span> ВНУТРИ РЕДАКТОРА
          </p>
          <h2 id="editor-scene-title">
            ДВИГАЙ.
            <br />
            <em>ВРАЩАЙ.</em>
          </h2>
          <ul className="collage-operations">
            {operations.map(([Icon, label]) => (
              <li key={label} data-operation={label}>
                <Icon size={16} aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
          <a className="collage-button" href="#playground">
            К песочнице <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="collage-editor-art" aria-hidden="true">
          <div className="collage-editor-plane">
            <span>ПОЛОТНО / ZIN_</span>
          </div>
          <div className="collage-editor-layer collage-editor-back">
            <img
              loading="lazy"
              src={art + "templates/v1/architecture.webp"}
              alt=""
            />
          </div>
          <div className="collage-editor-layer collage-editor-mid">
            <img loading="lazy" src={art + "demo/poster.svg"} alt="" />
          </div>
          <div className="collage-editor-layer collage-editor-front">
            <b>
              МОЯ
              <br />
              ЧАСТОТА.
            </b>
          </div>
          <div className="collage-editor-guide" />
          <div className="collage-editor-scan" />
          <div className="collage-editor-selection">
            <i />
            <i />
            <i />
            <i />
            <MousePointer2 size={26} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CollageFinal() {
  return (
    <section className="collage-finale" aria-labelledby="final-title">
      <div className="collage-pin collage-end">
        <div className="collage-tape" aria-hidden="true">
          {Array.from({ length: 5 }, (_, index) => (
            <span key={index}>{tape} / </span>
          ))}
        </div>
        <p className="collage-kicker">
          <span>06</span> ТВОЯ СТРАНИЦА
        </p>
        <div className="collage-final-debris" aria-hidden="true">
          {[
            "templates/v1/light.webp",
            "demo/poster.svg",
            "demo/signal-still.svg",
            "templates/v1/architecture.webp",
          ].map((src) => (
            <img key={src} loading="lazy" src={art + src} alt="" />
          ))}
        </div>
        <div className="collage-wordmark" aria-label="ZIN" role="img">
          {["Z", "I", "N", "_"].map((letter) => (
            <span key={letter} aria-hidden="true">
              {letter}
            </span>
          ))}
        </div>
        <div className="collage-final-copy">
          <h2 id="final-title">СОБЕРИ СВОЁ МЕСТО В ИНТЕРНЕТЕ.</h2>
          <CreateLink final />
        </div>
      </div>
    </section>
  );
}
