// 実績・成果物まとめページ。HTML 文字列の流し込みは使わず、要素の作成と textContent だけで動かす。
(function () {
  "use strict";

  // ---- 目的別タブ ----
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  var blocks = Array.prototype.slice.call(document.querySelectorAll(".aud-block"));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    var key = tab.id.replace("tab-", "");
    blocks.forEach(function (b) {
      b.hidden = !(key === "all" || b.getAttribute("data-aud") === key);
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n], true); }
    });
  });
  if (tabs.length) selectTab(tabs[0], false);

  // ---- モジュール ON/OFF（管理者設定の想定。確認用パネルは ?modules=1 のときだけ出す） ----
  var MODULES = [
    { id: "hero", label: "冒頭（フカラボとは）", on: true },
    { id: "featured", label: "おすすめのサービス", on: true },
    { id: "facts", label: "ひと目でわかる数字", on: true },
    { id: "audience", label: "目的から探す（3つの場面）", on: true },
    { id: "demos", label: "いますぐご覧いただけるもの", on: true },
    { id: "consult", label: "個別にご案内する事例", on: true },
    { id: "flow", label: "ご相談の流れ", on: true },
    { id: "contact", label: "お問い合わせ", on: true }
  ];
  function apply(id, on) {
    var els = document.querySelectorAll('[data-module="' + id + '"]');
    Array.prototype.forEach.call(els, function (el) { el.setAttribute("data-off", on ? "0" : "1"); });
  }
  MODULES.forEach(function (m) { apply(m.id, m.on); });

  var params = new URLSearchParams(location.search);
  if (params.get("modules") === "1") {
    var panel = document.getElementById("module-panel");
    var list = document.getElementById("module-list");
    MODULES.forEach(function (m) {
      var li = document.createElement("li");
      var label = document.createElement("label");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.checked = m.on;
      input.addEventListener("change", function () { apply(m.id, input.checked); });
      var span = document.createElement("span");
      span.textContent = m.label;
      label.appendChild(input);
      label.appendChild(span);
      li.appendChild(label);
      list.appendChild(li);
    });
    panel.hidden = false;
  }
})();
