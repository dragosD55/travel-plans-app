/* Language switch (remembered on this device) and the download link of the newest version from latest.json. */
(() => {
  "use strict";
  const html = document.documentElement;
  const set = l => {
    html.lang = l;
    document.querySelectorAll("[data-set]").forEach(b => { b.classList.toggle("on", b.dataset.set === l); b.setAttribute("aria-pressed", String(b.dataset.set === l)); });
    try { localStorage.setItem("lang", l); } catch (e) { /* private mode */ }
  };
  let l = null;
  try { l = localStorage.getItem("lang"); } catch (e) { /* none */ }
  set(l === "ro" || l === "en" ? l : (/^ro\b/i.test(navigator.language || "") ? "ro" : "en"));
  document.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => set(b.dataset.set)));

  fetch("latest.json", { cache: "no-store" }).then(r => (r.ok ? r.json() : null)).then(j => {
    if (!j || !/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(j.version) || !/^[0-9a-f]{64}$/.test(j.sha256 || "")) return;
    const want = `https://github.com/dragosD55/travel-plans-app/releases/download/v${j.version}/travel-plans-${j.version}.apk`;
    if (j.apk !== want) return;
    document.getElementById("apk").href = want;
    document.getElementById("ver").textContent = `${html.lang === "ro" ? "Versiunea" : "Version"} ${j.version} · SHA-256 ${j.sha256}`;
  }).catch(() => { /* the button keeps pointing to the releases page */ });
})();
