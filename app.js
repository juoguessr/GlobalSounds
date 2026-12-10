/* GlobalSound — globe collaboratif des musiques du monde */
const CFG = window.MUSICMAPS_CONFIG || {};
const hasHf = Boolean(CFG.hfDataset && CFG.hfReadUrl);
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const hfHeaders = () => (CFG.anonKey ? { apikey: CFG.anonKey, Authorization: `Bearer ${CFG.anonKey}` } : {});

/* ---------- Langue / language ---------- */
const I18N = { fr: {"tagline": "musiques du monde · collaboratif", "search": "Chercher un pays…", "subdivs": "Subdivisions", "randomCountry": "Pays au hasard", "addAnywhere": "+ Ajouter un morceau", "none": "aucun morceau", "country": "Pays", "listen": "Écouter", "addTab": "Ajouter un morceau", "from": "De", "to": "à", "genre": "Genre", "order": "Ordre", "desc": "récent → ancien", "asc": "ancien → récent", "playRandom": "▶ Morceau au hasard", "playAll": "Tout lire", "empty": "Aucun morceau ici pour l’instant. Soyez le premier à en ajouter un !", "srcLabel": "Lien du morceau (ytify, YouTube Music, YouTube, SoundCloud, Bandcamp, Spotify, Deezer…)", "fileLabel": "… ou un fichier audio (MP3, OGG, M4A, FLAC — 25 Mo max)", "rights": "J’ai le droit de partager ce fichier (ma création, musique libre de droits ou sous licence libre).", "mbLabel": "Lien MusicBrainz (facultatif, complète les infos)", "countryField": "Pays du morceau", "title": "Titre", "artist": "Artiste / groupe", "year": "Année", "language": "Langue", "langPh": "ex. wolof, portugais", "genres": "Genres (séparés par des virgules)", "subdivField": "Subdivision (facultatif)", "nick": "Votre pseudo (facultatif)", "publish": "Publier sur la carte", "download": "Télécharger le fichier ↓", "noStorage": "l’envoi de fichiers nécessite un espace de stockage configuré (voir README).", "loadingSubs": "Chargement des subdivisions…", "tracks": "morceaux", "countries": "pays", "tracksN": "morceau(x)", "localStore": "stockage local (aucune base configurée)", "readingMeta": "Lecture des infos du morceau…", "ytifyOk": "Le morceau sera lu dans le lecteur du site.", "readingMB": "Lecture de MusicBrainz…", "notAudio": "Ce fichier n’est pas un fichier audio.", "badYear": "Année invalide.", "uploading": "Envoi du fichier audio…", "publishing": "Publication…", "thanks": "Merci ! Le morceau est sur la carte.", "error": "Erreur : ", "open": "Ouvrir", "wholeCountry": "— tout le pays —", "subdivision": "Subdivision", "all": "tous", "badLink": "Lien non reconnu.", "badMB": "Lien MusicBrainz non reconnu (recording, release ou release-group).", "tooBig": "Fichier trop lourd (25 Mo maximum).", "confirmRights": "Confirmez que vous avez le droit de partager ce fichier.", "needLink": "Ajoutez un lien valide ou un fichier audio.", "needGenre": "Indiquez au moins un genre.", "needCountry": "Choisissez le pays du morceau.", "chooseCountry": "— choisir un pays —", "newTrack": "Nouveau morceau", "addTrack": "Ajouter un morceau", "globeStates": "Globe : États", "globePeoples": "Globe : peuples minoritaires (GeoEPR)"}, en: {"tagline": "world music · collaborative", "search": "Search a country…", "subdivs": "Subdivisions", "randomCountry": "Random country", "addAnywhere": "+ Add a track", "none": "no tracks", "country": "Country", "listen": "Listen", "addTab": "Add a track", "from": "From", "to": "to", "genre": "Genre", "order": "Order", "desc": "newest → oldest", "asc": "oldest → newest", "playRandom": "▶ Random track", "playAll": "Play all", "empty": "No tracks here yet. Be the first to add one!", "srcLabel": "Track link (ytify, YouTube Music, YouTube, SoundCloud, Bandcamp, Spotify, Deezer…)", "fileLabel": "… or an audio file (MP3, OGG, M4A, FLAC — 25 MB max)", "rights": "I have the right to share this file (my own work, royalty-free or openly licensed music).", "mbLabel": "MusicBrainz link (optional, fills in the details)", "countryField": "Country of the track", "title": "Title", "artist": "Artist / band", "year": "Year", "language": "Language", "langPh": "e.g. Wolof, Portuguese", "genres": "Genres (comma-separated)", "subdivField": "Subdivision (optional)", "nick": "Your nickname (optional)", "publish": "Publish on the map", "download": "Download file ↓", "noStorage": "file upload needs a configured storage space (see README).", "loadingSubs": "Loading subdivisions…", "tracks": "tracks", "countries": "countries", "tracksN": "track(s)", "localStore": "local storage (no database configured)", "readingMeta": "Reading track details…", "ytifyOk": "The track will play in the site player.", "readingMB": "Reading MusicBrainz…", "notAudio": "This file is not an audio file.", "badYear": "Invalid year.", "uploading": "Uploading audio file…", "publishing": "Publishing…", "thanks": "Thanks! The track is on the map.", "error": "Error: ", "open": "Open", "wholeCountry": "— whole country —", "subdivision": "Subdivision", "all": "all", "badLink": "Link not recognised.", "badMB": "MusicBrainz link not recognised (recording, release or release-group).", "tooBig": "File too large (25 MB max).", "confirmRights": "Please confirm you have the right to share this file.", "needLink": "Add a valid link or an audio file.", "needGenre": "Enter at least one genre.", "needCountry": "Choose the track’s country.", "chooseCountry": "— choose a country —", "newTrack": "New track", "addTrack": "Add a track", "globeStates": "Globe: States", "globePeoples": "Globe: minority peoples (GeoEPR)"} };
I18N.fr.found = (a, b) => `Trouvé : « ${a} » (${b}). Vérifiez et complétez.`; I18N.en.found = (a, b) => `Found: “${a}” (${b}). Check and complete.`;
I18N.fr.notFound = (p) => `Plateforme : ${p}. Infos non trouvées automatiquement, remplissez-les.`; I18N.en.notFound = (p) => `Platform: ${p}. Details not found automatically, please fill them in.`;
let LANG = localStorage.getItem("gs_lang") || (/^fr/i.test(navigator.language || "") ? "fr" : "en");
function tr(k, ...a) { const v = (I18N[LANG] || I18N.fr)[k] ?? I18N.fr[k] ?? k; return typeof v === "function" ? v(...a) : v; }
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = tr(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = tr(el.dataset.i18nPh)));
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === LANG));
}
document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => { LANG = b.dataset.lang; localStorage.setItem("gs_lang", LANG); applyLang(); if (countries.length) { fillCountrySel(); updateStats(); if (sel) { renderPanel(); fillSubdivSelect(); } } }));
applyLang();

