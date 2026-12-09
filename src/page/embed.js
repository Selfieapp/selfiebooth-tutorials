/* Selfie Booth AI · Tutorials embed
   Usage on any page (e.g. WordPress /tutorials):
     <div id="sbt-tutorials"></div>
     <script src="https://tutorials.selfieboothapp.com/assets/embed.js" defer></script>
   Shows the Tutorials section inline (auto height) and opens guides full screen.
   Deep links: /tutorials#360, /tutorials#360.speed, /tutorials#pb, /tutorials#pb.ai-effects  */
(function () {
  var me = document.currentScript;
  var BASE = (me && me.src ? me.src : "").replace(/\/assets\/embed\.js(\?.*)?$/, "") || "https://tutorials.selfieboothapp.com";
  var ORIGINS = [new URL(BASE + "/").origin, "https://tutorials.selfieboothapp.com", "https://selfieapp.github.io"];

  var host = document.getElementById("sbt-tutorials");
  if (!host) { host = document.createElement("div"); host.id = "sbt-tutorials"; me.parentNode.insertBefore(host, me); }

  var section = document.createElement("iframe");
  section.src = BASE + "/?v=2";
  section.title = "Selfie Booth AI Tutorials";
  section.setAttribute("scrolling", "no");
  section.style.cssText = "display:block;width:100%;height:1500px;border:0;overflow:hidden;background:transparent";
  host.appendChild(section);

  var overlay = null, viewer = null, lang = null, prevOverflow = "";

  function setHash(h) { try { history.replaceState(null, "", location.pathname + location.search + (h ? "#" + h : "")); } catch (e) {} }

  function open(sec, l, g) {
    if (l) lang = l;
    g = g === "pb" ? "pb" : "360";
    var url = BASE + "/viewer.html?v=2&g=" + g + (lang ? "&lang=" + lang : "") + (sec ? "#" + sec : "");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:#fff";
      viewer = document.createElement("iframe");
      viewer.style.cssText = "display:block;width:100%;height:100%;border:0";
      overlay.appendChild(viewer);
    }
    viewer.title = g === "pb" ? "Photo Booth AI Guide" : "360 Photo Booth Guide";
    viewer.src = url;
    document.body.appendChild(overlay);
    prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    setHash(g + (sec ? "." + sec : ""));
  }

  function close() {
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    document.documentElement.style.overflow = prevOverflow;
    setHash("");
  }

  window.addEventListener("message", function (e) {
    if (ORIGINS.indexOf(e.origin) < 0) return;
    var d = e.data || {};
    if (d.sbt === "h" && d.h > 0) section.style.height = d.h + "px";
    else if (d.sbt === "open") open(d.sec || "", d.lang, d.g);
    else if (d.sbt === "close") close();
    else if (d.sbai === "lang") {
      lang = d.lang;
      try { if (e.source !== section.contentWindow) section.contentWindow.postMessage({ sbai: "lang", lang: d.lang }, "*"); } catch (x) {}
    }
  });

  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && overlay && overlay.parentNode) close(); });

  var h = location.hash.slice(1);
  if (h.indexOf("360") === 0) open(h.split(".")[1] || "", null, "360");
  else if (h.indexOf("pb") === 0) open(h.split(".")[1] || "", null, "pb");
})();
