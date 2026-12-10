/* Pixel Lab — atelier 1 : l'éditeur de pixels */
(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const canvas = $("canvas");
  const ctx = canvas.getContext("2d");
  const histo = $("histo");
  const dropzone = $("dropzone");
  const fileInput = $("file-input");
  const thumbs = document.querySelectorAll(".thumb[data-sample]");
  const filterButtons = document.querySelectorAll(".chip[data-filter]");

  const sliders = {
    brightness: $("brightness"),
    contrast: $("contrast"),
    saturation: $("saturation"),
  };

  const outputs = {
    brightness: $("out-brightness"),
    contrast: $("out-contrast"),
    saturation: $("out-saturation"),
  };

  const state = { source: null, filter: "none" };
  const tmp = document.createElement("canvas");
  let rafId = null;

  /* --- Affichage -------------------------------------------------------- */

  function filterString() {
    const parts = [
      `brightness(${sliders.brightness.value}%)`,
      `contrast(${sliders.contrast.value}%)`,
      `saturate(${sliders.saturation.value}%)`,
    ];
    if (state.filter !== "none") parts.unshift(state.filter);
    return parts.join(" ");
  }

  function syncOutputs() {
    outputs.brightness.textContent = sliders.brightness.value + " %";
    outputs.contrast.textContent = sliders.contrast.value + " %";
    outputs.saturation.textContent = sliders.saturation.value + " %";
  }

  function render() {
    if (!state.source) return;
    if (canvas.width !== state.source.width || canvas.height !== state.source.height) {
      canvas.width = state.source.width;
      canvas.height = state.source.height;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.filter = filterString();
    ctx.drawImage(state.source, 0, 0);
    ctx.filter = "none";
    drawHistogram();
  }

  function schedule() {
    if (rafId) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      render();
    });
  }

  /* --- Histogramme RVB -------------------------------------------------- */

  function drawHistogram() {
    const cw = histo.clientWidth;
    if (!cw) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    histo.width = Math.round(cw * dpr);
    histo.height = Math.round(84 * dpr);
    const hctx = histo.getContext("2d");
    hctx.clearRect(0, 0, histo.width, histo.height);

    // On travaille sur une miniature : beaucoup plus rapide à analyser.
    const tw = 220;
    const th = Math.max(1, Math.round((220 * canvas.height) / canvas.width));
    tmp.width = tw;
    tmp.height = th;
    const tctx = tmp.getContext("2d", { willReadFrequently: true });
    tctx.drawImage(canvas, 0, 0, tw, th);
    const data = tctx.getImageData(0, 0, tw, th).data;

    const bins = 64;
    const red = new Array(bins).fill(0);
    const green = new Array(bins).fill(0);
    const blue = new Array(bins).fill(0);

    for (let i = 0; i < data.length; i += 4) {
      red[data[i] >> 2]++;
      green[data[i + 1] >> 2]++;
      blue[data[i + 2] >> 2]++;
    }

    const max = Math.max(...red, ...green, ...blue) || 1;
    const W = histo.width;
    const H = histo.height;

    hctx.globalCompositeOperation = "lighter";
    const channels = [
      [red, "rgba(255,80,110,.55)"],
      [green, "rgba(80,220,130,.5)"],
      [blue, "rgba(90,140,255,.55)"],
    ];

    channels.forEach(([values, color]) => {
      hctx.beginPath();
      hctx.moveTo(0, H);
      for (let i = 0; i < bins; i++) {
        const x = (i / (bins - 1)) * W;
        const y = H - (values[i] / max) * H * 0.92;
        hctx.lineTo(x, y);
      }
      hctx.lineTo(W, H);
      hctx.closePath();
      hctx.fillStyle = color;
      hctx.fill();
    });
    hctx.globalCompositeOperation = "source-over";
  }

  /* --- Chargement des images ------------------------------------------- */

  function setSource(src) {
    state.source = src;
    schedule();
  }

  function highlightThumb(name) {
    thumbs.forEach((t) => t.classList.toggle("active", t.dataset.sample === name));
  }

  function loadSample(name) {
    highlightThumb(name);
    setSource(Samples.get(name, 1200, 800));
  }

  function resetAdjustments() {
    sliders.brightness.value = 100;
    sliders.contrast.value = 100;
    sliders.saturation.value = 100;
    state.filter = "none";
    filterButtons.forEach((btn) => btn.classList.toggle("active", btn.dataset.filter === "none"));
    syncOutputs();
    schedule();
  }

  async function importFile(file) {
    try {
      const src = await Samples.fromFile(file, 1400);
      highlightThumb("");
      setSource(src);
    } catch (err) {
      alert(err.message);
    }
  }

  /* --- Branchements ----------------------------------------------------- */

  // Miniatures des images d'exemple (dessinées en petit : plus rapide)
  thumbs.forEach((btn) => {
    const name = btn.dataset.sample;
    const mini = document.createElement("canvas");
    mini.width = 132;
    mini.height = 92;
    mini.getContext("2d").drawImage(Samples.get(name, 132, 92), 0, 0);
    btn.appendChild(mini);
    btn.addEventListener("click", () => loadSample(name));
  });

  Object.values(sliders).forEach((slider) => {
    slider.addEventListener("input", () => {
      syncOutputs();
      schedule();
    });
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
      schedule();
    });
  });

  $("reset").addEventListener("click", resetAdjustments);

  $("download").addEventListener("click", () => {
    if (!state.source) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "photo-pixel-lab.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    }, "image/png");
  });

  $("import-btn").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const file = fileInput.files && fileInput.files[0];
    if (file) importFile(file);
    fileInput.value = "";
  });

  // Glisser-déposer sur la zone de travail
  ["dragenter", "dragover"].forEach((evt) =>
    dropzone.addEventListener(evt, (e) => {
      e.preventDefault();
      dropzone.classList.add("drag");
    })
  );

  dropzone.addEventListener("dragleave", (e) => {
    if (!dropzone.contains(e.relatedTarget)) dropzone.classList.remove("drag");
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("drag");
    const file = e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) importFile(file);
  });

  window.addEventListener("resize", () => schedule());

  /* --- Démarrage -------------------------------------------------------- */

  syncOutputs();
  loadSample("paysage");
})();