/* ---------- Storage (Hugging Face only; no local or database fallback) ---------- */
const store = {
  async all() {
    if (!hasHf) throw new Error("Hugging Face dataset is not configured.");
    const r = await fetch(CFG.hfReadUrl, { cache: "no-store" });
    if (!r.ok) throw new Error(`Hugging Face: HTTP ${r.status}`);
    return (await r.text()).split(/\r?\n/).filter((line) => line.trim()).map((line) => JSON.parse(line));
  },
  async add(row, file) {
    if (!hasHf || !CFG.hfApiUrl) throw new Error("Hugging Face publication is not configured.");
    let r;
    if (file) {
      const fd = new FormData();
      fd.append("track", JSON.stringify(row));
      fd.append("file", file, file.name);
      r = await fetch(CFG.hfApiUrl, { method: "POST", headers: hfHeaders(), body: fd });
    } else {
      r = await fetch(CFG.hfApiUrl, { method: "POST", headers: { ...hfHeaders(), "Content-Type": "application/json" }, body: JSON.stringify({ track: row }) });
    }
    const j = await r.json();
    if (!r.ok) throw new Error(j.error || `HTTP ${r.status}`);
    if (j.repo && j.repo !== CFG.hfDataset) throw new Error("Publication relay points to a different Hugging Face dataset.");
    if (!j.track) throw new Error("Hugging Face publication was not confirmed.");
    return j.track;
  },
};

