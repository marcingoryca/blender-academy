/* ============================================================
   FORMA — interaktywne narzędzia (canvas)
   ============================================================ */
(function () {
  "use strict";

  const L = window.WL || ((pl) => pl);

  function el(tag, cls, html) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }

  function mountCamera(root) {
    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="demo-canvas cam-wrap"><canvas class="cam-canvas"></canvas></div>' +
        '<div class="camera-readout"><span>' + L("Ogniskowa", "Focal length") + '</span><strong data-role="focalv">50 mm</strong></div>' +
        '<input class="ctl" type="range" min="18" max="120" value="50" data-role="focal" aria-label="' + L("Ogniskowa", "Focal length") + '">' +
        '<div class="camera-readout"><span>' + L("Przysłona", "Aperture") + '</span><strong data-role="fstopv">f/4</strong></div>' +
        '<input class="ctl" type="range" min="1" max="16" value="4" data-role="fstop" aria-label="' + L("Przysłona", "Aperture") + '">' +
        '<p class="tool-help">' + L("<strong>Długość ogniskowej</strong> zmienia perspektywę, a <strong>przysłona</strong> — głębię ostrości. Krótka ogniskowa i szeroki kadr przesadzają perspektywę; długa spłaszcza scenę.", "<strong>Focal length</strong> changes perspective, and the <strong>aperture</strong> changes depth of field. A short lens and wide frame exaggerate perspective; a long lens flattens the scene.") + '</p>' +
      "</div>";
    const canvas = root.querySelector(".cam-canvas");
    const W = 900, H = 450;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const focal = root.querySelector('[data-role="focal"]');
    const fstop = root.querySelector('[data-role="fstop"]');
    const focalv = root.querySelector('[data-role="focalv"]');
    const fstopv = root.querySelector('[data-role="fstopv"]');

    function draw() {
      const f = +focal.value;
      const fs = +fstop.value;
      focalv.textContent = f + " mm";
      fstopv.textContent = "f/" + fs;
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#0b0e16");
      bg.addColorStop(1, "#151a26");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      const cx = W / 2, cy = H * 0.55;
      const spread = 260 + (f - 18) * 2.2;
      ctx.fillStyle = "#1f2937";
      ctx.beginPath(); ctx.ellipse(cx, H * 0.82, 520, 70, 0, 0, Math.PI * 2); ctx.fill();

      const objs = [
        { x: cx - spread * 0.65, y: cy, r: 54, c: "#f59e4a" },
        { x: cx, y: cy - 10, r: 86, c: "#60a5fa" },
        { x: cx + spread * 0.72, y: cy + 16, r: 44, c: "#34d399" }
      ];
      objs.forEach((o, i) => {
        const blur = Math.max(0, (fs < 4 ? (4 - fs) * 2.2 : 0) + Math.abs(i - 1) * (1.6 + 18 / fs) * (f / 50));
        ctx.save();
        ctx.filter = blur > 0.4 ? "blur(" + blur.toFixed(1) + "px)" : "none";
        const grad = ctx.createRadialGradient(o.x - o.r * 0.35, o.y - o.r * 0.4, 4, o.x, o.y, o.r);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.25, o.c);
        grad.addColorStop(1, "#0b0e16");
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      });

      ctx.strokeStyle = "rgba(255,255,255,.16)";
      ctx.lineWidth = 1;
      ctx.strokeRect(24.5, 24.5, W - 49, H - 49);
      ctx.fillStyle = "rgba(255,255,255,.5)";
      ctx.font = "500 12px Manrope, sans-serif";
      ctx.fillText(L("kadr ", "frame ") + (16 / 9).toFixed(2) + ":1", 36, 46);
      ctx.textAlign = "right";
      ctx.fillText(f + " mm · f/" + fs, W - 36, H - 34);
      ctx.textAlign = "left";
    }
    focal.addEventListener("input", draw);
    fstop.addEventListener("input", draw);
    draw();
  }

  function mountTopology(root) {
    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="demo-canvas topo-wrap"><canvas class="topo-canvas"></canvas></div>' +
        '<div class="topo-bar">' +
          '<div class="seg" role="group" aria-label="' + L("Poziom podziału", "Subdivision level") + '">' +
            '<button type="button" data-level="0">' + L("Blok", "Block") + '</button>' +
            '<button type="button" data-level="1" class="is-active">Subdiv 1</button>' +
            '<button type="button" data-level="2">Subdiv 2</button>' +
          "</div>" +
          '<label class="tool-toggle"><input type="checkbox" data-role="wire" checked> ' + L("Siatka", "Wireframe") + '</label>' +
        "</div>" +
        '<p class="tool-help">' + L("Subdivision Surface wygładza formę. <strong>Supporting loops</strong> przy krawędziach utrzymują jej ostrość — bez nich wszystko zamienia się w mydło.", "Subdivision Surface smooths the form. <strong>Supporting loops</strong> near the edges keep it sharp — without them everything turns into soap.") + '</p>' +
      "</div>";
    const canvas = root.querySelector(".topo-canvas");
    const W = 900, H = 420;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    let level = 1;
    let wire = true;

    function draw() {
      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createRadialGradient(W/2, H/2, 40, W/2, H/2, 520);
      bg.addColorStop(0, "#141a27"); bg.addColorStop(1, "#090b10");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2 + 6;
      const base = 90;
      const px = [ -base, base, base, -base ];
      const py = [ -base * .62, -base * .62, base * .62, base * .62 ];
      const r = level === 0 ? 0 : level === 1 ? 26 : 42;

      function roundedPoly(rad) {
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
          const x = cx + px[i], y = cy + py[i];
          const nx = cx + px[(i + 1) % 4], ny = cy + py[(i + 1) % 4];
          if (i === 0) ctx.moveTo(x + rad, y);
          else ctx.lineTo(x + (x > cx ? rad : -rad), y + (y > cy ? rad : -rad));
          ctx.quadraticCurveTo(nx + (nx > cx ? -rad : rad), ny + (ny > cy ? -rad : rad), nx + (nx > cx ? -rad : rad), ny + (ny > cy ? -rad : rad));
        }
        ctx.closePath();
      }

      ctx.save();
      ctx.shadowColor = "rgba(70,120,255,.28)";
      ctx.shadowBlur = 40;
      roundedPoly(r);
      const g = ctx.createLinearGradient(cx - 140, cy - 120, cx + 160, cy + 130);
      g.addColorStop(0, "#2b3a55");
      g.addColorStop(1, "#0d1320");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.restore();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(150,190,255,.5)";
      ctx.stroke();

      if (wire) {
        ctx.strokeStyle = "rgba(120,170,255,.38)";
        ctx.lineWidth = 1;
        const rows = level === 0 ? 2 : level === 1 ? 4 : 8;
        const cols = level === 0 ? 3 : level === 1 ? 6 : 12;
        for (let i = 1; i < rows; i++) {
          const t = i / rows;
          ctx.beginPath();
          ctx.moveTo(cx - base + 12 + t * 8, cy - base * .62 + t * base * 1.24);
          ctx.lineTo(cx + base - 12 - t * 8, cy - base * .62 + t * base * 1.24);
          ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1;
        }
        for (let j = 1; j < cols; j++) {
          const t = j / cols;
          ctx.beginPath();
          ctx.moveTo(cx - base + t * base * 2, cy - base * .5);
          ctx.lineTo(cx - base + t * base * 2, cy + base * .62 - 8);
          ctx.globalAlpha = 0.5; ctx.stroke(); ctx.globalAlpha = 1;
        }
      }

      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.font = "500 12px Manrope, sans-serif";
      ctx.fillText(wire ? L("siatka kontrolna", "control cage") : "shaded", 32, 42);
      ctx.textAlign = "right";
      ctx.fillText(level === 0 ? L("baza", "base") : L("poziom ", "level ") + level, W - 32, 42);
      ctx.textAlign = "left";
    }

    root.querySelectorAll("[data-level]").forEach(function (b) {
      b.addEventListener("click", function () {
        root.querySelectorAll("[data-level]").forEach(function (x) { x.classList.remove("is-active"); });
        b.classList.add("is-active");
        level = +b.dataset.level;
        draw();
      });
    });
    root.querySelector('[data-role="wire"]').addEventListener("change", function (e) {
      wire = e.target.checked; draw();
    });
    draw();
  }

  function mountLight(root) {
    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="demo-canvas light-wrap"><canvas class="light-canvas"></canvas></div>' +
        '<div class="light-controls">' +
          '<div class="camera-readout"><span>Key</span><strong data-role="keyv">1.00</strong></div>' +
          '<input class="ctl" type="range" min="0" max="200" value="100" data-role="key" aria-label="' + L("Światło główne", "Key light") + '">' +
          '<div class="camera-readout"><span>Fill</span><strong data-role="fillv">0.35</strong></div>' +
          '<input class="ctl" type="range" min="0" max="120" value="35" data-role="fill" aria-label="' + L("Światło wypełniające", "Fill light") + '">' +
          '<div class="camera-readout"><span>Rim</span><strong data-role="rimv">0.60</strong></div>' +
          '<input class="ctl" type="range" min="0" max="160" value="60" data-role="rim" aria-label="' + L("Światło konturowe", "Rim light") + '">' +
        "</div>" +
        '<p class="tool-help">' + L("Klasyczny setup: <strong>key</strong> rysuje formę, <strong>fill</strong> odsłania cień, <strong>rim</strong> oddziela obiekt od tła. Wyłącz jeden z nich i zobacz, co znika.", "Classic setup: <strong>key</strong> shapes the form, <strong>fill</strong> opens the shadow, <strong>rim</strong> separates the object from the background. Turn one off and see what disappears.") + '</p>' +
      "</div>";
    const canvas = root.querySelector(".light-canvas");
    const W = 900, H = 430;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const key = root.querySelector('[data-role="key"]');
    const fill = root.querySelector('[data-role="fill"]');
    const rim = root.querySelector('[data-role="rim"]');
    const kv = root.querySelector('[data-role="keyv"]');
    const fv = root.querySelector('[data-role="fillv"]');
    const rv = root.querySelector('[data-role="rimv"]');

    function draw() {
      const k = +key.value / 100, f = +fill.value / 100, r = +rim.value / 100;
      kv.textContent = k.toFixed(2); fv.textContent = f.toFixed(2); rv.textContent = r.toFixed(2);
      const bg = ctx.createRadialGradient(W * .5, H * .45, 60, W * .5, H * .5, 620);
      bg.addColorStop(0, "#121722"); bg.addColorStop(1, "#07090d");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2 + 10, R = 118;
      ctx.save();
      ctx.translate(cx, cy);
      // key
      let g = ctx.createRadialGradient(-R * .55, -R * .6, R * .08, -R * .2, -R * .2, R * 1.7);
      g.addColorStop(0, "rgba(255,190,120," + Math.min(1, k * .95) + ")");
      g.addColorStop(0.45, "rgba(255,150,80," + Math.min(1, k * .35) + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.5, 0, Math.PI * 2); ctx.fill();
      // fill
      g = ctx.createRadialGradient(R * .6, R * .3, R * .05, R * .3, R * .2, R * 1.6);
      g.addColorStop(0, "rgba(140,180,255," + Math.min(1, f * .8) + ")");
      g.addColorStop(0.5, "rgba(90,120,220," + Math.min(1, f * .3) + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, R * 1.4, 0, Math.PI * 2); ctx.fill();
      // rim
      g = ctx.createRadialGradient(R * .78, -R * .5, R * .02, R * .5, -R * .3, R * 1.1);
      g.addColorStop(0, "rgba(255,255,255," + Math.min(1, r * .9) + ")");
      g.addColorStop(0.5, "rgba(200,220,255," + Math.min(1, r * .25) + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 0, R * .95, 0, Math.PI * 2); ctx.fill();

      const core = ctx.createRadialGradient(-R * .32, -R * .4, R * .1, 0, 0, R);
      core.addColorStop(0, "#3d465a");
      core.addColorStop(1, "#0b0f16");
      ctx.fillStyle = core;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = "rgba(255,255,255,.12)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // labels
      ctx.font = "500 11px Manrope, sans-serif";
      ctx.fillStyle = "#f59e4a"; ctx.fillText("key", cx - R - 100, cy - R * .55);
      ctx.fillStyle = "#60a5fa"; ctx.fillText("fill", cx + R + 64, cy + R * .35);
      ctx.fillStyle = "#e2e8f0"; ctx.fillText("rim", cx + R + 66, cy - R * .45);
    }
    key.addEventListener("input", draw);
    fill.addEventListener("input", draw);
    rim.addEventListener("input", draw);
    draw();
  }

  function mountMaterial(root) {
    root.innerHTML =
      '<div class="tool-pad">' +
        '<div class="demo-canvas mat-wrap"><canvas class="mat-canvas"></canvas></div>' +
        '<div class="mat-controls">' +
          '<div class="camera-readout"><span>Roughness</span><strong data-role="roughv">0.35</strong></div>' +
          '<input class="ctl" type="range" min="0" max="100" value="35" data-role="rough" aria-label="Roughness">' +
          '<div class="camera-readout"><span>Metallic</span><strong data-role="metalv">0.00</strong></div>' +
          '<input class="ctl" type="range" min="0" max="100" value="0" data-role="metal" aria-label="Metallic">' +
          '<div class="camera-readout"><span>Base color</span><strong data-role="basev">#c7d2fe</strong></div>' +
          '<input class="ctl base-range" type="range" min="0" max="360" value="232" data-role="base" aria-label="' + L("Kolor bazowy", "Base color") + '">' +
        "</div>" +
        '<p class="tool-help">' + L("<strong>Roughness</strong> decyduje o rozmyciu odbić. <strong>Metallic</strong> zmienia sposób, w jaki powierzchnia odbija światło. Większość realistycznych materiałów to wartości pośrednie.", "<strong>Roughness</strong> controls how blurred reflections are. <strong>Metallic</strong> changes how the surface reflects light. Most realistic materials sit in the middle.") + '</p>' +
      "</div>";
    const canvas = root.querySelector(".mat-canvas");
    const W = 900, H = 430;
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d");
    const rough = root.querySelector('[data-role="rough"]');
    const metal = root.querySelector('[data-role="metal"]');
    const base = root.querySelector('[data-role="base"]');
    const rv = root.querySelector('[data-role="roughv"]');
    const mv = root.querySelector('[data-role="metalv"]');
    const bv = root.querySelector('[data-role="basev"]');

    function hsl(h, s, l) {
      h = ((h % 360) + 360) % 360;
      s /= 100; l /= 100;
      const c = (1 - Math.abs(2 * l - 1)) * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = l - c / 2;
      let r = 0, g = 0, b = 0;
      if (h < 60) { r = c; g = x; }
      else if (h < 120) { r = x; g = c; }
      else if (h < 180) { g = c; b = x; }
      else if (h < 240) { g = x; b = c; }
      else if (h < 300) { r = x; b = c; }
      else { r = c; b = x; }
      const to = v => Math.round((v + m) * 255);
      return [to(r), to(g), to(b)];
    }

    function draw() {
      const ro = +rough.value / 100;
      const me = +metal.value / 100;
      const hue = +base.value;
      const col = hsl(hue, me > .5 ? 55 : 68, me > .5 ? 48 : 58);
      const hex = "#" + col.map(v => v.toString(16).padStart(2, "0")).join("");
      rv.textContent = ro.toFixed(2);
      mv.textContent = me.toFixed(2);
      bv.textContent = hex;

      const bg = ctx.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, 600);
      bg.addColorStop(0, "#171d2b"); bg.addColorStop(1, "#07090d");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

      const cx = W / 2, cy = H / 2, R = 126;
      const g = ctx.createRadialGradient(cx - R * .4, cy - R * .45, R * .06, cx, cy, R);
      g.addColorStop(0, "rgb(" + col.map(v => Math.min(255, v + 100)).join(",") + ")");
      g.addColorStop(0.35, "rgb(" + col.join(",") + ")");
      g.addColorStop(0.8, "rgb(" + col.map(v => Math.round(v * 0.32)).join(",") + ")");
      g.addColorStop(1, "rgb(" + col.map(v => Math.round(v * 0.12)).join(",") + ")");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

      // highlight
      const hl = ctx.createRadialGradient(cx - R * .42, cy - R * .42, 2, cx - R * .25, cy - R * .25, R * (0.5 + ro * 0.7));
      hl.addColorStop(0, "rgba(255,255,255," + (0.9 - ro * 0.45) + ")");
      hl.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = hl;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();

      if (me > 0.4) {
        ctx.globalAlpha = (me - 0.4) * 1.1;
        ctx.fillStyle = "rgba(255,255,255,.10)";
        ctx.beginPath(); ctx.ellipse(cx, cy + R * .15, R * .75, R * .28, 0, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }

      ctx.font = "500 12px Manrope, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,.55)";
      ctx.fillText((me > .5 ? L("metal", "metal") : L("dielektryk", "dielectric")) + " · roughness " + ro.toFixed(2), 32, 40);
      ctx.textAlign = "right";
      ctx.fillText(hex, W - 32, 40);
      ctx.textAlign = "left";
    }
    rough.addEventListener("input", draw);
    metal.addEventListener("input", draw);
    base.addEventListener("input", draw);
    draw();
  }

  function mount(root, id) {
    if (!root) return;
    if (id === "camera") mountCamera(root);
    else if (id === "topology") mountTopology(root);
    else if (id === "light") mountLight(root);
    else if (id === "material") mountMaterial(root);
  }

  window.FormaTools = { mount };
})();
