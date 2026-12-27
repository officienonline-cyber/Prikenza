// node build.js  → copies the newest version of every invitation into live/ and downloads the fonts once.
const fs = require("fs"), path = require("path"), at = (...p) => path.join(__dirname, ...p);
const DESIGNS = { bandhani: "invitation-1-bandhani", viewer: "invitation-2-viewer", rajwada: "invitation-3-rajwada", storybook: "invitation-4-storybook", mushak: "invitation-5-mushak", poster: "invitation-6-poster", garden: "invitation-7-curtain-garden", maison: "invitation-8-maison" };
const crypto = require("crypto"), seenFile = at("live", "versions.json"), seen = fs.existsSync(seenFile) ? JSON.parse(fs.readFileSync(seenFile, "utf8")) : {}, changed = [];
for (const [id, dir] of Object.entries(DESIGNS)) {
  const src = at("..", dir, "invitation-single.html"), h = crypto.createHash("md5").update(fs.readFileSync(src)).digest("hex");
  if (seen[id] !== h) changed.push(id); seen[id] = h; fs.copyFileSync(src, at("live", id + ".html"));
}
fs.writeFileSync(seenFile, JSON.stringify(seen, null, 1));
console.log(changed.length ? "updated: " + changed.join(", ") : "nothing had changed");
// Bandhani snaps screen by screen, which pulls a mouse wheel back inside the small phone. In the shop's copy only, one wheel turn moves one screen.
const WHEEL = `<script>if(top!==self){let busy=0;addEventListener("wheel",e=>{if(!document.body.classList.contains("open")||document.querySelector("dialog[open]")||Math.abs(e.deltaY)<4)return;const h=innerHeight,n=Math.round(scrollY/h)+Math.sign(e.deltaY),max=Math.round((document.documentElement.scrollHeight-h)/h);if(Date.now()<busy){e.preventDefault();return}if(n<0||n>max)return;e.preventDefault();busy=Date.now()+850;scrollTo({top:n*h,behavior:"smooth"})},{passive:false})}</script>`;
{ const f = at("live", "bandhani.html"), t = fs.readFileSync(f, "utf8"), i = t.lastIndexOf("</body>"); if (i < 0) throw new Error("no </body> in bandhani"); fs.writeFileSync(f, t.slice(0, i) + WHEEL + t.slice(i)); }
// Mushak: the opening scroll shares the name "go" with the blue Directions buttons, so it flashed a blue box. Harmless once the design itself is fixed.
{ const f = at("live", "mushak.html"), t = fs.readFileSync(f, "utf8"), i = t.indexOf("</head>"); if (i < 0) throw new Error("no </head> in mushak"); fs.writeFileSync(f, t.slice(0, i) + "<style>.bundle.go{background:none;border:0;box-shadow:none;margin:0;padding:0}</style>" + t.slice(i)); }
console.log("copied", Object.keys(DESIGNS).length, "invitations into live/");
// One font for the shop, and each invitation's own font for its name only.
const NAMES = { "Bricolage+Grotesque:opsz,wght@12..96,800": "Bandhani", "Rasa:wght@700": "Picture Viewer", "Bodoni+Moda:opsz,wght@6..96,700": "Rajwada", "Fraunces:opsz,wght@9..144,600": "Storybook", "Eczar:wght@700": "Mushak", "Instrument+Serif": "Movie Poster", "Pinyon+Script": "Curtain Garden", "Newsreader:opsz,wght@6..72,300": "Maison" };
(async () => {
  if (fs.existsSync(at("fonts.css"))) return;
  const ua = { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36" } };
  const get = async (fam, text) => {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${fam}&display=swap` + (text ? "&text=" + encodeURIComponent(text) : ""), ua)).text();
    let out = "";
    for (const m of css.matchAll(/(?:\/\* ([\w-]+) \*\/\s*)?(@font-face \{[^}]+\})/g)) {
      if (m[1] && !["latin", "latin-ext"].includes(m[1])) continue;                 // latin-ext holds the rupee sign
      const src = m[2].match(/url\(([^)]+)\)/)[1], buf = Buffer.from(await (await fetch(src)).arrayBuffer());
      out += m[2].replace(src, "data:font/woff2;base64," + buf.toString("base64")).replace(/\s+/g, " ") + "\n";
    }
    if (!out) throw new Error("no font: " + fam); return out;
  };
  const all = await Promise.all([get("Inter:opsz,wght@14..32,400..700"), ...Object.entries(NAMES).map(([f, t]) => get(f, t))]);
  fs.writeFileSync(at("fonts.css"), "/* Google Fonts, SIL Open Font Licence */\n" + all.join("")); console.log("fonts", (all.join("").length / 1024).toFixed(0), "KB");
})();
