/* Pixel Lab — atelier 2 : inspecteur de pixels et mélange RVB */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const photo = $("photo");
  const pctx = photo.getContext("2d", { willReadFrequently: true });
  const zoom = $("zoom");
  const zctx = zoom.getContext("2d");
  const swatch = $("swatch");
  const rgbEl = $("pixel-rgb");
  const hexEl = $("pixel-hex");
  const posEl = $("pixel-pos");
  const preview = $("mixer-preview");
  const code = $("mixer-code");
  const fileInput = $("file-input");

  const GRID = 12;   // nombre de pixels affichés dans la loupe
  const CELL = 20;   // taille d'un pixel dans la loupe (240 / 12)

  /* --- Inspecteur ------------------------------------------------------- */

  function resetZoom() {
    zctx.fillStyle = "#05070d";
    zctx.fillRect(0, 0, zoom.width, zoom.height);
    zctx.fillStyle = "rgba(148,163,184,.65)";
    zctx.font = "600 13px ui-sans-serif, system-ui, sans-serif";
    zctx.textAlign = "center";
    zctx.fillText("Survolez l'image", zoom.width / 2, zoom.height / 2);
    rgbEl.textContent = "R — · V — · B —";
    hexEl.textContent = "#------";
    posEl.textContent = "position (—, —)";
    swatch.style.background = "#000";
  }

  function inspect(px, py) {
    const half = Math.floor(GRID / 2);
    const x0 = Math.max(0, Math.min(photo.width - GRID, px - half));
    const y0 = Math.max(0, Math.min(photo.height - GRID, py - half));

    zctx.imageSmoothingEnabled = false;
    zctx.fillStyle = "#05070d";
    zctx.fillRect(0, 0, zoom.width, zoom.height);
    zctx.drawImage(photo, x0, y0, GRID, GRID, 0, 0, GRID * CELL, GRID * CELL);

    // quadrillage
    zctx.strokeStyle = "rgba(255,255,255,.12)";
    zctx.lineWidth = 1;
    for (let i = 0; i <= GRID; i++) {
      const p = i * CELL + 0.5;
      zctx.beginPath();
      zctx.moveTo(p, 0);
      zctx.lineTo(p, GRID * CELL);
      zctx.stroke();
      zctx.beginPath();
      zctx.moveTo(0, p);
      zctx.lineTo(GRID * CELL, p);
      zctx.stroke();
    }

    // pixel survolé
    const cx = (px - x0) * CELL;
    const cy = (py - y0) * CELL;
    zctx.strokeStyle = "#22d3ee";
    zctx.lineWidth = 2;
    zctx.strokeRect(cx + 1, cy + 1, CELL - 2, CELL - 2);

    const d = pctx.getImageData(px, py, 1, 1).data;
    swatch.style.background = `rgb(${d[0]}, ${d[1]}, ${d[2]})`;
    rgbEl.textContent = `R ${d[0]} · V ${d[1]} · B ${d[2]}`;
    hexEl.textContent =
      "#" + [d[0], d[1], d[2]].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
    posEl.textContent = `position (${px}, ${py})`;
  }

  function onMove(e) {
    const rect = photo.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * photo.width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * photo.height);
    if (x < 0 || y < 0 || x >= photo.width || y >= photo.height) return;
    inspect(x, y);
  }

  photo.addEventListener("pointermove", onMove);
  photo.addEventListener("pointerdown", onMove);

  /* --- Mélange RVB ------------------------------------------------------ */

  const mix = { r: $("mix-r"), v: $("mix-v"), b: $("mix-b") };
  const out = { r: $("out-r"), v: $("out-v"), b: $("out-b") };

  function updateMixer() {
    const r = Number(mix.r.value);
    const v = Number(mix.v.value);
    const b = Number(mix.b.value);
    out.r.textContent = r;
    out.v.textContent = v;
    out.b.textContent = b;
    preview.style.background = `rgb(${r}, ${v}, ${b})`;
    code.textContent = `rgb(${r}, ${v}, ${b})`;
  }

  Object.values(mix).forEach((slider) => slider.addEventListener("input", updateMixer));

  /* --- Chargement d'une image ------------------------------------------ */

  function loadSource(src) {
    photo.width = src.width;
    photo.height = src.height;
    pctx.drawImage(src, 0, 0);
    resetZoom();
  }

  $("import-btn").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files && fileInput.files[0];
    if (!file) return;
    try {
      const src = await Samples.fromFile(file, 1200);
      loadSource(src);
    } catch (err) {
      alert(err.message);
    }
    fileInput.value = "";
  });

  /* --- Démarrage -------------------------------------------------------- */

  loadSource(Samples.get("paysage", 720, 480));
  updateMixer();
})();
