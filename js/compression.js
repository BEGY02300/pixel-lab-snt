/* Pixel Lab — atelier 3 : compression JPEG vs PNG */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const quality = $("quality");
  const qualityOut = $("quality-out");
  const qInline = $("q-inline");
  const compQ = $("comp-q");
  const pngEl = $("png-size");
  const jpgEl = $("jpg-size");
  const gainEl = $("gain");
  const zoom = $("detail");
  const origCanvas = $("orig");
  const compCanvas = $("comp");
  const origCtx = origCanvas.getContext("2d");
  const compCtx = compCanvas.getContext("2d");
  const tbody = $("table-body");
  const fileInput = $("file-input");

  let source = null;      // canvas de l'image originale
  let pngBytes = 0;       // poids du PNG de référence
  let compImage = null;   // Image décodée depuis le JPEG généré
  let rafId = null;
  let tableToken = 0;

  /* --- Utilitaires ------------------------------------------------------ */

  // Un dataURL base64 contient 4 caractères pour 3 octets.
  function bytesOf(dataUrl) {
    return Math.round(((dataUrl.length - dataUrl.indexOf(",") - 1) * 3) / 4);
  }

  function fmt(bytes) {
    if (bytes >= 1024 * 1024) return (bytes / 1048576).toFixed(2) + " Mo";
    if (bytes >= 1024) return Math.round(bytes / 1024) + " Ko";
    return bytes + " o";
  }

  function gainText(bytes) {
    const gain = (1 - bytes / pngBytes) * 100;
    if (gain <= 0) return "aucun gain";
    return "−" + gain.toFixed(0) + " %";
  }

  /* --- Affichage des deux images --------------------------------------- */

  function drawView(canvas, ctx, img, detailed) {
    const W = 640;
    const H = Math.max(1, Math.round((W * img.height) / img.width));
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    ctx.clearRect(0, 0, W, H);

    if (detailed) {
      // Zoom ×3 sur la zone centrale, pixels non lissés pour voir les blocs.
      const cw = img.width * 0.3;
      const ch = img.height * 0.3;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(img, (img.width - cw) / 2, (img.height - ch) / 2, cw, ch, 0, 0, W, H);
    } else {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, 0, 0, W, H);
    }
  }

  function drawAll() {
    if (!source) return;
    drawView(origCanvas, origCtx, source, zoom.checked);
    if (compImage) drawView(compCanvas, compCtx, compImage, zoom.checked);
  }

  /* --- Compression en cours -------------------------------------------- */

  function refresh() {
    if (!source) return;
    const q = Number(quality.value);
    qualityOut.textContent = q;
    qInline.textContent = q;
    compQ.textContent = q;

    const dataUrl = source.toDataURL("image/jpeg", q / 100);
    const jpgBytes = bytesOf(dataUrl);
    jpgEl.textContent = fmt(jpgBytes);
    gainEl.textContent = gainText(jpgBytes);

    const img = new Image();
    img.onload = () => {
      if (Number(quality.value) !== q) return; // une autre valeur a été choisie entre-temps
      compImage = img;
      drawView(compCanvas, compCtx, img, zoom.checked);
    };
    img.src = dataUrl;
  }

  function scheduleRefresh() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      refresh();
    });
  }

  /* --- Tableau des qualités -------------------------------------------- */

  function buildTable() {
    const token = ++tableToken;
    tbody.innerHTML = "";

    const rows = [100, 80, 60, 40, 20, 10].map((q) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `<td>${q}</td><td class="t-size">…</td><td class="t-gain">…</td>`;
      tbody.appendChild(tr);
      return { q, tr };
    });

    const step = () => {
      if (token !== tableToken) return;
      const item = rows.shift();
      if (!item) return;
      const bytes = bytesOf(source.toDataURL("image/jpeg", item.q / 100));
      item.tr.querySelector(".t-size").textContent = fmt(bytes);
      item.tr.querySelector(".t-gain").textContent = gainText(bytes);
      setTimeout(step, 30);
    };
    step();
  }

  /* --- Changement d'image ---------------------------------------------- */

  function setSource(canvas) {
    source = canvas;
    compImage = null;
    pngBytes = bytesOf(canvas.toDataURL("image/png"));
    pngEl.textContent = fmt(pngBytes);
    drawView(origCanvas, origCtx, source, zoom.checked);
    refresh();
    buildTable();
  }

  /* --- Branchements ----------------------------------------------------- */

  quality.addEventListener("input", scheduleRefresh);
  zoom.addEventListener("change", drawAll);

  $("import-btn").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    try {
      const src = await Samples.fromFile(file, 1600);
      setSource(src);
    } catch (err) {
      alert(err.message);
    }
    fileInput.value = "";
  });

  /* --- Démarrage -------------------------------------------------------- */

  // 1024 × 683 ≈ 0,7 Mpx : un bon compromis entre réalisme et rapidité.
  setSource(Samples.get("paysage", 1024, 683));
})();
