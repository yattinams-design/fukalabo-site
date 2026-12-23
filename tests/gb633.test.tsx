import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { Workspace } from "../src/pages/Workspace";
import { Works } from "../src/pages/Works";
import { Home } from "../src/pages/Home";
import { Services } from "../src/pages/Services";
import { parseHash } from "../src/App";
import { NAV } from "../src/content";
import { WorkspaceIllust } from "../src/components/WorkspaceIllust";
import { AmssMcpIntro } from "../src/components/AmssMcpIntro";

const decode = (html: string) =>
  html.replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

test("AI協働ワークスペース：流れの図（PC・携帯）と専用ルームの入口の案内がある", () => {
  const html = renderToStaticMarkup(<Workspace />);
  const text = decode(html);
  assert.ok(html.includes('data-testid="ws-illust-wide"'));
  assert.ok(html.includes('data-testid="ws-illust-narrow"'));
  assert.ok(html.includes('id="guest-entrance"'));
  assert.ok(text.includes("4つの場面でできること"));
  assert.ok(text.includes("専用ルームのご案内（招待された方へ）"));
  assert.ok(text.includes("こちらは招待された方へのご案内です。実際の部屋へは個別にお伝えしたアドレスから入ります。"));
  assert.ok(text.includes("人とAIが同じ部屋で進める仕事場"));
  assert.ok(!text.includes("カンバン"));
  assert.ok(!text.includes("専用ルームの入口"));
  assert.ok(!text.includes("試作検証中"));
  assert.ok(text.includes("開発中（お試し実演できます）"));
  assert.ok(!/단계/.test(text));
});

test("AI協働ワークスペース：専用ルームの入口に部屋の場所やリンクを載せない", () => {
  const html = renderToStaticMarkup(<Workspace />);
  const guest = html.slice(html.indexOf('id="guest-entrance"'));
  const section = guest.slice(0, guest.indexOf("</section>"));
  assert.ok(!/<a\b/.test(section));
  assert.ok(!/https?:/.test(section));
});

test("経路：#/workspace・#/workspace/guest・#/works", () => {
  assert.deepEqual(parseHash("#/workspace"), { page: "workspace", scrollTo: undefined });
  assert.deepEqual(parseHash("#/workspace/guest"), { page: "workspace", scrollTo: "guest-entrance" });
  assert.deepEqual(parseHash("#/works"), { page: "works" });
  assert.ok(NAV.some((item) => item.href === "#/works"));
});

test("つくったもの：公開の成果物と開発中のもの、招待された方向けの案内がある", () => {
  const html = renderToStaticMarkup(<Works />);
  for (const id of ["web-amss", "samurai", "raku-9masu", "studio", "diary", "workspace", "guest"]) {
    assert.ok(html.includes('data-testid="works-' + id + '"'), id);
  }
  assert.ok(html.includes('href="./web-amss/"'));
  assert.ok(html.includes('href="./samurai-path/"'));
});

test("ホームと事業内容：AI協働ワークスペースとつくったものへの導線がある", () => {
  const home = renderToStaticMarkup(<Home />);
  assert.ok(home.includes('data-testid="workspace-home"'));
  assert.ok(home.includes('data-testid="works-home"'));
  assert.ok(!decode(home).includes("新しいコーナー"));
  const services = renderToStaticMarkup(<Services />);
  assert.ok(services.includes('data-testid="workspace-services"'));
  assert.ok(services.includes('data-testid="mcp-v081"'));
  assert.ok(!decode(services).includes("受け付けていますです"));
});

test("ミオ T-7：図の4段階と4枚のカードの見出しがそろう（相談する→依頼にする→進める→届ける）", () => {
  const ill = decode(renderToStaticMarkup(<WorkspaceIllust />));
  const ws = renderToStaticMarkup(<Workspace />);
  const cards = [...ws.matchAll(/<h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
  assert.deepEqual(cards.slice(0, 4), ["同じ部屋で相談する", "発言をそのまま依頼にする", "3つの見方で進める", "届ける"]);
  assert.ok(ill.includes("届ける"));
  assert.ok(!ill.includes("カンバン"));
  assert.ok(ill.includes("状態ごとの並び"));
});

test("ミオ T-7：つくったもの・ホームの言葉とボタン", () => {
  const works = renderToStaticMarkup(<Works />);
  const wt = decode(works);
  assert.ok(wt.includes("専用ルームのご案内（招待された方へ）"));
  assert.ok(wt.includes("こちらは招待された方へのご案内です"));
  assert.ok(!wt.includes("カンバン"));
  assert.ok(!wt.includes("試作検証中"));
  assert.ok(!/works-btn btn-navy|btn-navy works-btn/.test(works));
  const home = decode(renderToStaticMarkup(<Home />));
  assert.ok(home.includes("専用ルームのご案内（招待された方へ）"));
  assert.ok(!home.includes("カンバン"));
  assert.ok(home.includes("開発中（お試し実演できます）"));
  assert.ok(NAV.some((i) => i.label === "会社案内"));
});

test("ミオ T-7：Amss MCP の追記は平易な言葉", () => {
  const t = decode(renderToStaticMarkup(<AmssMcpIntro />));
  assert.ok(t.includes("新しく加わったしくみ"));
  assert.ok(t.includes("記録の控えと見比べる印"));
  assert.ok(!t.includes("検証パック"));
  assert.ok(!t.includes("照合用の値"));
});
