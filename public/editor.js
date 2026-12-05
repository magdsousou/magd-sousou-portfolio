(() => {
  const params = new URLSearchParams(location.search);
  if (params.get("edit") !== "1") return;

  const storageKey = "magd-portfolio-visual-edits-v1";
  let edits = {};
  try { edits = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch (_) { edits = {}; }
  let selected = null;
  let selectedKey = "";
  let dragMode = false;

  const style = document.createElement("style");
  style.textContent = `
    .ve-selected{outline:2px solid #ef6b42!important;outline-offset:4px!important;cursor:crosshair!important}
    .ve-panel{position:fixed;z-index:99999;top:14px;right:14px;width:min(340px,calc(100vw - 28px));max-height:calc(100vh - 28px);overflow:auto;background:#123d32;color:#f7f5ed;border:2px solid #e8f05a;border-radius:12px;padding:15px;font:13px/1.5 Arial,sans-serif;box-shadow:0 12px 40px #0004;direction:rtl}
    .ve-panel *{box-sizing:border-box}.ve-panel h3{font-size:16px;margin:0 0 8px}.ve-panel p{font-size:11px;color:#d7e1da;margin:0 0 12px}
    .ve-panel label{display:block;font-size:11px;margin:10px 0 4px;color:#e8f05a}
    .ve-panel textarea,.ve-panel input,.ve-panel select{width:100%;border:1px solid #8ca79a;border-radius:6px;padding:7px;background:#f7f5ed;color:#123d32;font:12px Arial}
    .ve-panel textarea{min-height:75px;resize:vertical}.ve-panel input[type=range]{padding:0;accent-color:#e8f05a}
    .ve-row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ve-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:12px}
    .ve-panel button{border:0;border-radius:7px;padding:9px 7px;background:#e8f05a;color:#123d32;font-weight:700;cursor:pointer;font-size:11px}
    .ve-panel button.secondary{background:#f7f5ed}.ve-panel button.active{background:#ef9b72}
    .ve-status{font-size:10px!important;margin-top:9px!important;color:#e8f05a!important}
    body.ve-editing{padding-top:0}
    @media(max-width:600px){.ve-panel{top:auto;bottom:10px;right:10px;width:min(320px,calc(100vw - 20px));max-height:55vh}}
  `;
  document.head.appendChild(style);

  const panel = document.createElement("aside");
  panel.className = "ve-panel";
  panel.innerHTML = `
    <h3>محرر الموقع البصري</h3>
    <p>اختر أي نص من الصفحة لتعديله. التغييرات محفوظة في هذا المتصفح فقط حتى تصدّرها وتنشرها.</p>
    <button type="button" id="ve-pick" class="secondary" style="width:100%">اختيار عنصر من الصفحة</button>
    <label>النص الحالي</label><textarea id="ve-text" placeholder="اختر نصاً أولاً"></textarea>
    <div class="ve-row">
      <div><label>حجم الخط: <b id="ve-size-value">16</b>px</label><input id="ve-size" type="range" min="8" max="140" value="16"></div>
      <div><label>عرض العنصر: <b id="ve-width-value">100</b>%</label><input id="ve-width" type="range" min="20" max="100" value="100"></div>
    </div>
    <div class="ve-row">
      <div><label>الإزاحة الأفقية: <b id="ve-x-value">0</b>px</label><input id="ve-x" type="range" min="-200" max="200" value="0"></div>
      <div><label>الإزاحة العمودية: <b id="ve-y-value">0</b>px</label><input id="ve-y" type="range" min="-200" max="200" value="0"></div>
    </div>
    <div class="ve-row">
      <div><label>المحاذاة</label><select id="ve-align"><option value="">تلقائي</option><option value="right">يمين</option><option value="center">وسط</option><option value="left">يسار</option></select></div>
      <div><label>لون النص</label><input id="ve-color" type="color" value="#123d32"></div>
    </div>
    <div class="ve-actions">
      <button type="button" id="ve-save">حفظ المعاينة</button>
      <button type="button" id="ve-export" class="secondary">تصدير التعديلات</button>
      <button type="button" id="ve-reset" class="secondary">إعادة ضبط العنصر</button>
      <button type="button" id="ve-close" class="secondary">إغلاق المحرر</button>
    </div>
    <p class="ve-status" id="ve-status">وضع التحرير مفعّل — لا تظهر هذه اللوحة للزوار.</p>
  `;
  document.body.appendChild(panel);
  document.body.classList.add("ve-editing");

  const $ = id => panel.querySelector("#" + id);
  const lang = () => document.documentElement.lang || "en";
  const candidates = "h1,h2,h3,h4,p,a,span,li,button,.section-index,.eyebrow,.fact-label,.about-label";
  const ignored = el => !el || panel.contains(el) || el.closest("header,footer,nav,script,style") && !el.matches("a") || el.matches("button,input,textarea,select") || !el.textContent.trim();
  const keyFor = el => el.dataset.editorKey || (el.dataset.editorKey = el.dataset.i18n ? "i18n:" + el.dataset.i18n : "node:" + el.tagName.toLowerCase() + ":" + [...el.classList].join(".") + ":" + [...document.querySelectorAll(candidates)].indexOf(el));
  const current = () => selected ? (edits[selectedKey + "|" + lang()] || {}) : {};

  function applyOne(el, key) {
    const data = edits[key + "|" + lang()];
    if (!data) return;
    if (typeof data.text === "string") {
      if (el.dataset.i18n) el.textContent = data.text;
      else el.textContent = data.text;
    }
    if (data.size) el.style.fontSize = data.size + "px";
    if (data.width) el.style.maxWidth = data.width + "%";
    if (data.x !== undefined || data.y !== undefined) el.style.translate = (data.x || 0) + "px " + (data.y || 0) + "px";
    if (data.align) el.style.textAlign = data.align;
    if (data.color) el.style.color = data.color;
  }
  function applyAll() {
    document.querySelectorAll(candidates).forEach(el => {
      if (ignored(el)) return;
      const key = keyFor(el);
      applyOne(el, key);
    });
  }
  function valuesToPanel() {
    const d = current();
    $("ve-text").value = d.text ?? (selected ? selected.innerText.trim() : "");
    $("ve-size").value = d.size || (selected ? Math.round(parseFloat(getComputedStyle(selected).fontSize)) : 16);
    $("ve-width").value = d.width || 100;
    $("ve-x").value = d.x || 0; $("ve-y").value = d.y || 0;
    $("ve-align").value = d.align || "";
    $("ve-color").value = d.color || "#123d32";
    ["size","width","x","y"].forEach(k => $( "ve-"+k+"-value").textContent = $("ve-"+k).value);
  }
  function updateStyle(field, value) {
    if (!selected) return;
    const d = {...current(), [field]: value};
    edits[selectedKey + "|" + lang()] = d;
    applyOne(selected, selectedKey);
    if (field === "size" || field === "width" || field === "x" || field === "y") $("ve-"+field+"-value").textContent = value;
  }
  function saveText() {
    if (!selected) return;
    updateStyle("text", $("ve-text").value);
    selected.textContent = $("ve-text").value;
  }

  $("ve-pick").addEventListener("click", () => {
    dragMode = false;
    $("ve-pick").classList.add("active");
    $("ve-status").textContent = "انقر على النص الذي تريد تعديله.";
  });
  document.addEventListener("click", e => {
    if (!$("ve-pick").classList.contains("active") || panel.contains(e.target)) return;
    const el = e.target.closest(candidates);
    if (ignored(el)) return;
    if (selected) selected.classList.remove("ve-selected");
    selected = el; selectedKey = keyFor(el); selected.classList.add("ve-selected");
    $("ve-pick").classList.remove("active");
    $("ve-status").textContent = "العنصر المحدد: " + selectedKey + " · اللغة: " + (lang()==="ar"?"العربية":"English");
    valuesToPanel();
    e.preventDefault(); e.stopPropagation();
  }, true);

  $("ve-text").addEventListener("input", saveText);
  ["size","width","x","y"].forEach(k => $("ve-"+k).addEventListener("input", e => updateStyle(k, Number(e.target.value))));
  $("ve-align").addEventListener("change", e => updateStyle("align", e.target.value));
  $("ve-color").addEventListener("input", e => updateStyle("color", e.target.value));
  $("ve-save").addEventListener("click", () => { localStorage.setItem(storageKey, JSON.stringify(edits)); $("ve-status").textContent = "تم حفظ المعاينة على هذا المتصفح."; });
  $("ve-reset").addEventListener("click", () => {
    if (!selected) return;
    delete edits[selectedKey + "|" + lang()];
    selected.removeAttribute("style"); selected.classList.remove("ve-selected");
    selected = null; selectedKey = ""; valuesToPanel();
    $("ve-status").textContent = "أعيد ضبط العنصر المحدد.";
  });
  $("ve-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(edits, null, 2)], {type:"application/json"});
    const url = URL.createObjectURL(blob); const a = document.createElement("a");
    a.href = url; a.download = "magd-portfolio-edits.json"; a.click(); URL.revokeObjectURL(url);
    $("ve-status").textContent = "تم تصدير ملف التعديلات. أرسله هنا لننشره على الموقع.";
  });
  $("ve-close").addEventListener("click", () => { location.href = location.pathname + location.hash; });
  window.addEventListener("portfolio:languagechange", () => { applyAll(); if(selected) valuesToPanel(); });
  applyAll();
})();
