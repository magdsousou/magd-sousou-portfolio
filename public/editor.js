(() => {
  const params = new URLSearchParams(location.search);
  if (params.get("edit") !== "1") return;
  const STORAGE = "magd-portfolio-visual-edits-v2";
  let edits = {};
  try { edits = JSON.parse(localStorage.getItem(STORAGE) || "{}"); } catch (_) {}
  let selected = null, selectedKey = "", selectedOriginalStyle = null, dragging = false, startPoint = null;
  let undoStack = [], redoStack = [];
  const language = () => document.documentElement.lang || "en";
  const clone = value => JSON.parse(JSON.stringify(value));
  const saveHistory = () => { undoStack.push(clone(edits)); if (undoStack.length > 60) undoStack.shift(); redoStack = []; };
  const stage = document.createElement("div"); stage.className = "editor-stage";
  const page = document.createElement("div"); page.className = "editor-page";
  [...document.body.children].filter(el => el.tagName !== "SCRIPT").forEach(el => page.appendChild(el));
  stage.appendChild(page); document.body.appendChild(stage); document.body.classList.add("canva-editor-mode");
  const keyFor = el => {
    if (el.dataset.editorKey) return el.dataset.editorKey;
    const path = []; let node = el;
    while (node && node !== page) { const parent = node.parentElement; if (!parent) break; path.unshift([...parent.children].indexOf(node)); node = parent; }
    el.dataset.editorKey = "el:" + path.join("."); return el.dataset.editorKey;
  };
  const key = () => selectedKey + "|" + language();
  const current = () => selected ? (edits[key()] || {}) : {};
  const isImage = el => el.matches("img,figure,.discipline-art,.project-mark");
  const candidates = "h1,h2,h3,h4,p,a,span,li,button,img,figure,.discipline-art,.project-mark,.section-index,.eyebrow,.fact-label,.about-label";
  const isUI = el => !el || shell.contains(el) || (el.closest("header,footer,nav") && !el.matches("a")) || el.matches("input,textarea,select") || (!el.textContent.trim() && !el.matches("img,figure,.discipline-art,.project-mark"));
  function apply(el, k) {
    const d = edits[k + "|" + language()]; if (!d) return;
    if (d.text !== undefined && !isImage(el)) el.textContent = d.text;
    if (d.size) el.style.fontSize = d.size + "px";
    if (d.width) { el.style.width = d.width + "%"; el.style.maxWidth = "none"; }
    if (d.x !== undefined || d.y !== undefined) el.style.translate = (d.x || 0) + "px " + (d.y || 0) + "px";
    if (d.align) el.style.textAlign = d.align;
    if (d.color) el.style.color = d.color;
    if (d.font) el.style.fontFamily = '"' + d.font + '", sans-serif';
  }
  function applyAll() { page.querySelectorAll(candidates).forEach(el => { if (!isUI(el)) apply(el, keyFor(el)); }); }
  const shell = document.createElement("div"); shell.className = "canva-editor";
  shell.innerHTML = '<header class="ce-topbar"><a class="ce-brand" href="/" title="Portfolio">MS<span>.</span><small>STUDIO</small></a><div class="ce-doc-title"><strong>Portfolio editor</strong><span>Visual workspace</span></div><div class="ce-top-actions"><button data-action="undo" title="Undo">↶</button><button data-action="redo" title="Redo">↷</button><button data-action="save" class="ce-save">Save</button><button data-action="export">Export</button><button data-action="close" class="ce-close">Exit editor</button></div></header><aside class="ce-tools"><button class="is-active" data-tool="select"><span>↖</span><small>Select</small></button><button data-tool="text"><span>T</span><small>Add text</small></button><button data-tool="image"><span>▧</span><small>Images</small></button><div class="ce-tool-spacer"></div><button data-tool="help"><span>?</span><small>Help</small></button></aside><aside class="ce-inspector"><div class="ce-inspector-head"><span>DESIGN</span><b id="ce-selection-label">Nothing selected</b></div><div class="ce-empty" id="ce-empty"><div class="ce-empty-icon">✳</div><strong>Select an element</strong><p>Click any text or image on the page to edit it. Drag it to reposition.</p></div><div id="ce-properties" hidden><label>Text content</label><textarea id="ce-text" rows="4" placeholder="Select a text element"></textarea><div class="ce-control-row"><label>Font</label><select id="ce-font"><option value="">Original</option><option value="DM Sans">DM Sans</option><option value="Playfair Display">Playfair Display</option><option value="IBM Plex Sans Arabic">IBM Plex Sans Arabic</option><option value="Archivo Black">Archivo Black</option></select></div><div class="ce-control"><div><label>Font size</label><output id="ce-size-out">16 px</output></div><input id="ce-size" type="range" min="8" max="160" value="16"></div><div class="ce-control"><div><label>Element width</label><output id="ce-width-out">100%</output></div><input id="ce-width" type="range" min="10" max="100" value="100"></div><div class="ce-control-row"><label>Text colour</label><input id="ce-color" type="color" value="#123d32"></div><div class="ce-control-row"><label>Alignment</label><select id="ce-align"><option value="">Original</option><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select></div><div class="ce-control-row"><label>Position</label><span class="ce-position"><input id="ce-x" type="number" aria-label="Horizontal position" value="0"><input id="ce-y" type="number" aria-label="Vertical position" value="0"></span></div><div class="ce-inspector-actions"><button data-action="reset">Reset element</button><button data-action="delete" class="ce-danger">Remove added text</button></div></div><div class="ce-hint"><b>TIP</b><p>Double-click a text element to edit it directly. Use the width control to resize it, or drag it anywhere on the page.</p></div></aside><div class="ce-statusbar"><span id="ce-status">All changes are local until saved or exported.</span><span>MAGD SOUSOU · EDIT MODE</span></div><div class="ce-toast" id="ce-toast" aria-live="polite"></div>';
  document.body.appendChild(shell);
  const $ = id => shell.querySelector("#" + id);
  function toast(message) { $("ce-toast").textContent = message; $("ce-toast").classList.add("show"); clearTimeout(toast.timer); toast.timer = setTimeout(() => $("ce-toast").classList.remove("show"), 2200); }
  function update(field, value) { if (!selected) return; saveHistory(); edits[key()] = { ...current(), [field]: value }; apply(selected, selectedKey); updateInspector(); }
  function updateInspector() {
    const d = current(); $("ce-empty").hidden = !!selected; $("ce-properties").hidden = !selected;
    $("ce-selection-label").textContent = selected ? (isImage(selected) ? "Image / visual element" : selected.tagName.toLowerCase() + " · text") : "Nothing selected";
    if (!selected) return;
    $("ce-text").value = d.text ?? (isImage(selected) ? "" : selected.innerText.trim()); $("ce-text").disabled = isImage(selected);
    $("ce-font").value = d.font || ""; $("ce-size").value = d.size || Math.round(parseFloat(getComputedStyle(selected).fontSize)) || 16;
    $("ce-width").value = d.width || 100; $("ce-color").value = d.color || "#123d32"; $("ce-align").value = d.align || "";
    $("ce-x").value = d.x || 0; $("ce-y").value = d.y || 0; $("ce-size-out").textContent = $("ce-size").value + " px"; $("ce-width-out").textContent = $("ce-width").value + "%";
  }
  function select(el) { if (selected) selected.classList.remove("ce-selected"); selected = el; selectedKey = keyFor(el); selectedOriginalStyle = selected ? selected.getAttribute("style") : null; if (selected) selected.classList.add("ce-selected"); updateInspector(); }
  function restoreHistory(source, target) { if (!source.length) return; target.push(clone(edits)); edits = source.pop(); applyAll(); if (selected) selected.classList.remove("ce-selected"); selected = null; selectedKey = ""; updateInspector(); toast("Change history updated"); }
  function addText() {
    const block = document.createElement("p"); block.className = "ce-added-text"; block.textContent = "Double-click to edit this text";
    block.style.cssText = "font:500 24px/1.5 'DM Sans',sans-serif;color:#123d32;padding:24px;margin:24px auto;max-width:700px;border:1px dashed #8ebcf4;min-height:60px";
    block.dataset.editorAdded = "true"; const target = selected && selected.closest("section") ? selected.closest("section") : page.querySelector("main") || page;
    target.appendChild(block); select(block); toast("Text block added to the page");
  }
  function startDrag(event, el) {
    if (event.button !== 0 || shell.contains(event.target)) return;
    const d = edits[keyFor(el) + "|" + language()] || {}; saveHistory(); dragging = true;
    startPoint = { x:event.clientX, y:event.clientY, ox:d.x || 0, oy:d.y || 0, el }; el.classList.add("ce-dragging"); event.preventDefault();
  }
  page.addEventListener("pointerdown", event => { const el = event.target.closest(candidates); if (!isUI(el)) { select(el); startDrag(event, el); } });
  document.addEventListener("pointermove", event => {
    if (!dragging || !startPoint) return;
    const dx = Math.round(event.clientX - startPoint.x), dy = Math.round(event.clientY - startPoint.y);
    edits[key()] = { ...current(), x:startPoint.ox + dx, y:startPoint.oy + dy }; apply(selected, selectedKey);
    $("ce-x").value = startPoint.ox + dx; $("ce-y").value = startPoint.oy + dy;
  });
  document.addEventListener("pointerup", () => { if (!dragging) return; dragging = false; if (startPoint) startPoint.el.classList.remove("ce-dragging"); startPoint = null; updateInspector(); });
  page.addEventListener("dblclick", event => { const el = event.target.closest(candidates); if (!isUI(el) && !isImage(el)) { select(el); $("ce-text").focus(); $("ce-text").select(); } });
  shell.addEventListener("click", event => {
    const action = event.target.closest("[data-action]")?.dataset.action, tool = event.target.closest("[data-tool]")?.dataset.tool;
    if (tool === "text") addText(); if (tool === "select") toast("Click an element on the page to select it"); if (tool === "image") toast("Select an image on the page to resize or reposition it"); if (tool === "help") toast("Select · drag to move · edit text in the right panel · save your changes");
    if (!action) return;
    if (action === "undo") restoreHistory(undoStack, redoStack); if (action === "redo") restoreHistory(redoStack, undoStack);
    if (action === "save") { localStorage.setItem(STORAGE, JSON.stringify(edits)); toast("Saved in this browser"); }
    if (action === "export") { const blob = new Blob([JSON.stringify(edits, null, 2)], {type:"application/json"}); const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.download = "magd-portfolio-design.json"; a.click(); URL.revokeObjectURL(url); toast("Design file exported"); }
    if (action === "close") location.href = location.pathname + location.hash;
    if (action === "reset" && selected) { saveHistory(); delete edits[key()]; if (selectedOriginalStyle === null) selected.removeAttribute("style"); else selected.setAttribute("style", selectedOriginalStyle); selected.classList.remove("ce-selected"); selected = null; selectedKey = ""; selectedOriginalStyle = null; updateInspector(); toast("Element restored to original style"); }
    if (action === "delete" && selected?.dataset.editorAdded === "true") { saveHistory(); selected.remove(); edits.__addedBlocks = (edits.__addedBlocks || []).filter(item => item.blockKey !== selectedKey); selected = null; selectedKey = ""; updateInspector(); toast("Text block removed"); }
  });
  $("ce-text").addEventListener("input", e => { if (!selected) return; edits[key()] = { ...current(), text:e.target.value }; if (selected.dataset.editorAdded === "true") { const item = (edits.__addedBlocks || []).find(item => item.blockKey === selectedKey); if (item) item.text = e.target.value; } selected.textContent = e.target.value; });
  $("ce-font").addEventListener("change", e => update("font", e.target.value));
  $("ce-size").addEventListener("input", e => { $("ce-size-out").textContent = e.target.value + " px"; if (selected) { edits[key()] = {...current(),size:Number(e.target.value)}; apply(selected,selectedKey); } });
  $("ce-width").addEventListener("input", e => { $("ce-width-out").textContent = e.target.value + "%"; if (selected) { edits[key()] = {...current(),width:Number(e.target.value)}; apply(selected,selectedKey); } });
  $("ce-color").addEventListener("input", e => { if (selected) { edits[key()] = {...current(),color:e.target.value}; apply(selected,selectedKey); } });
  $("ce-align").addEventListener("change", e => update("align", e.target.value));
  ["x","y"].forEach(axis => $("ce-"+axis).addEventListener("change", e => update(axis, Number(e.target.value))));
  window.addEventListener("portfolio:languagechange", () => { applyAll(); if (selected) updateInspector(); });
  applyAll(); updateInspector();
})();