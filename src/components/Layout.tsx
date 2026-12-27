import { useEffect, useState, type ReactNode } from "react";
import { CATCH, COMPANY, NAV, OPEN_FOR, PLACE, PRICE, STATUS, STATUS_LINE } from "../content";
import { PRIVACY_PATH, TERMS_PATH } from "../legal";
import type { PageId } from "../types";
import { BrandMark } from "./BrandMark";
import { VoiceFormLink } from "./VoiceFormLink";

export function Layout({
  page,
  hash,
  children,
}: {
  page: PageId;
  hash: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [page, hash]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (id: string) => {
    if (id === "voices") return hash.replace(/^#\/?/, "") === "voices";
    if (id === "home") return page === "home" && hash.replace(/^#\/?/, "") !== "voices";
    return page === id;
  };

  return (
    <div className={page === "studio" ? "studio-page" : undefined}>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById("main");
          if (!main) return;
          main.focus();
          main.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      >
        本文へ進む
      </a>
      <header className="site-header no-print">
        <div className="wrap header-inner">
          <a className="logo" href="#/" aria-label="フカラボのホーム">
            <span className="logo-mark" aria-hidden="true">
              <BrandMark variant="light" />
            </span>
            <span>
              <strong>フカラボ</strong>
              <small>{STATUS}</small>
            </span>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "閉じる" : "メニュー"}
          </button>
          <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label="主要">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} aria-current={current(item.id) ? "page" : undefined} data-testid={`nav-${item.id}`}>
                {item.label}
              </a>
            ))}
            <a className="nav-cta" href="#/contact" data-testid="nav-consult">
              相談する
            </a>
          </nav>
        </div>
      </header>
      {page !== "home" ? (
        <p className="axis-bar no-print">
          <strong>{CATCH}</strong>
          <span>
            {STATUS_LINE}・{PLACE}
          </span>
        </p>
      ) : null}
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer no-print">
        <div className="wrap footer-grid">
          <div>
            <p className="footer-brand">
              <BrandMark variant="dark" className="footer-mark" />
              フカラボ
            </p>
            <p>
              {COMPANY}
              <br />
              {STATUS}
              <br />
              {OPEN_FOR}
              <br />
              {PLACE}
            </p>
          </div>
          <div>
            <p>料金は{PRICE}。</p>
            <p>お客さまの声の欄は、掲載イメージ（サンプル）です。実在の発言ではありません。</p>
          </div>
          <div className="footer-links">
            <VoiceFormLink testId="footer-voice" />
            <a href="#/contact">相談する</a>
            {NAV.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
            <a href={PRIVACY_PATH} data-testid="footer-privacy">
              プライバシーポリシー
            </a>
            <a href={TERMS_PATH} data-testid="footer-terms">
              利用規約
            </a>
            <a href="https://fukalabo-en-preview.pages.dev/" lang="en" hrefLang="en">
              English
            </a>
          </div>
        </div>
        <p className="wrap copyright">© 2026 {COMPANY}</p>
      </footer>
    </div>
  );
}