/* ---------- Link parsing & metadata ---------- */
const YTID = /^[\w-]{11}$/;
function ytIdFrom(str) {
  if (!str) return null; str = String(str).trim();
  if (YTID.test(str)) return str;
  try { const u = new URL(str.startsWith("http") ? str : "https://www.youtube.com" + (str.startsWith("/") ? "" : "/") + str);
    const v = u.searchParams.get("v") || u.searchParams.get("s"); if (v && YTID.test(v.slice(0, 11))) return v.slice(0, 11);
    if (/youtu\.be$/.test(u.hostname)) { const id = u.pathname.slice(1, 12); if (YTID.test(id)) return id; }
    const m = u.pathname.match(/\/(?:embed|shorts|live|watch|s|v)\/([\w-]{11})/); if (m) return m[1];
  } catch {}
  const m = str.match(/(?:v=|s=|youtu\.be\/|\/s\/|\/embed\/|\/shorts\/)([\w-]{11})/); return m ? m[1] : null;
}
/* ytify links: /s/ID, /?s=ID, /?v=ID, /?url=<youtube link>, /?text=<youtube link>, /?e=/s/ID, or any 11-char segment */
function ytifyId(u) {
  for (const k of ["s", "v", "id"]) { const v = u.searchParams.get(k); if (v && YTID.test(v.slice(0, 11))) return v.slice(0, 11); }
  for (const k of ["url", "text", "e", "q"]) { const id = ytIdFrom(u.searchParams.get(k)); if (id) return id; }
  const seg = u.pathname.split("/").filter(Boolean).reverse().find((x) => YTID.test(x) && /\d|[A-Z_-]/.test(x)); if (seg) return seg;
  return ytIdFrom(decodeURIComponent(u.href.replace(/^https?:\/\/[^/]+/, "")));
}
function parseLink(url) {
  let u; try { u = new URL(url.trim()); } catch { return null; }
  const h = u.hostname.replace(/^www\.|^m\./, "");
  if (h.includes("ytify")) return { platform: "ytify", embed_id: ytifyId(u), url: u.href };
  if (/(^|\.)youtube\.com$|^youtu\.be$/.test(h)) {
    const id = h === "youtu.be" ? u.pathname.slice(1) : u.searchParams.get("v") || (u.pathname.match(/\/(embed|shorts|live)\/([\w-]{11})/) || [])[2];
    return id ? { platform: h.startsWith("music.") ? "youtube_music" : "youtube", embed_id: id.slice(0, 11), url: u.href } : null;
  }
  if (h === "open.spotify.com") { const m = u.pathname.match(/\/(track|album|playlist)\/(\w+)/); return m ? { platform: "spotify", embed_id: m[1] + "/" + m[2], url: u.href } : null; }
  if (h.endsWith("soundcloud.com")) return { platform: "soundcloud", embed_id: null, url: u.href };
  if (h.endsWith("deezer.com")) { const m = u.pathname.match(/track\/(\d+)/); return { platform: "deezer", embed_id: m ? m[1] : null, url: u.href }; }
  if (h.endsWith("bandcamp.com")) return { platform: "bandcamp", embed_id: null, embed_kind: u.pathname.includes("/album/") ? "album" : "track", url: u.href };
  if (h.endsWith("music.apple.com")) return { platform: "apple_music", embed_id: u.pathname, url: u.href };
  return { platform: "other", embed_id: null, url: u.href };
}

async function oembed(url) {
  if (CFG.metadataApiUrl && /ytify\.pp\.ua|youtube\.com|youtu\.be|soundcloud\.com|bandcamp\.com/.test(url)) {
    try { const r = await fetch(CFG.metadataApiUrl + "?url=" + encodeURIComponent(url), { headers: hfHeaders() }); const j = await r.json(); if (j.metadata) return { ...j.metadata, warning: r.ok ? "" : j.error }; } catch {}
  }
  if (/youtube\.com|youtu\.be/.test(url)) { try { const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(url)); if (r.ok) { const j = await r.json(); j.provider_name = j.provider_name || "YouTube"; return j; } } catch {} }
  try { const r = await fetch("https://noembed.com/embed?url=" + encodeURIComponent(url)); const j = await r.json(); return j.error ? null : j; } catch { return null; }
}
function splitTitle(raw, author) {
  let title = (raw || "").replace(/\s*[\(\[](official|clip|lyric|audio|video|music video|hd|4k)[^\)\]]*[\)\]]/gi, "").trim();
  let artist = (author || "").replace(/\s*-\s*Topic$/i, "").replace(/VEVO$/i, "").trim();
  const m = title.match(/^(.+?)\s+[-–—]\s+(.+)$/);
  if (m && (!author || /topic|vevo/i.test(author) || m[1].toLowerCase().includes(artist.toLowerCase().slice(0, 4)))) { artist = m[1].trim(); title = m[2].trim(); }
  return { title, artist };
}

async function musicbrainz(url) {
  const m = url.match(/musicbrainz\.org\/(recording|release|release-group)\/([0-9a-f-]{36})/i);
  if (!m) return null;
  const [_, kind, id] = m;
  const inc = kind === "recording" ? "artist-credits+releases+genres+tags+url-rels+isrcs" : kind === "release" ? "artist-credits+genres+tags+release-groups+url-rels" : "artist-credits+genres+tags+url-rels";
  const r = await fetch(`https://musicbrainz.org/ws/2/${kind}/${id}?inc=${inc}&fmt=json`, { headers: { Accept: "application/json" } });
  if (!r.ok) return null;
  const j = await r.json();
  const artist = (j["artist-credit"] || []).map((a) => a.name + (a.joinphrase || "")).join("").trim();
  const date = j["first-release-date"] || j.date || (j.releases || []).map((x) => x.date).filter(Boolean).sort()[0] || "";
  const genres = [...(j.genres || []), ...(j.tags || [])].sort((a, b) => b.count - a.count).map((g) => g.name);
  const links = (j.relations || []).map((x) => x.url && x.url.resource).filter(Boolean);
  return { kind, id, title: j.title, artist, year: date ? +date.slice(0, 4) : null, date, genres: [...new Set(genres)].slice(0, 6), links, isrcs: j.isrcs || [], length_ms: j.length || null, releases: (j.releases || []).slice(0, 5).map((x) => ({ id: x.id, title: x.title, date: x.date, country: x.country })) };
}

