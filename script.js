const LANGS = {"en":"English","hi":"Hindi","bn":"Bengali","ta":"Tamil","te":"Telugu","mr":"Marathi","gu":"Gujarati","ur":"Urdu",
  "es":"Spanish","fr":"French","de":"German","it":"Italian","pt":"Portuguese","nl":"Dutch","ru":"Russian","tr":"Turkish",
  "ar":"Arabic","ja":"Japanese","ko":"Korean","zh-CN":"Chinese (Simplified)"};
const $ = id => document.getElementById(id);
const src = $("src"), tgt = $("tgt"), input = $("input"), output = $("output"), status = $("status");

// ---- setup ----
src.innerHTML = '<option value="Autodetect">Detect language</option>';
for (const [c, n] of Object.entries(LANGS)) { src.add(new Option(n, c)); tgt.add(new Option(n, c)); }
src.value = "Autodetect"; tgt.value = "hi";
setEmpty();

function setEmpty() { output.textContent = "Your translation appears here."; output.classList.add("empty"); }
function speechLang(code) { return code === "Autodetect" ? "en-US" : code; }

// ---- translate (MyMemory free API) ----
async function translate() {
  const text = input.value.trim();
  $("detected").textContent = "";
  if (!text) { setEmpty(); status.textContent = ""; return; }
  if (src.value === tgt.value) { show(text); return; }
  status.textContent = "Translating…";
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${src.value}|${tgt.value}`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.responseStatus !== 200) throw new Error(data.responseDetails || "Translation failed");
    show(data.responseData.translatedText);
    const det = data.responseData.detectedLanguage;
    if (src.value === "Autodetect" && det) $("detected").textContent = "Detected: " + (LANGS[det] || det);
    saveHistory(text, data.responseData.translatedText);
    status.textContent = "";
  } catch (err) {
    status.textContent = navigator.onLine ? "Could not translate. Try again." : "You are offline.";
  }
}
function show(t) { output.classList.remove("empty"); output.textContent = t; }

// ---- speech ----
function speak(text, lang) {
  if (!text || !("speechSynthesis" in window)) { status.textContent = "Speech is not supported in this browser."; return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = speechLang(lang); speechSynthesis.speak(u);
}
$("speakSrc").onclick = () => speak(input.value, src.value);
$("speakTgt").onclick = () => !output.classList.contains("empty") && speak(output.textContent, tgt.value);

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
$("mic").onclick = () => {
  if (!SR) { status.textContent = "Voice input needs Chrome or Edge."; return; }
  const r = new SR(); r.lang = speechLang(src.value);
  $("mic").classList.add("live");
  r.onresult = e => { input.value = e.results[0][0].transcript; updateCount(); translate(); };
  r.onend = r.onerror = () => $("mic").classList.remove("live");
  r.start();
};

// ---- controls ----
$("go").onclick = translate;
$("swap").onclick = () => {
  if (src.value === "Autodetect") return;
  [src.value, tgt.value] = [tgt.value, src.value];
  if (!output.classList.contains("empty")) input.value = output.textContent;
  updateCount(); translate();
};
$("clear").onclick = () => { input.value = ""; updateCount(); setEmpty(); $("detected").textContent = ""; input.focus(); };
$("copy").onclick = async () => {
  if (output.classList.contains("empty")) return;
  try { await navigator.clipboard.writeText(output.textContent); status.textContent = "Copied!"; }
  catch { status.textContent = "Copy failed."; }
  setTimeout(() => status.textContent = "", 1500);
};
function updateCount() { $("count").textContent = `${input.value.length} / 500`; }
let timer; input.oninput = () => { updateCount(); clearTimeout(timer); timer = setTimeout(translate, 700); };
src.onchange = tgt.onchange = translate;

// ---- history (localStorage) ----
const KEY = "babel-history";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
function saveHistory(from, to) {
  const h = load().filter(x => x.from !== from || x.lang !== tgt.value);
  h.unshift({ from, to, lang: tgt.value });
  try { localStorage.setItem(KEY, JSON.stringify(h.slice(0, 8))); } catch {}
  renderHistory();
}
function renderHistory() {
  const list = $("histList"), h = load(); list.innerHTML = "";
  if (!h.length) { list.innerHTML = '<li class="empty">Nothing yet. Your translations will be saved here.</li>'; return; }
  h.forEach(x => {
    const li = document.createElement("li");
    const a = document.createElement("span"), b = document.createElement("span");
    a.textContent = x.from; b.textContent = x.to;
    li.append(a, b);
    li.onclick = () => { input.value = x.from; tgt.value = x.lang; updateCount(); show(x.to); window.scrollTo({ top: 0, behavior: "smooth" }); };
    list.append(li);
  });
}
$("clearHist").onclick = () => { try { localStorage.removeItem(KEY); } catch {} renderHistory(); };
renderHistory();

// ---- one small flourish: rotating greeting ----
const hellos = ["Hello", "नमस्ते", "Hola", "Bonjour", "こんにちは", "Ciao", "مرحبا", "Hallo"];
let i = 0; const hello = $("hello");
if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
  setInterval(() => { hello.style.animation = "none"; void hello.offsetWidth; hello.style.animation = ""; hello.textContent = hellos[++i % hellos.length]; }, 2500);
