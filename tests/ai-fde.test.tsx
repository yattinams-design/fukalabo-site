import { test } from "node:test";
import assert from "node:assert/strict";
import { renderToStaticMarkup } from "react-dom/server";
import { Workspace } from "../src/pages/Workspace";
import { Services } from "../src/pages/Services";
import { AI_FDE } from "../src/components/AiFde";
import { parseHash } from "../src/App";

test("AI FDE：専用の部屋の案内から説明へ進める", () => {
  const ws = renderToStaticMarkup(<Workspace />);
  assert.ok(ws.includes(AI_FDE.notice));
  assert.ok(ws.includes('href="' + AI_FDE.href + '"'));
  assert.deepEqual(parseHash(AI_FDE.href), { page: "services", scrollTo: AI_FDE.sectionId });
  const services = renderToStaticMarkup(<Services scrollTo={AI_FDE.sectionId} />);
  assert.ok(services.includes('id="' + AI_FDE.sectionId + '"'));
  assert.ok(services.includes(AI_FDE.title));
  assert.ok(ws.indexOf('data-testid="ws-ai-fde"') > ws.indexOf('data-testid="ws-illust"'));
  assert.ok(ws.indexOf('data-testid="ws-ai-fde"') < ws.indexOf('id="ws-steps-title"'));
});

test("AI FDE：OFF にすると案内と説明が隠れる", () => {
  const before = AI_FDE.enabled;
  try {
    AI_FDE.enabled = false;
    assert.ok(!renderToStaticMarkup(<Workspace />).includes('data-testid="ws-ai-fde"'));
    assert.ok(!renderToStaticMarkup(<Services />).includes('id="' + AI_FDE.sectionId + '"'));
  } finally {
    AI_FDE.enabled = before;
  }
  assert.ok(renderToStaticMarkup(<Workspace />).includes('data-testid="ws-ai-fde"'));
});
