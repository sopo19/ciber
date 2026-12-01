/**
 * Interactive SVG Coloring Page ("გასაფერადებლების გვერდი")
 * Supports tap-to-fill regions, freehand crayon strokes, undo, clear, print, and download.
 */
(function () {
  const PALETTE = [
    { name: "წითელი", hex: "#ff4d6d" },
    { name: "ნარინჯისფერი", hex: "#ff8c42" },
    { name: "ყვითელი", hex: "#ffd166" },
    { name: "მწვანე", hex: "#2ec4b6" },
    { name: "სალათისფერი", hex: "#6ee7b7" },
    { name: "ცისფერი", hex: "#38bdf8" },
    { name: "ლურჯი", hex: "#3b82f6" },
    { name: "იასამნისფერი", hex: "#a855f7" },
    { name: "ვარდისფერი", hex: "#f472b6" },
    { name: "ყავისფერი", hex: "#b45309" },
    { name: "კრემისფერი", hex: "#fed7aa" },
    { name: "ნაცრისფერი", hex: "#94a3b8" },
    { name: "მუქი ლურჯი", hex: "#1e3a8a" },
    { name: "საშლელი (თეთრი)", hex: "#ffffff" },
  ];

  const TEMPLATES = [
    {
      id: "bito",
      title: "რობოტი ბიტო",
      emoji: "🤖",
      svg: `
        <svg id="coloringSvg" viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
          <rect class="paintable bg-rect" x="8" y="8" width="584" height="484" rx="28" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Floating Stars & Clouds -->
          <path class="paintable" d="M85 85 L97 110 L125 114 L104 133 L109 160 L85 147 L61 160 L66 133 L45 114 L73 110 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <path class="paintable" d="M510 75 L521 97 L546 101 L528 118 L532 142 L510 130 L488 142 L492 118 L474 101 L499 97 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <circle class="paintable" cx="115" cy="395" r="24" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="495" cy="385" r="28" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Antenna -->
          <rect class="paintable" x="292" y="54" width="16" height="42" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="300" cy="44" r="20" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Robot Ears -->
          <rect class="paintable" x="170" y="138" width="32" height="58" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <rect class="paintable" x="398" y="138" width="32" height="58" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Robot Head -->
          <rect class="paintable" x="196" y="92" width="208" height="145" rx="44" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Visor -->
          <rect class="paintable" x="220" y="120" width="160" height="82" rx="26" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <!-- Eyes -->
          <circle class="paintable" cx="264" cy="154" r="18" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle cx="264" cy="154" r="7" fill="#1e293b"/>
          <circle class="paintable" cx="336" cy="154" r="18" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle cx="336" cy="154" r="7" fill="#1e293b"/>
          <!-- Cheeks -->
          <ellipse class="paintable" cx="242" cy="182" rx="12" ry="7" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
          <ellipse class="paintable" cx="358" cy="182" rx="12" ry="7" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
          <!-- Smile -->
          <path d="M278 182 Q300 198 322 182" fill="none" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>

          <!-- Neck -->
          <rect class="paintable" x="272" y="237" width="56" height="22" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Left Arm (Waving) -->
          <path class="paintable" d="M206 276 Q140 245 128 196 L156 188 Q168 228 214 252 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <circle class="paintable" cx="138" cy="182" r="22" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Right Arm -->
          <path class="paintable" d="M394 276 Q448 298 456 348 L428 354 Q420 314 386 298 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <circle class="paintable" cx="445" cy="364" r="22" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Body -->
          <rect class="paintable" x="206" y="256" width="188" height="148" rx="34" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Chest Shield -->
          <path class="paintable" d="M300 280 L352 298 V338 C352 364 328 380 300 390 C272 380 248 364 248 338 V298 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <!-- Heart inside Shield -->
          <path class="paintable" d="M300 356 C300 356 274 338 274 321 C274 312 282 306 290 306 C295 306 299 309 300 313 C301 309 305 306 310 306 C318 306 326 312 326 321 C326 338 300 356 300 356 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3.5" stroke-linejoin="round"/>

          <!-- Legs & Boots -->
          <rect class="paintable" x="238" y="404" width="38" height="44" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <rect class="paintable" x="324" y="404" width="38" height="44" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <rect class="paintable" x="224" y="440" width="60" height="28" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <rect class="paintable" x="316" y="440" width="60" height="28" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <g id="brushLayer"></g>
        </svg>
      `,
    },
    {
      id: "shield",
      title: "ჯადოსნური ფარი და ბოქლომი",
      emoji: "🛡️",
      svg: `
        <svg id="coloringSvg" viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
          <rect class="paintable bg-rect" x="8" y="8" width="584" height="484" rx="28" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Decorative Bubbles & Stars -->
          <path class="paintable" d="M90 95 L100 116 L124 120 L107 136 L111 160 L90 148 L69 160 L73 136 L56 120 L80 116 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <path class="paintable" d="M510 95 L520 116 L544 120 L527 136 L531 160 L510 148 L489 160 L493 136 L476 120 L500 116 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <circle class="paintable" cx="92" cy="340" r="24" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="508" cy="340" r="24" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Outer Shield -->
          <path class="paintable" d="M300 44 L456 102 V246 C456 352 384 416 300 452 C216 416 144 352 144 246 V102 Z" fill="#ffffff" stroke="#1e293b" stroke-width="5" stroke-linejoin="round"/>
          <!-- Inner Shield -->
          <path class="paintable" d="M300 78 L424 124 V242 C424 330 366 382 300 414 C234 382 176 330 176 242 V124 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>

          <!-- Padlock Shackle -->
          <path class="paintable" d="M250 206 V174 C250 142 272 122 300 122 C328 122 350 142 350 174 V206 H326 V175 C326 156 315 146 300 146 C285 146 274 156 274 175 V206 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Padlock Body -->
          <rect class="paintable" x="226" y="204" width="148" height="126" rx="26" fill="#ffffff" stroke="#1e293b" stroke-width="4.5"/>

          <!-- Cute Face on Padlock -->
          <circle cx="268" cy="246" r="8" fill="#1e293b"/>
          <circle cx="332" cy="246" r="8" fill="#1e293b"/>
          <path d="M286 254 Q300 266 314 254" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>

          <!-- Keyhole -->
          <path class="paintable" d="M300 270 C289 270 282 278 282 287 C282 293 286 298 291 301 L287 316 H313 L309 301 C314 298 318 293 318 287 C318 278 311 270 300 270 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>

          <!-- Bottom Banner -->
          <path class="paintable" d="M168 416 H432 L416 446 L432 472 H168 L184 446 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <text x="300" y="452" text-anchor="middle" font-family="Noto Sans Georgian, sans-serif" font-size="22" font-weight="800" fill="#1e293b">უსაფრთხო ფარი</text>
          <g id="brushLayer"></g>
        </svg>
      `,
    },
    {
      id: "monster",
      title: "ციფრული მონსტრი",
      emoji: "👾",
      svg: `
        <svg id="coloringSvg" viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
          <rect class="paintable bg-rect" x="8" y="8" width="584" height="484" rx="28" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Laptop Screen Frame -->
          <rect class="paintable" x="78" y="54" width="444" height="330" rx="24" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <rect class="paintable" x="102" y="78" width="396" height="282" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Tentacles -->
          <rect class="paintable" x="291" y="108" width="18" height="46" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <ellipse class="paintable" cx="300" cy="104" rx="20" ry="12" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <path class="paintable" d="M236 164 L194 128 L207 115 L249 152 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="195" cy="118" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <path class="paintable" d="M364 164 L406 128 L393 115 L351 152 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="405" cy="118" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <rect class="paintable" x="156" y="214" width="52" height="18" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <ellipse class="paintable" cx="152" cy="223" rx="12" ry="18" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <rect class="paintable" x="392" y="214" width="52" height="18" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <ellipse class="paintable" cx="448" cy="223" rx="12" ry="18" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <path class="paintable" d="M236 286 L196 322 L209 335 L249 298 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="196" cy="332" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <path class="paintable" d="M364 286 L404 322 L391 335 L351 298 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="404" cy="332" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Monster Body -->
          <circle class="paintable" cx="300" cy="224" r="88" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Spots -->
          <circle class="paintable" cx="252" cy="166" r="11" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>
          <circle class="paintable" cx="276" cy="154" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>
          <!-- Goofy Eyes -->
          <circle class="paintable" cx="272" cy="204" r="24" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle cx="276" cy="204" r="10" fill="#1e293b"/>
          <circle class="paintable" cx="332" cy="208" r="19" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle cx="329" cy="208" r="8" fill="#1e293b"/>
          <!-- Silly Mouth & Teeth -->
          <path class="paintable" d="M250 246 Q300 288 350 246 Q300 262 250 246 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <rect class="paintable" x="278" y="254" width="14" height="14" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
          <rect class="paintable" x="308" y="254" width="14" height="14" rx="2" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>

          <!-- Laptop Base -->
          <path class="paintable" d="M48 390 H552 L572 442 H28 Z" fill="#ffffff" stroke="#1e293b" stroke-width="5" stroke-linejoin="round"/>
          <rect class="paintable" x="242" y="406" width="116" height="22" rx="8" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>
          <g id="brushLayer"></g>
        </svg>
      `,
    },
    {
      id: "hero",
      title: "კიბერგმირი კომპიუტერთან",
      emoji: "💻",
      svg: `
        <svg id="coloringSvg" viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
          <rect class="paintable bg-rect" x="8" y="8" width="584" height="484" rx="28" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Clouds -->
          <path class="paintable" d="M62 114 C46 114 36 102 38 88 C40 75 52 67 65 70 C72 56 90 52 104 60 C116 55 134 64 136 79 C148 83 154 96 148 107 C142 115 132 114 62 114 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <path class="paintable" d="M466 114 C450 114 440 102 442 88 C444 75 456 67 469 70 C476 56 494 52 508 60 C520 55 538 64 540 79 C552 83 558 96 552 107 C546 115 536 114 466 114 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Big Shield Behind Kid -->
          <path class="paintable" d="M300 62 L434 112 V236 C434 328 372 384 300 416 C228 384 166 328 166 236 V112 Z" fill="#ffffff" stroke="#1e293b" stroke-width="5" stroke-linejoin="round"/>

          <!-- Kid Hair -->
          <path class="paintable" d="M236 168 C228 122 260 94 300 94 C340 94 372 122 364 168 C354 142 328 134 300 134 C272 134 246 142 236 168 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <!-- Kid Ears -->
          <circle class="paintable" cx="232" cy="182" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <circle class="paintable" cx="368" cy="182" r="14" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
          <!-- Kid Face -->
          <circle class="paintable" cx="300" cy="182" r="64" fill="#ffffff" stroke="#1e293b" stroke-width="4.5"/>
          <circle cx="276" cy="176" r="6" fill="#1e293b"/>
          <circle cx="324" cy="176" r="6" fill="#1e293b"/>
          <ellipse class="paintable" cx="264" cy="196" rx="10" ry="6" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
          <ellipse class="paintable" cx="336" cy="196" rx="10" ry="6" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
          <path d="M284 204 Q300 220 316 204" fill="none" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>

          <!-- Kid Shirt & Arms -->
          <path class="paintable" d="M226 254 C246 242 354 242 374 254 L394 342 H206 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>

          <!-- Laptop in Front -->
          <rect class="paintable" x="208" y="294" width="184" height="122" rx="16" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <path class="paintable" d="M300 322 L334 335 V360 C334 378 318 390 300 398 C282 390 266 378 266 360 V335 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3.5"/>

          <!-- Desk -->
          <rect class="paintable" x="48" y="424" width="504" height="36" rx="14" fill="#ffffff" stroke="#1e293b" stroke-width="4.5"/>
          <g id="brushLayer"></g>
        </svg>
      `,
    },
    {
      id: "medal",
      title: "30 ნოემბრის მედალი",
      emoji: "🏅",
      svg: `
        <svg id="coloringSvg" viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg">
          <rect class="paintable bg-rect" x="8" y="8" width="584" height="484" rx="28" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <!-- Ribbons -->
          <path class="paintable" d="M206 38 H282 L300 144 H240 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>
          <path class="paintable" d="M394 38 H318 L300 144 H360 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>
          <rect class="paintable" x="262" y="138" width="76" height="24" rx="10" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Outer Medal Scallop/Ring -->
          <circle class="paintable" cx="300" cy="290" r="138" fill="#ffffff" stroke="#1e293b" stroke-width="5"/>
          <circle class="paintable" cx="300" cy="290" r="110" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>

          <!-- Big Star inside Medal -->
          <path class="paintable" d="M300 198 L325 252 L384 260 L340 301 L351 360 L300 331 L249 360 L260 301 L216 260 L275 252 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4.5" stroke-linejoin="round"/>

          <!-- Side Stars -->
          <path class="paintable" d="M98 240 L108 262 L132 266 L114 282 L119 306 L98 294 L77 306 L82 282 L64 266 L88 262 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <path class="paintable" d="M502 240 L512 262 L536 266 L518 282 L523 306 L502 294 L481 306 L486 282 L468 266 L492 262 Z" fill="#ffffff" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>

          <text x="300" y="462" text-anchor="middle" font-family="Noto Sans Georgian, sans-serif" font-size="24" font-weight="800" fill="#1e293b">30 ნოემბერი • კიბერგმირი</text>
          <g id="brushLayer"></g>
        </svg>
      `,
    },
  ];

  class ColoringStudio {
    constructor() {
      this.activeTemplateId = TEMPLATES[0].id;
      this.activeColor = PALETTE[0].hex;
      this.mode = "fill"; // "fill" | "brush"
      this.brushSize = 12;
      this.history = []; // stack of undo actions
      this.savedStates = {}; // preserve artwork per template while in session
      this.isDrawing = false;
      this.currentStroke = null;
      this.boundEndStroke = () => this.finishStroke();
      window.addEventListener("mouseup", this.boundEndStroke);
      window.addEventListener("touchend", this.boundEndStroke);
      window.addEventListener("touchcancel", this.boundEndStroke);
    }

    finishStroke() {
      if (!this.isDrawing) return;
      this.isDrawing = false;
      if (this.currentStroke) {
        this.history.push({ type: "stroke", element: this.currentStroke });
        this.currentStroke = null;
        this.saveCurrentTemplateState();
      }
    }

    render(container) {
      const tpl = TEMPLATES.find((t) => t.id === this.activeTemplateId) || TEMPLATES[0];

      container.innerHTML = `
        <section class="coloring-page fade-in">
          <div class="section-header-card no-print">
            <div>
              <span class="badge-pill">🎨 შემოქმედებითი კუთხე</span>
              <h1 class="page-title">გასაფერადებლების გვერდი</h1>
              <p class="page-subtitle">აირჩიე ნახატი, დააწკაპუნე ფერზე და გააფერადე! შეგიძლია დაბეჭდო ან შეინახო შენი ნამუშევარი.</p>
            </div>
            <button id="backFromColoringBtn" class="btn btn-secondary" type="button">⬅️ თამაშში დაბრუნება</button>
          </div>

          <div class="coloring-template-bar no-print" role="tablist" aria-label="ნახატების არჩევა">
            ${TEMPLATES.map(
              (item) => `
              <button
                type="button"
                class="tpl-chip ${item.id === this.activeTemplateId ? "active" : ""}"
                data-tpl="${item.id}"
              >
                <span>${item.emoji}</span>
                <span>${item.title}</span>
              </button>
            `
            ).join("")}
          </div>

          <div class="coloring-workspace">
            <aside class="coloring-tools no-print">
              <div class="tool-group">
                <h3>🖌️ ხელსაწყო</h3>
                <div class="mode-toggle">
                  <button id="modeFillBtn" type="button" class="mode-btn ${this.mode === "fill" ? "active" : ""}">
                    🪣 შეღებვა
                  </button>
                  <button id="modeBrushBtn" type="button" class="mode-btn ${this.mode === "brush" ? "active" : ""}">
                    🖍️ ფანქარი
                  </button>
                </div>
              </div>

              <div class="tool-group">
                <h3>🌈 ფერები</h3>
                <div class="palette-grid">
                  ${PALETTE.map(
                    (c) => `
                    <button
                      type="button"
                      class="color-swatch ${c.hex === this.activeColor ? "active" : ""} ${c.hex === "#ffffff" ? "swatch-eraser" : ""}"
                      data-color="${c.hex}"
                      title="${c.name}"
                      aria-label="${c.name}"
                      style="background-color: ${c.hex};"
                    >
                      ${c.hex === "#ffffff" ? "🧽" : ""}
                    </button>
                  `
                  ).join("")}
                </div>
              </div>

              <div class="tool-group action-stack">
                <button id="undoColorBtn" type="button" class="btn btn-soft">↩️ დაბრუნება</button>
                <button id="clearColorBtn" type="button" class="btn btn-soft">🗑️ თავიდან</button>
                <button id="downloadColorBtn" type="button" class="btn btn-primary">💾 შენახვა</button>
                <button id="printColorBtn" type="button" class="btn btn-gold">🖨️ დაბეჭდვა</button>
              </div>
            </aside>

            <div class="coloring-canvas-card print-area">
              <div class="coloring-canvas-head">
                <span class="coloring-doc-title">${tpl.emoji} ${tpl.title} — „მე ვარ ინტერნეტის მცველი!“</span>
              </div>
              <div id="svgStage" class="svg-stage ${this.mode === "brush" ? "cursor-brush" : "cursor-fill"}">
                ${tpl.svg}
              </div>
            </div>
          </div>
        </section>
      `;

      this.restoreTemplateState();
      this.bindEvents(container);
    }

    saveCurrentTemplateState() {
      const svg = document.getElementById("coloringSvg");
      if (!svg) return;
      const fills = Array.from(svg.querySelectorAll(".paintable")).map((el) => el.getAttribute("fill") || "#ffffff");
      const brushLayer = svg.querySelector("#brushLayer");
      this.savedStates[this.activeTemplateId] = {
        fills,
        brushHTML: brushLayer ? brushLayer.innerHTML : "",
      };
    }

    restoreTemplateState() {
      const svg = document.getElementById("coloringSvg");
      const state = this.savedStates[this.activeTemplateId];
      if (!svg || !state) return;
      const paintables = svg.querySelectorAll(".paintable");
      paintables.forEach((el, idx) => {
        if (state.fills[idx]) {
          el.setAttribute("fill", state.fills[idx]);
        }
      });
      const brushLayer = svg.querySelector("#brushLayer");
      if (brushLayer && state.brushHTML) {
        brushLayer.innerHTML = state.brushHTML;
      }
    }

    bindEvents(container) {
      const backBtn = document.getElementById("backFromColoringBtn");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          window.SoundFX.playClick();
          this.saveCurrentTemplateState();
          if (window.CyberGame && typeof window.CyberGame.returnFromColoring === "function") {
            window.CyberGame.returnFromColoring();
          }
        });
      }

      container.querySelectorAll(".tpl-chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          window.SoundFX.playClick();
          this.saveCurrentTemplateState();
          this.activeTemplateId = btn.dataset.tpl;
          this.history = [];
          this.render(container);
        });
      });

      const modeFillBtn = document.getElementById("modeFillBtn");
      const modeBrushBtn = document.getElementById("modeBrushBtn");
      const svgStage = document.getElementById("svgStage");

      modeFillBtn.addEventListener("click", () => {
        window.SoundFX.playClick();
        this.mode = "fill";
        modeFillBtn.classList.add("active");
        modeBrushBtn.classList.remove("active");
        svgStage.classList.remove("cursor-brush");
        svgStage.classList.add("cursor-fill");
      });

      modeBrushBtn.addEventListener("click", () => {
        window.SoundFX.playClick();
        this.mode = "brush";
        modeBrushBtn.classList.add("active");
        modeFillBtn.classList.remove("active");
        svgStage.classList.remove("cursor-fill");
        svgStage.classList.add("cursor-brush");
      });

      container.querySelectorAll(".color-swatch").forEach((swatch) => {
        swatch.addEventListener("click", () => {
          window.SoundFX.playClick();
          this.activeColor = swatch.dataset.color;
          container.querySelectorAll(".color-swatch").forEach((s) => s.classList.remove("active"));
          swatch.classList.add("active");
        });
      });

      const svg = document.getElementById("coloringSvg");
      if (svg) {
        svg.addEventListener("click", (e) => {
          if (this.mode !== "fill") return;
          const target = e.target.closest(".paintable");
          if (!target) return;
          const prevFill = target.getAttribute("fill") || "#ffffff";
          if (prevFill === this.activeColor) return;
          this.history.push({ type: "fill", element: target, prevFill });
          target.setAttribute("fill", this.activeColor);
          window.SoundFX.playPaint();
          this.saveCurrentTemplateState();
        });

        const getPoint = (evt) => {
          const rect = svg.getBoundingClientRect();
          const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
          const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
          return {
            x: ((clientX - rect.left) / rect.width) * 600,
            y: ((clientY - rect.top) / rect.height) * 500,
          };
        };

        const startStroke = (evt) => {
          if (this.mode !== "brush") return;
          evt.preventDefault();
          const brushLayer = svg.querySelector("#brushLayer");
          if (!brushLayer) return;
          const pt = getPoint(evt);
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", this.activeColor);
          path.setAttribute("stroke-width", String(this.brushSize));
          path.setAttribute("stroke-linecap", "round");
          path.setAttribute("stroke-linejoin", "round");
          path.setAttribute("d", `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)} L ${(pt.x + 0.1).toFixed(1)} ${pt.y.toFixed(1)}`);
          brushLayer.appendChild(path);
          this.isDrawing = true;
          this.currentStroke = path;
        };

        const moveStroke = (evt) => {
          if (!this.isDrawing || !this.currentStroke) return;
          evt.preventDefault();
          const pt = getPoint(evt);
          const d = this.currentStroke.getAttribute("d");
          this.currentStroke.setAttribute("d", `${d} L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
        };

        svg.addEventListener("mousedown", startStroke);
        svg.addEventListener("mousemove", moveStroke);
        svg.addEventListener("touchstart", startStroke, { passive: false });
        svg.addEventListener("touchmove", moveStroke, { passive: false });
      }

      document.getElementById("undoColorBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        const last = this.history.pop();
        if (!last) return;
        if (last.type === "fill" && last.element) {
          last.element.setAttribute("fill", last.prevFill);
        } else if (last.type === "stroke" && last.element && last.element.parentNode) {
          last.element.parentNode.removeChild(last.element);
        }
        this.saveCurrentTemplateState();
      });

      document.getElementById("clearColorBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        const svgEl = document.getElementById("coloringSvg");
        if (!svgEl) return;
        svgEl.querySelectorAll(".paintable").forEach((el) => el.setAttribute("fill", "#ffffff"));
        const brushLayer = svgEl.querySelector("#brushLayer");
        if (brushLayer) brushLayer.innerHTML = "";
        this.history = [];
        this.saveCurrentTemplateState();
      });

      document.getElementById("printColorBtn").addEventListener("click", () => {
        window.SoundFX.playClick();
        window.print();
      });

      document.getElementById("downloadColorBtn").addEventListener("click", () => {
        window.SoundFX.playSuccess();
        this.downloadArtwork();
      });
    }

    downloadArtwork() {
      const svgEl = document.getElementById("coloringSvg");
      if (!svgEl) return;
      const serializer = new XMLSerializer();
      const svgStr = serializer.serializeToString(svgEl);
      const svgBlob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(svgBlob);

      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement("canvas");
          canvas.width = 1200;
          canvas.height = 1000;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const pngUrl = canvas.toDataURL("image/png");
          this.triggerDownload(pngUrl, `gasaperadebeli-${this.activeTemplateId}.png`);
        } catch (err) {
          // Fallback to clean SVG download if browser restricts canvas export on file://
          this.triggerDownload(url, `gasaperadebeli-${this.activeTemplateId}.svg`);
        }
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      };
      img.onerror = () => {
        this.triggerDownload(url, `gasaperadebeli-${this.activeTemplateId}.svg`);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      };
      img.src = url;
    }

    triggerDownload(href, filename) {
      const a = document.createElement("a");
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  window.ColoringApp = new ColoringStudio();
})();
