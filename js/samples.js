/* Pixel Lab — générateurs d'images d'exemple.
   Les trois "photos" sont dessinées en code : aucun fichier externe n'est
   nécessaire, le site fonctionne donc parfaitement hors-ligne. */
const Samples = (() => {
  "use strict";

  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  /* --- Paysage : ciel au coucher du soleil, montagnes, reflets ---------- */
  function paysage(w, h) {
    const c = makeCanvas(w, h);
    const x = c.getContext("2d");
    const rnd = Math.random;

    let g = x.createLinearGradient(0, 0, 0, h * 0.66);
    g.addColorStop(0, "#140c2e");
    g.addColorStop(0.42, "#54205f");
    g.addColorStop(0.7, "#c2496f");
    g.addColorStop(0.88, "#f68b5d");
    g.addColorStop(1, "#ffc46b");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h * 0.66);

    // étoiles
    for (let i = 0; i < 70; i++) {
      const sx = rnd() * w;
      const sy = rnd() * h * 0.32;
      const r = rnd() * 1.6 + 0.4;
      x.globalAlpha = rnd() * 0.7 + 0.2;
      x.fillStyle = "#fff";
      x.beginPath();
      x.arc(sx, sy, r, 0, Math.PI * 2);
      x.fill();
    }
    x.globalAlpha = 1;

    // halo puis disque du soleil
    const sunX = w * 0.68;
    const sunY = h * 0.5;
    const sunR = h * 0.085;

    g = x.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunR * 3.2);
    g.addColorStop(0, "rgba(255,230,170,.95)");
    g.addColorStop(0.25, "rgba(255,190,120,.55)");
    g.addColorStop(1, "rgba(255,150,100,0)");
    x.fillStyle = g;
    x.fillRect(sunX - sunR * 3.2, sunY - sunR * 3.2, sunR * 6.4, sunR * 6.4);

    x.fillStyle = "#ffe9b8";
    x.beginPath();
    x.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    x.fill();

    // trois couches de montagnes
    const layers = [
      ["#2b1b4d", 0.66, 0.06],
      ["#1c1236", 0.72, 0.05],
      ["#120b24", 0.78, 0.04],
    ];
    layers.forEach(([col, base, amp], li) => {
      x.fillStyle = col;
      x.beginPath();
      x.moveTo(0, h);
      for (let px = 0; px <= w; px += 8) {
        const t = px / w;
        const y =
          h * base +
          Math.sin(t * Math.PI * 2.3 + li * 2.1) * h * amp +
          Math.sin(t * 7.1 + li) * h * amp * 0.35;
        x.lineTo(px, y);
      }
      x.lineTo(w, h);
      x.closePath();
      x.fill();
    });

    // eau
    g = x.createLinearGradient(0, h * 0.66, 0, h);
    g.addColorStop(0, "#3c2055");
    g.addColorStop(1, "#090512");
    x.fillStyle = g;
    x.fillRect(0, h * 0.66, w, h * 0.34);

    // reflet du soleil sur l'eau
    for (let i = 0; i < 26; i++) {
      const yy = h * 0.68 + i * h * 0.011;
      const ww = (1 - i / 30) * sunR * 2.6;
      x.fillStyle = "rgba(255,190,120," + (0.28 - i * 0.008) + ")";
      x.fillRect(Math.max(0, sunX - ww / 2 + Math.sin(i * 1.9) * 5), yy, ww, Math.max(1.5, h * 0.005));
    }

    return c;
  }

  /* --- Néon : grille synthwave et halos lumineux ------------------------ */
  function neon(w, h) {
    const c = makeCanvas(w, h);
    const x = c.getContext("2d");

    let g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#0a0618");
    g.addColorStop(0.5, "#120a2e");
    g.addColorStop(1, "#050310");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);

    // grille au sol (perspective)
    const horizon = h * 0.58;
    x.strokeStyle = "rgba(34,211,238,.13)";
    x.lineWidth = Math.max(1, w * 0.0012);

    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const bx = w / 2 + (t - 0.5) * w * 2.2;
      x.beginPath();
      x.moveTo(w / 2 + (t - 0.5) * w * 0.12, horizon);
      x.lineTo(bx, h);
      x.stroke();
    }
    for (let j = 0; j < 9; j++) {
      const y = horizon + (h - horizon) * Math.pow(j / 9, 1.8);
      x.beginPath();
      x.moveTo(0, y);
      x.lineTo(w, y);
      x.stroke();
    }

    // halos et anneaux
    const blobs = [
      [0.32, 0.4, 0.13, "#f472b6"],
      [0.62, 0.32, 0.1, "#22d3ee"],
      [0.5, 0.52, 0.16, "#a78bfa"],
      [0.78, 0.55, 0.075, "#34d399"],
    ];
    blobs.forEach(([bx, by, br, col]) => {
      const cx = w * bx;
      const cy = h * by;
      const r = h * br;
      const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      gr.addColorStop(0, col + "cc");
      gr.addColorStop(0.6, col + "33");
      gr.addColorStop(1, col + "00");
      x.fillStyle = gr;
      x.beginPath();
      x.arc(cx, cy, r, 0, Math.PI * 2);
      x.fill();

      x.strokeStyle = col + "88";
      x.lineWidth = Math.max(2, r * 0.06);
      x.beginPath();
      x.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
      x.stroke();
      x.beginPath();
      x.arc(cx, cy, r * 0.32, 0, Math.PI * 2);
      x.stroke();
    });

    return c;
  }

  /* --- Bulles : sphères translucides colorées --------------------------- */
  function bulles(w, h) {
    const c = makeCanvas(w, h);
    const x = c.getContext("2d");
    const rnd = Math.random;

    let g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#071426");
    g.addColorStop(0.5, "#0d2036");
    g.addColorStop(1, "#160a2a");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);

    const hg = x.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.45, w * 0.6);
    hg.addColorStop(0, "rgba(34,211,238,.14)");
    hg.addColorStop(1, "rgba(34,211,238,0)");
    x.fillStyle = hg;
    x.fillRect(0, 0, w, h);

    const cols = ["#22d3ee", "#a78bfa", "#f472b6", "#34d399", "#fbbf24"];
    for (let i = 0; i < 16; i++) {
      const r = h * (0.05 + rnd() * 0.16);
      const cx = rnd() * w;
      const cy = rnd() * h;
      const col = cols[i % cols.length];

      const bg = x.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
      bg.addColorStop(0, "rgba(255,255,255,.5)");
      bg.addColorStop(0.18, col + "aa");
      bg.addColorStop(0.75, col + "22");
      bg.addColorStop(1, col + "05");
      x.fillStyle = bg;
      x.beginPath();
      x.arc(cx, cy, r, 0, Math.PI * 2);
      x.fill();

      x.strokeStyle = col + "55";
      x.lineWidth = Math.max(1.5, r * 0.03);
      x.beginPath();
      x.arc(cx, cy, r * 0.97, 0, Math.PI * 2);
      x.stroke();
    }

    return c;
  }

  const builders = { paysage, neon, bulles };

  /** Renvoie un canvas d'exemple ("paysage", "neon" ou "bulles"). */
  function get(name, w = 1200, h = 800) {
    return (builders[name] || paysage)(w, h);
  }

  /** Charge un fichier image local, redimensionné si trop grand. */
  function fromFile(file, maxSide = 1600) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith("image/")) {
        reject(new Error("Ce fichier n'est pas une image."));
        return;
      }
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const c = makeCanvas(img.width * scale, img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        resolve(c);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Impossible de lire cette image."));
      };
      img.src = url;
    });
  }

  return { get, fromFile };
})();

window.Samples = Samples;
