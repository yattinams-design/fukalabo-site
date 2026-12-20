import { useEffect, useMemo, useRef, useState } from "react";
import { Layout } from "./components/Layout";
import { Company } from "./pages/Company";
import { Diary } from "./pages/Diary";
import { Home } from "./pages/Home";
import { Knowledge } from "./pages/Knowledge";
import { Services } from "./pages/Services";
import { Studio } from "./pages/Studio";
import { Works } from "./pages/Works";
import { Workspace } from "./pages/Workspace";
import { canLeave } from "./navigationGuard";
import type { PageId, RouteState } from "./types";

const TITLES: Record<PageId, string> = {
  home: "誰もがエージェントを持つ時代に向けて｜株式会社フカラボ",
  services: "事業内容｜株式会社フカラボ",
  studio: "1枚図解・資料作成スタジオ｜株式会社フカラボ",
  knowledge: "基礎知識・よくある質問｜株式会社フカラボ",
  diary: "きょうのフカラボ開発室（AIチーム日誌）｜株式会社フカラボ",
  company: "会社概要・お問い合わせ｜株式会社フカラボ",
  workspace: "AI協働ワークスペース｜株式会社フカラボ",
  works: "つくったもの・お試しできるもの｜株式会社フカラボ",
};

export function parseHash(hash: string): RouteState {
  const raw = hash.replace(/^#\/?/, "");
  const [name, rest] = raw.split("/");
  if (name === "voices") return { page: "home", scrollTo: "voices" };
  if (name === "why") return { page: "home", scrollTo: "why" };
  if (name === "vision") return { page: "home", scrollTo: "vision" };
  if (name === "tenki9") return { page: "home", scrollTo: "tenki9" };
  if (name === "contact") return { page: "company", scrollTo: "contact" };
  if (name === "services") return { page: "services", scrollTo: rest || undefined };
  if (name === "diary") return { page: "diary", scrollTo: rest || undefined };
  if (name === "workspace") return { page: "workspace", scrollTo: rest === "guest" ? "guest-entrance" : rest === "governance" ? "governance" : undefined };
  if (name === "works") return { page: "works" };
  if (name === "studio" || name === "knowledge" || name === "company") return { page: name };
  return { page: "home" };
}

export function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const hashRef = useRef(hash);
  hashRef.current = hash;
  useEffect(() => {
    const onHash = () => {
      const next = window.location.hash;
      const prev = hashRef.current;
      const leavingStudio = parseHash(prev).page === "studio" && parseHash(next).page !== "studio";
      if (leavingStudio && !canLeave()) {
        // 移動をやめる。replaceState は hashchange を起こさない。
        window.history.replaceState(null, "", prev || "#/studio");
        return;
      }
      setHash(next);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const route = useMemo(() => parseHash(hash), [hash]);

  useEffect(() => {
    document.title = TITLES[route.page];
  }, [route.page]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (route.scrollTo) {
        document.getElementById(route.scrollTo)?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      window.scrollTo(0, 0);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [hash, route.page, route.scrollTo]);

  return (
    <Layout page={route.page} hash={hash}>
      {route.page === "home" ? <Home /> : null}
      {route.page === "services" ? <Services scrollTo={route.scrollTo} /> : null}
      {route.page === "studio" ? <Studio /> : null}
      {route.page === "knowledge" ? <Knowledge /> : null}
      {route.page === "diary" ? <Diary /> : null}
      {route.page === "company" ? <Company /> : null}
      {route.page === "workspace" ? <Workspace /> : null}
      {route.page === "works" ? <Works /> : null}
    </Layout>
  );
}
