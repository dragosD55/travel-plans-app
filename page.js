/* Language switch (remembered on this device) and the download link of the newest version from latest.json. */
(() => {
  "use strict";
  const html = document.documentElement;
  const verEl = document.getElementById("ver");
  let release = null;

  const renderVer = () => {
    if (!release || !verEl) return;
    const label = html.lang === "ro" ? "Versiunea" : "Version";
    verEl.replaceChildren(
      document.createTextNode(`${label} ${release.version}`),
      document.createElement("br"),
      document.createTextNode(`SHA-256: ${release.sha256}`)
    );
  };

  const set = l => {
    html.lang = l;
    document.title = l === "ro" ? "Travel plans pentru Android" : "Travel plans for Android";
    document.querySelectorAll("[data-set]").forEach(b => {
      const on = b.dataset.set === l;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    renderVer();
    try { localStorage.setItem("lang", l); } catch (e) { /* private mode */ }
  };

  let l = null;
  try { l = localStorage.getItem("lang"); } catch (e) { /* none */ }
  set(l === "ro" || l === "en" ? l : (/^ro\b/i.test(navigator.language || "") ? "ro" : "en"));
  document.querySelectorAll("[data-set]").forEach(b => b.addEventListener("click", () => set(b.dataset.set)));

  fetch("latest.json", { cache: "no-store" })
    .then(r => (r.ok ? r.json() : null))
    .then(j => {
      if (!j || !/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(j.version) || !/^[0-9a-f]{64}$/.test(j.sha256 || "")) return;
      const path = `/travel-plans-app/releases/download/v${j.version}/travel-plans-${j.version}.apk`;
      const want = `https://github.com/solocrew-app${path}`;
      // the repo moved from dragosD55 on Dec 18 2026: latest.json may still name the old owner until the next release rewrites it
      if (j.apk !== want && j.apk !== `https://github.com/dragosD55${path}`) return;
      document.getElementById("apk").href = want;
      release = { version: j.version, sha256: j.sha256 };
      renderVer();
    })
    .catch(() => { /* the button keeps pointing to the releases page */ });
})();