/* ---------- Player ---------- */
let ytPlayer = null, ytReady = null, queue = [], qi = -1;
function loadYT() {
  if (ytReady) return ytReady;
  ytReady = new Promise((res) => { window.onYouTubeIframeAPIReady = res; const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s); });
  return ytReady;
}
function embedSrc(t, autoplay = true) {
  const a = autoplay ? 1 : 0;
  switch (t.platform) {
    case "spotify": return `https://open.spotify.com/embed/${t.embed_id}`;
    case "soundcloud": return `https://w.soundcloud.com/player/?url=${encodeURIComponent(t.source_url)}&auto_play=${!!a}&visual=true`;
    case "deezer": return t.embed_id ? `https://widget.deezer.com/widget/dark/track/${t.embed_id}?autoplay=${!!a}` : null;
    case "apple_music": return `https://embed.music.apple.com${t.embed_id}`;
    case "ytify": return t.embed_id ? `https://www.youtube.com/embed/${t.embed_id}?autoplay=${a}` : t.source_url;
    case "youtube": case "youtube_music": return `https://www.youtube.com/embed/${t.embed_id}?autoplay=${a}`;
    case "bandcamp": return /^\d+$/.test(String(t.embed_id || "")) ? `https://bandcamp.com/EmbeddedPlayer/${t.embed_kind === "album" ? "album" : "track"}=${t.embed_id}/size=large/bgcol=14110f/linkcol=e2572b/tracklist=false/artwork=small/transparent=true/` : null;
  }
  return null;
}
async function play(list, i = 0) {
  queue = list; qi = i; const t = queue[qi]; if (!t) return;
  if (t.platform === "ytify" && !t.embed_id) { const l = parseLink(t.source_url || ""); if (l && l.embed_id && /^[\w-]{11}$/.test(l.embed_id)) t.embed_id = l.embed_id; }
  $("#player").hidden = false;
  $("#nowWhere").textContent = [t.subdivision_name, t.country_name].filter(Boolean).join(" · ");
  $("#nowTitle").textContent = `${t.title} — ${t.artist}`;
  $("#nowMeta").innerHTML = `${t.year} · ${esc((t.genres || []).join(", "))} · <a href="${esc(t.source_url)}" target="_blank" rel="noopener">source</a>${t.musicbrainz_url ? ` · <a href="${esc(t.musicbrainz_url)}" target="_blank" rel="noopener">MusicBrainz</a>` : ""} · ${qi + 1}/${queue.length}`;
  const box = $("#embed"); const audio = $("#audio");
  if (t.platform === "audio") {
    if (ytPlayer) { ytPlayer.destroy(); ytPlayer = null; } box.innerHTML = "";
    audio.hidden = false; audio.controls = true;
    const proxyUrl = hasHf && t.audio_path ? `${CFG.hfApiUrl}?audio=${encodeURIComponent(t.audio_path)}` : null;
    audio.onerror = proxyUrl ? () => { audio.onerror = null; audio.src = proxyUrl; audio.play().catch(() => {}); } : null;
    audio.src = t.source_url || proxyUrl || "";
    audio.play().catch(() => {});
    const dl = $("#downloadAudio"); if (dl && proxyUrl) { dl.href = proxyUrl + "&download=1"; dl.hidden = false; }
    setSession(t); return;
  }
  audio.pause(); audio.removeAttribute("src"); audio.hidden = true;
  if ($("#downloadAudio")) $("#downloadAudio").hidden = true;
  setSession(t);
  box.classList.remove("wide");
  if (t.platform === "ytify" && !t.embed_id) { if (ytPlayer) { ytPlayer.destroy(); ytPlayer = null; } box.classList.add("wide"); box.innerHTML = `<iframe src="${esc(t.source_url)}" allow="autoplay; encrypted-media; clipboard-write; fullscreen" title="ytify"></iframe>`; return; }
  if (t.platform === "youtube" || t.platform === "youtube_music" || t.platform === "ytify") {
    await loadYT();
    if (!ytPlayer) { box.innerHTML = '<div id="yt"></div>';
      ytPlayer = new YT.Player("yt", { videoId: t.embed_id, playerVars: { autoplay: 1, playsinline: 1 }, events: { onStateChange: (e) => { if (e.data === 0) next(); }, onError: () => ytifyFallback() } });
    } else ytPlayer.loadVideoById(t.embed_id);
  } else {
    if (ytPlayer) { ytPlayer.destroy(); ytPlayer = null; }
    const src = embedSrc(t);
    box.innerHTML = src ? `<iframe src="${esc(src)}" allow="autoplay; encrypted-media; clipboard-write" loading="lazy"></iframe>` : `<a class="ghost" href="${esc(t.source_url)}" target="_blank" rel="noopener">${tr("open")} ↗</a>`;
  }
}
function ytifyFallback() { const t = queue[qi]; if (!t || !t.embed_id) return next(); if (ytPlayer) { ytPlayer.destroy(); ytPlayer = null; } const box = $("#embed"); box.classList.add("wide"); box.innerHTML = `<iframe src="https://ytify.pp.ua/?s=${encodeURIComponent(t.embed_id)}" allow="autoplay; encrypted-media; fullscreen" title="ytify"></iframe>`; }
const next = () => qi < queue.length - 1 && play(queue, qi + 1);
const prev = () => qi > 0 && play(queue, qi - 1);
$("#audio").addEventListener("ended", next);
function setSession(t) {
  if (!("mediaSession" in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({ title: t.title, artist: t.artist, album: ["GlobalSound", t.country_name].filter(Boolean).join(" · ") });
  navigator.mediaSession.setActionHandler("nexttrack", next);
  navigator.mediaSession.setActionHandler("previoustrack", prev);
}
$("#next").onclick = next;
$("#prev").onclick = prev;
$("#toggle").onclick = () => { const a = $("#audio"); if (a.src && !a.hidden) { a.paused ? a.play() : a.pause(); return; } if (!ytPlayer) return; ytPlayer.getPlayerState() === 1 ? ytPlayer.pauseVideo() : ytPlayer.playVideo(); };
$("#hidePlayer").onclick = () => { if (ytPlayer) { ytPlayer.destroy(); ytPlayer = null; } $("#embed").innerHTML = ""; const a = $("#audio"); a.pause(); a.removeAttribute("src"); a.hidden = true; $("#player").hidden = true; };
$("#audioFile").addEventListener("change", (e) => { const f = e.target.files[0]; $("#rightsRow").hidden = !f; if (f && !$("#title").value) $("#title").value = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim(); });

/* ---------- Globe ---------- */
const svg = d3.select("#globe"), tip = $("#tip");
const proj = d3.geoOrthographic().precision(0.4).clipAngle(90);
const path = d3.geoPath(proj);
const gSphere = svg.append("path").attr("class", "sphere");
const gGrat = svg.append("path").attr("class", "grat");
const gBase = svg.append("g"), gCountries = svg.append("g"), gSubs = svg.append("g");
const GLOBE_MODE = new URLSearchParams(location.search).get("globe") || localStorage.getItem("gs_globe") || "states";
let countries = [], subdivs = null, tracks = [], sel = null, selSub = null, baseScale = 1, zoom = 1;
const counts = new Map(); // country_code -> n
const codeOf = (f) => String(f.id ?? f.properties.name);

function size() {
  const r = $("#globeWrap").getBoundingClientRect();
  svg.attr("viewBox", `0 0 ${r.width} ${r.height}`);
  baseScale = Math.min(r.width, r.height) / 2.15;
  proj.translate([r.width / 2, r.height / 2]).scale(baseScale * zoom);
  redraw();
}
function fillFor(f) { const n = counts.get(codeOf(f)) || 0; return n >= 5 ? "#d39a3a" : n >= 1 ? "#8a6a3c" : "#3b332b"; }
function redraw() {
  gSphere.attr("d", path({ type: "Sphere" }));
  gGrat.attr("d", path(d3.geoGraticule10()));
  gBase.selectAll("path").attr("d", path);
  gCountries.selectAll("path").attr("d", path);
  gSubs.selectAll("path").attr("d", path);
}
function paint() { gCountries.selectAll("path").attr("fill", fillFor).classed("sel", (f) => sel && codeOf(f) === codeOf(sel)); }

function showTip(e, txt) { const r = $("#globeWrap").getBoundingClientRect(); tip.style.display = "block"; tip.style.left = e.clientX - r.left + 12 + "px"; tip.style.top = e.clientY - r.top + 12 + "px"; tip.textContent = txt; }
function hideTip() { tip.style.display = "none"; }

async function init() {
  const topo = await d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json");
  const world = topojson.feature(topo, topo.objects.countries).features;
  if (GLOBE_MODE === "peoples") {
    /* GeoEPR 2021 (ETH Zürich): settlement areas of ethnic groups, latest period per group */
    const gj = await d3.json("geoepr.geojson");
    countries = gj.features.map((f) => { return { type: "Feature", id: "epr:" + f.properties.id, geometry: f.geometry, properties: { name: `${f.properties.g} (${f.properties.s})`, people: f.properties.g, state: f.properties.s } }; })
      .map((f) => (d3.geoArea(f) > 2 * Math.PI ? rewind(f) : f));
    gBase.selectAll("path").data(world).join("path").attr("class", "basemap");
    $("#subdiv").checked = false; $("#subdiv").disabled = true;
  } else countries = world;
  gCountries.selectAll("path").data(countries).join("path").attr("class", "country")
    .on("mousemove", (e, f) => showTip(e, `${f.properties.name} · ${counts.get(codeOf(f)) || 0} ${tr("tracksN")}`))
    .on("mouseleave", hideTip).on("click", (e, f) => { if (!dragged) selectCountry(f); });
  fillCountrySel();
  $("#countryList").innerHTML = countries.map((f) => `<option value="${esc(f.properties.name)}">`).sort().join("");
  size(); window.addEventListener("resize", size);
  proj.rotate([-10, -25]); redraw();
  await refresh();
  spin();
}

function rewind(f) { const g = JSON.parse(JSON.stringify(f.geometry)); const rev = (poly) => poly.map((r) => r.reverse()); if (g.type === "Polygon") g.coordinates = rev(g.coordinates); else g.coordinates = g.coordinates.map(rev); return { ...f, geometry: g }; }
document.getElementById("globeMode").value = GLOBE_MODE;
document.getElementById("globeMode").onchange = (e) => { localStorage.setItem("gs_globe", e.target.value); location.search = "?globe=" + e.target.value; };

/* drag rotate + wheel zoom */
let dragged = false, spinning = true;
svg.call(d3.drag().on("start", () => { dragged = false; spinning = false; })
  .on("drag", (e) => { dragged = true; const r = proj.rotate(), k = 75 / proj.scale(); proj.rotate([r[0] + e.dx * k, Math.max(-90, Math.min(90, r[1] - e.dy * k))]); redraw(); })
  .on("end", () => setTimeout(() => (dragged = false), 0)));
$("#globeWrap").addEventListener("wheel", (e) => { e.preventDefault(); spinning = false; const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1); zoom = Math.max(0.7, Math.min(14, zoom * Math.exp(-dy * 0.0015))); proj.scale(baseScale * zoom); redraw(); }, { passive: false });
function spin() { if (spinning) { const r = proj.rotate(); proj.rotate([r[0] + 0.12, r[1]]); redraw(); } requestAnimationFrame(spin); }

function flyTo(f) {
  const [lon, lat] = d3.geoCentroid(f); const from = proj.rotate(), to = [-lon, -lat];
  const area = d3.geoArea(f); const targetZoom = Math.max(1, Math.min(8, 0.35 / Math.sqrt(area + 1e-4)));
  const z0 = zoom; spinning = false;
  d3.transition().duration(900).tween("rot", () => { const ir = d3.interpolate(from, to); return (t) => { proj.rotate(ir(t)); zoom = z0 + (targetZoom - z0) * t; proj.scale(baseScale * zoom); redraw(); }; });
}

/* subdivisions (Natural Earth admin-1, 1:10m, loaded on demand) */
async function loadSubdivs() {
  if (subdivs) return subdivs;
  $("#stats").textContent = tr("loadingSubs");
  const gj = await d3.json("https://cdn.jsdelivr.net/gh/nvkelso/natural-earth-vector@master/geojson/ne_50m_admin_1_states_provinces.geojson");
  subdivs = gj.features; updateStats(); return subdivs;
}
async function drawSubdivs() {
  gSubs.selectAll("path").remove();
  if (!$("#subdiv").checked || !sel) return [];
  const all = await loadSubdivs();
  const name = sel.properties.name;
  const mine = all.filter((s) => s.properties.admin === name || s.properties.geonunit === name || d3.geoContains(sel, d3.geoCentroid(s)));
  gSubs.selectAll("path").data(mine).join("path").attr("class", "sub").attr("d", path)
    .on("mousemove", (e, s) => showTip(e, s.properties.name))
    .on("mouseleave", hideTip).on("click", (e, s) => { if (dragged) return; selSub = selSub && selSub.properties.adm1_code === s.properties.adm1_code ? null : s; gSubs.selectAll("path").classed("sel", (x) => selSub && x.properties.adm1_code === selSub.properties.adm1_code); renderPanel(); });
  return mine;
}
$("#subdiv").onchange = async () => { await drawSubdivs(); fillSubdivSelect(); };

/* ---------- Data & panel ---------- */
async function refresh() {
  try { tracks = await store.all(); } catch (e) { console.error(e); $("stats").textContent = tr("error") + e.message; return; }
  counts.clear(); tracks.forEach((t) => counts.set(t.country_code, (counts.get(t.country_code) || 0) + 1));
  paint(); updateStats(); if (sel) renderPanel();
}
function updateStats() { $("#stats").textContent = `${tracks.length} ${tr("tracks")} · ${counts.size} ${tr("countries")}${hasHf ? " · Hugging Face" : " · Hugging Face non configuré"}`; }

function fillCountrySel() { const cur = $("#countrySel").value; $("#countrySel").innerHTML = `<option value="">${tr("chooseCountry")}</option>` + countries.slice().sort((a, b) => a.properties.name.localeCompare(b.properties.name)).map((c) => `<option value="${esc(codeOf(c))}">${esc(c.properties.name)}</option>`).join(""); $("#countrySel").value = sel ? codeOf(sel) : cur; }
$("#addAnywhere").onclick = () => { $("#panel").classList.remove("closed"); if (!sel) { $("#pKicker").textContent = tr("newTrack"); $("#pTitle").textContent = tr("addTrack"); } document.querySelector('[data-tab="add"]').click(); fillCountrySel(); setTimeout(size, 0); };
$("#countrySel").onchange = () => { const f = countries.find((c) => codeOf(c) === $("#countrySel").value); if (f && (!sel || codeOf(f) !== codeOf(sel))) selectCountry(f); };
async function selectCountry(f) {
  sel = f; selSub = null; paint(); flyTo(f);
  $("#panel").classList.remove("closed"); $("#pKicker").textContent = GLOBE_MODE === "peoples" ? (LANG === "en" ? "People" : "Peuple") : tr("country"); $("#pTitle").textContent = f.properties.name;
  setTimeout(size, 0); renderPanel(); $("#countrySel").value = codeOf(f);
  await drawSubdivs(); fillSubdivSelect();
}
function fillSubdivSelect() {
  const opts = gSubs.selectAll("path").data().map((s) => `<option value="${esc(s.properties.adm1_code)}">${esc(s.properties.name)}</option>`).sort();
  $("#subdivSel").innerHTML = `<option value="">${tr("wholeCountry")}</option>` + opts.join("");
  if (selSub) $("#subdivSel").value = selSub.properties.adm1_code;
  $("#subdivRow").style.display = opts.length ? "" : "none";
}
function filtered() {
  const from = +$("#fFrom").value || -Infinity, to = +$("#fTo").value || Infinity, g = $("#fGenre").value, ord = $("#fOrder").value;
  return tracks.filter((t) => t.country_code === codeOf(sel) && (!selSub || t.subdivision_code === selSub.properties.adm1_code) && t.year >= from && t.year <= to && (!g || (t.genres || []).includes(g)))
    .sort((a, b) => (ord === "asc" ? a.year - b.year : b.year - a.year));
}
function renderPanel() {
  if (!sel) return;
  $("#pKicker").textContent = selSub ? `${tr("subdivision")} · ${sel.properties.name}` : GLOBE_MODE === "peoples" ? (LANG === "en" ? "People" : "Peuple") : tr("country");
  $("#pTitle").textContent = selSub ? selSub.properties.name : sel.properties.name;
  const here = tracks.filter((t) => t.country_code === codeOf(sel));
  const genres = [...new Set(here.flatMap((t) => t.genres || []))].sort();
  const cur = $("#fGenre").value;
  $("#fGenre").innerHTML = `<option value="">${tr("all")}</option>` + genres.map((g) => `<option${g === cur ? " selected" : ""}>${esc(g)}</option>`).join("");
  const list = filtered();
  $("#trackList").innerHTML = list.map((t, i) => `<li data-i="${i}"><span class="yr">${t.year}</span><span><div class="t">${esc(t.title)}</div><div class="a">${esc(t.artist)}${t.subdivision_name ? " · " + esc(t.subdivision_name) : ""}</div><div class="g">${esc((t.genres || []).join(" · "))}</div></span><span class="pf">${esc(t.platform.replace("_", " "))}</span></li>`).join("");
  $("#trackList").querySelectorAll("li").forEach((li) => (li.onclick = () => play(list, +li.dataset.i)));
  $("#empty").style.display = list.length ? "none" : "";
}
["#fFrom", "#fTo", "#fGenre", "#fOrder"].forEach((s) => ($(s).oninput = renderPanel));
$("#playRandom").onclick = () => { const l = filtered(); if (!l.length) return; const sh = d3.shuffle(l.slice()); play(sh, 0); };
$("#playAll").onclick = () => { const l = filtered(); if (l.length) play(l, 0); };
$("#closePanel").onclick = () => { $("#panel").classList.add("closed"); sel = null; selSub = null; gSubs.selectAll("path").remove(); paint(); setTimeout(size, 0); };
document.querySelectorAll(".tabs button").forEach((b) => (b.onclick = () => { document.querySelectorAll(".tabs button").forEach((x) => x.classList.toggle("on", x === b)); $("#tab-listen").hidden = b.dataset.tab !== "listen"; $("#tab-add").hidden = b.dataset.tab !== "add"; }));
$("#search").onchange = (e) => { const f = countries.find((c) => c.properties.name.toLowerCase() === e.target.value.toLowerCase()); if (f) selectCountry(f); };
$("#randomCountry").onclick = () => { const withMusic = countries.filter((c) => counts.get(codeOf(c))); const pool = withMusic.length && Math.random() < 0.7 ? withMusic : countries; selectCountry(pool[Math.floor(Math.random() * pool.length)]); };

/* ---------- Add form: auto metadata ---------- */
let meta = { oembed: null, mb: null, link: null };
const setIf = (id, v) => { if (v && !$(id).value) $(id).value = v; };
async function onSource() {
  const v = $("#srcUrl").value; meta.link = parseLink(v); meta.oembed = null; $("#preview").innerHTML = "";
  if (!meta.link) { if (v) $("#metaStatus").textContent = tr("badLink"); return; }
  $("#metaStatus").textContent = tr("readingMeta");
  const o = await oembed(meta.link.url.replace("music.youtube.com", "www.youtube.com"));
  meta.oembed = o; if (o && o.embed_id && meta.link && (meta.link.platform !== "ytify" || YTID.test(o.embed_id))) meta.link.embed_id = o.embed_id; if (o && !meta.link.embed_id && meta.link.platform === "ytify") meta.link.embed_id = ytIdFrom(o.url || o.video_url || o.html || (o.thumbnail_url && (o.thumbnail_url.match(/vi(?:_webp)?\/([\w-]{11})/) || [])[1])); if (o && o.embed_kind && meta.link) meta.link.embed_kind = o.embed_kind; if (o && o.year && !$("#year").value) $("#year").value = o.year;
  if (o) { const { title, artist } = splitTitle(o.title, o.author_name); setIf("#title", title); setIf("#artist", artist); }
  const src = embedSrc({ ...meta.link, source_url: meta.link.url }, false);
  if (src) $("#preview").innerHTML = `<iframe src="${esc(src)}" height="${meta.link.platform === "spotify" ? 80 : 160}" allow="encrypted-media"></iframe>`;
  $("#metaStatus").textContent = o ? tr("found", o.title, o.provider_name) : tr("notFound", meta.link.platform) + (meta.link.platform === "ytify" ? " " + tr("ytifyOk") : "");
}
async function onMB() {
  const v = $("#mbUrl").value.trim(); meta.mb = null; if (!v) return;
  $("#metaStatus").textContent = tr("readingMB");
  try { meta.mb = await musicbrainz(v); } catch { meta.mb = null; }
  if (!meta.mb) { $("#metaStatus").textContent = tr("badMB"); return; }
  const m = meta.mb; $("#title").value = m.title || $("#title").value; $("#artist").value = m.artist || $("#artist").value;
  if (m.year) $("#year").value = m.year; if (m.genres.length && !$("#genres").value) $("#genres").value = m.genres.join(", ");
  if (!$("#srcUrl").value) { const yt = m.links.find((l) => /youtube|youtu\.be|spotify|soundcloud|deezer|bandcamp/.test(l)); if (yt) { $("#srcUrl").value = yt; onSource(); } }
  $("#metaStatus").textContent = `MusicBrainz : ${m.title} — ${m.artist}${m.date ? " (" + m.date + ")" : ""}${m.genres.length ? " · " + m.genres.join(", ") : ""}`;
}
$("#srcUrl").addEventListener("change", onSource); $("#srcUrl").addEventListener("paste", () => setTimeout(onSource, 0));
$("#mbUrl").addEventListener("change", onMB); $("#mbUrl").addEventListener("paste", () => setTimeout(onMB, 0));

$("#addForm").onsubmit = async (e) => {
  e.preventDefault();
  const cf = countries.find((c) => codeOf(c) === $("#countrySel").value) || sel;
  if (!cf) { $("#formMsg").textContent = tr("needCountry"); return; }
  const fd = new FormData(e.target); const file = $("#audioFile").files[0];
  const msg = $("#formMsg");
  let link = null;
  if (file) {
    if (file.size > 25 * 1024 * 1024) { msg.textContent = tr("tooBig"); return; }
    if (!/^audio\//.test(file.type)) { msg.textContent = tr("notAudio"); return; }
    if (!$("#rights").checked) { msg.textContent = tr("confirmRights"); return; }
  } else {
    link = parseLink(fd.get("source_url") || "");
    if (!link) { msg.textContent = tr("needLink"); return; }
  }
  const year = +fd.get("year"); if (!(year >= 1000 && year <= 2100)) { msg.textContent = tr("badYear"); return; }
  const genres = String(fd.get("genres")).split(",").map((g) => g.trim().toLowerCase()).filter(Boolean).slice(0, 8);
  if (!genres.length) { msg.textContent = tr("needGenre"); return; }
  const subCode = fd.get("subdivision"); const sub = subCode && sel && codeOf(cf) === codeOf(sel) ? gSubs.selectAll("path").data().find((s) => s.properties.adm1_code === subCode) : null;
  const row = {
    country_code: codeOf(cf), country_name: cf.properties.name,
    subdivision_code: sub ? sub.properties.adm1_code : null, subdivision_name: sub ? sub.properties.name : null,
    title: String(fd.get("title")).trim().slice(0, 300), artist: String(fd.get("artist")).trim().slice(0, 300), year, genres,
    language: String(fd.get("language") || "").trim() || null,
    source_url: link ? link.url : "", platform: link ? link.platform : "audio", embed_id: link ? (meta.link && meta.link.embed_id) || link.embed_id : null, embed_kind: link ? (meta.link && meta.link.embed_kind) || link.embed_kind || null : null,
    musicbrainz_url: String(fd.get("musicbrainz_url") || "").trim() || null, musicbrainz_id: meta.mb ? meta.mb.id : null,
    metadata: { oembed: meta.oembed ? { title: meta.oembed.title, author: meta.oembed.author_name, provider: meta.oembed.provider_name, thumbnail: meta.oembed.thumbnail_url } : null, musicbrainz: meta.mb },
    added_by: String(fd.get("added_by") || "").trim().slice(0, 60) || null,
  };
  msg.textContent = file ? tr("uploading") : tr("publishing");
  try { await store.add(row, file); msg.textContent = tr("thanks"); e.target.reset(); fillCountrySel(); $("#preview").innerHTML = ""; $("#rightsRow").hidden = true; $("#metaStatus").textContent = ""; meta = { oembed: null, mb: null, link: null }; await refresh(); if (!sel || codeOf(sel) !== codeOf(cf)) selectCountry(cf); document.querySelector('[data-tab="listen"]').click(); }
  catch (err) { msg.textContent = tr("error") + err.message; }
};

init();
