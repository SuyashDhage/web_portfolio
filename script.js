/* =========================================================
   PART 1 · THE STORY  (server room → switch → computer → site)
   ========================================================= */
document.documentElement.classList.add("js");
const NS = "http://www.w3.org/2000/svg";
const $ = (id) => document.getElementById(id);
const intro = $("intro"), cap = $("cap"), steps = [...document.querySelectorAll("#steps i")];

function el(tag, attrs, parent) {
  const n = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
  parent.appendChild(n);
  return n;
}

// Build the racks with blinking LEDs
(function buildRacks() {
  const g = $("racks");
  [60, 200, 340].forEach((x) => {
    el("rect", { x, y: 120, width: 120, height: 380, rx: 4, fill: "#0f1a2a", stroke: "#2b3f5c", "stroke-width": 2 }, g);
    for (let i = 0; i < 8; i++) {
      const y = 130 + i * 46;
      el("rect", { x: x + 8, y, width: 104, height: 38, rx: 2, fill: "#16253a", stroke: "#26405f" }, g);
      el("rect", { x: x + 14, y: y + 22, width: 50, height: 6, rx: 1, fill: "#0b1523" }, g);
      for (let k = 0; k < 3; k++) {
        const led = el("circle", { cx: x + 82 + k * 9, cy: y + 12, r: 2.5, class: "led", fill: ["#4ade80", "#5b9dff", "#fbbf24"][(i + k) % 3] }, g);
        led.style.animationDelay = (Math.random() * 1.4).toFixed(2) + "s";
        led.style.animationDuration = (0.8 + Math.random() * 1.2).toFixed(2) + "s";
      }
    }
  });
  // patch panel label on the 3rd rack (cable 1 starts here)
  el("circle", { cx: 460, cy: 230, r: 5, fill: "#5b9dff" }, g);
})();

// Build the 12 switch ports (port 6 and port 9 get the cables)
(function buildPorts() {
  const g = $("ports");
  for (let i = 0; i < 12; i++) {
    const x = 520 + i * 24;
    el("rect", { x, y: 462, width: 18, height: 16, rx: 2, fill: "#07101c", stroke: "#3b5576" }, g);
    const led = el("circle", { id: i === 6 || i === 9 ? "led" + i : "", cx: x + 9, cy: 452, r: 2.6, class: "led", fill: "#fbbf24" }, g);
    led.style.animationDelay = (Math.random() * 1.4).toFixed(2) + "s";
  }
})();

const CAPTIONS = [
  "Pune. A quiet server room. Everything hums, until a user can’t connect.",
  "First, the patch cable goes into the core switch. The link light turns green.",
  "Next, a second cable runs out to the user’s computer. Packets start to flow.",
  "Link up. Someone is back at work. That is my job. Let me show you."
];
let timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));

const CH = [["Chapter 1","The alert"],["Chapter 2","The switch"],["Chapter 3","The connection"],["Chapter 4","Back to work"]];
function chapter(n) {
  const c = $("chap"); c.classList.remove("pop"); void c.offsetWidth;
  c.firstElementChild.textContent = CH[n-1][0]; c.lastElementChild.textContent = CH[n-1][1]; c.classList.add("pop");
}
function say(n) {
  chapter(n);
  cap.classList.add("out");
  setTimeout(() => { cap.textContent = CAPTIONS[n - 1]; cap.classList.remove("out"); }, 350);
  steps.forEach((s, i) => s.classList.toggle("on", i < n));
}
function scene(n) {
  intro.dataset.cam = n;
  if (n > 1) intro.classList.add("s" + n);
  say(n);
}

function playIntro() {
  timers.forEach(clearTimeout); timers = [];
  document.body.classList.add("playing");
  intro.className = ""; intro.dataset.cam = 1;
  ["am1", "am2"].forEach((id) => { try { $(id).endElement(); } catch (e) {} });
  window.scrollTo(0, 0);
  chapter(1); cap.textContent = CAPTIONS[0]; steps.forEach((s, i) => s.classList.toggle("on", i === 0));

  later(() => { scene(2); try { $("am1").beginElement(); } catch (e) {} }, 3500);
  later(() => { scene(3); try { $("am2").beginElement(); } catch (e) {} }, 8200);
  later(() => scene(4), 14000);
  later(() => intro.classList.add("flash"), 16800);
  later(endIntro, 17700);
}
function endIntro() {
  timers.forEach(clearTimeout); timers = [];
  intro.classList.add("done");
  document.body.classList.remove("playing");
  startTyping();
}
$("skip").onclick = endIntro;
$("replay").onclick = () => { intro.classList.remove("done"); playIntro(); };

/* =========================================================
   PART 2 · THE PORTFOLIO
   ========================================================= */

// Typing tagline
let typingStarted = false;
function startTyping() {
  if (typingStarted) return; typingStarted = true;
  const lines = ["ping suyash.support ... reply in 9ms", "Desktop support · Systems · Networks", "Fix it fast. Find out why. Stop it happening again."];
  const t = $("type"); let l = 0, c = 0, del = false;
  (function tick() {
    const s = lines[l];
    t.textContent = s.slice(0, c);
    if (!del && c === s.length) { del = true; return setTimeout(tick, 1800); }
    if (del && c === 0) { del = false; l = (l + 1) % lines.length; }
    c += del ? -1 : 1;
    setTimeout(tick, del ? 22 : 55);
  })();
}

// Ticket queue
const T = [
  ["VPN will not connect from home", "Network · P2", "Reset the VPN profile and flushed DNS. Tunnel up."],
  ["Outlook stopped syncing", "Microsoft 365 · P3", "Rebuilt the mail profile and cleared the cache. Mail flowing."],
  ["Account locked after password change", "Active Directory · P2", "Unlocked the AD account and cleared the stale cached credential."],
  ["Shared printer shows offline", "Hardware · P3", "Restarted the spooler and fixed the TCP/IP port. Test page printed."],
  ["Laptop slow after update", "Windows · P3", "Removed a stuck update, ran disk cleanup and patched drivers."]
];
const box = $("tickets"), rc = $("rc"); let solved = 0;
T.forEach((t, i) => {
  const d = document.createElement("div");
  d.className = "tk open"; d.id = "t" + i;
  d.innerHTML = `<div><div class="t">${t[0]}</div><div class="m mono">#SD-10${i + 1} · ${t[1]}</div></div>
    <div><span class="st mono">Open</span> <button>Resolve</button></div>
    <div class="bar"><i></i></div><div class="fix mono">Fix: ${t[2]}</div>`;
  box.appendChild(d);
  d.querySelector("button").onclick = () => resolve(i);
});
function resolve(i) {
  const d = $("t" + i);
  if (d.classList.contains("done") || d.classList.contains("work")) return;
  d.className = "tk work"; d.querySelector(".st").textContent = "Working"; d.querySelector("button").disabled = true;
  setTimeout(() => {
    d.className = "tk done"; d.querySelector(".st").textContent = "Resolved"; d.querySelector("button").style.display = "none";
    rc.textContent = ++solved;
    if (solved === 5) document.querySelector(".cnt").innerHTML = 'Queue cleared. SLA met. <a href="#contact">Let’s talk</a>';
  }, 1700);
}
let secs = 0; setInterval(() => { secs++; $("clock").textContent = String(Math.floor(secs / 60)).padStart(2, "0") + ":" + String(secs % 60).padStart(2, "0"); }, 1000);

// Terminal
const out = $("out"), cmd = $("cmd"), term = $("term");
term.onclick = () => cmd.focus();
const PROMPT = '<span class="p">suyash@helpdesk:~$</span> ';
const esc = (s) => s.replace(/</g, "&lt;");
const C = {
  help: () => "Commands: whoami, skills, experience, certs, contact, ping, ipconfig, fixit, clear",
  whoami: () => "Suyash Balaji Dhage\nIT Senior Support Engineer | Desktop Support | System Support | End-User Computing\n4+ years across corporate and multi-user environments. Pune, India.",
  skills: () => "Windows 10/11, Microsoft 365, Active Directory / Azure AD, LAN/WAN/Wi-Fi, DNS/DHCP/TCP-IP, VPN,\nPatch management, Endpoint security, IT asset management, ServiceNow, Freshservice, Jira,\nAnyDesk, TeamViewer, RDP, basic Linux",
  experience: () => "2025-09 to now      IT Senior Support Engineer, Madhuban Technologies LLP\n2022-01 to 2025-07  IT Support Technician, Supertech Computer",
  certs: () => "National Apprentice Certificate\nWork Readiness Skill Certificate\nMS-CIT\nDiploma (ITI), Govt. ITI Latur",
  contact: () => "Email: suyashdhage058@gmail.com\nPhone: +91-9130811003\nLinkedIn: linkedin.com/in/suyash-dhage-5692352b8",
  ipconfig: () => "Windows IP Configuration\n  Status . . . . . : Available for hire\n  Location . . . . : Pune, Maharashtra\n  Gateway  . . . . : suyashdhage058@gmail.com",
  fixit: () => "Have you tried turning it off and on again?\n...\nOkay, I will check logs, DNS, then the cable. Always the cable.",
  clear: () => { out.innerHTML = ""; return null; }
};
function print(h) { const p = document.createElement("pre"); p.innerHTML = h; out.appendChild(p); term.scrollTop = term.scrollHeight; }
async function run(c) {
  c = c.trim().toLowerCase(); if (!c) return;
  print(PROMPT + esc(c));
  if (c === "ping") {
    for (const x of ["Pinging suyash.support with 32 bytes of data:", "Reply: time=12ms TTL=64", "Reply: time=9ms TTL=64", "Reply: time=11ms TTL=64", "Ping complete: 0% loss. Ready to help."]) { print(x); await new Promise((r) => setTimeout(r, 450)); }
    return;
  }
  const f = C[c];
  if (!f) return print('<span class="e">\'' + esc(c) + "' is not recognized. Type help.</span>");
  const r = f(); if (r) print(r);
}
cmd.addEventListener("keydown", (e) => { if (e.key === "Enter") { run(cmd.value); cmd.value = ""; } });
print("Welcome to the help desk. Type help to begin.");
["help", "whoami", "skills", "ping", "experience"].forEach((x) => {
  const b = document.createElement("button"); b.className = "chip mono"; b.textContent = x; b.onclick = () => run(x); $("sug").appendChild(b);
});

// Skills filter
const K = {
  All: null,
  Systems: ["Windows 10/11", "Microsoft 365", "Microsoft Office", "Basic Linux", "Patch management", "Email configuration"],
  Identity: ["Active Directory", "Azure AD", "User and access management", "Security policies"],
  Network: ["LAN / WAN", "Wi-Fi", "TCP/IP", "DNS", "DHCP", "VPN"],
  Hardware: ["Desktops", "Laptops", "Printers", "Routers", "Hardware diagnostics"],
  Tools: ["ServiceNow", "Freshservice", "Jira", "AnyDesk", "TeamViewer", "RDP"],
  Operations: ["Incident management", "Root cause analysis", "Asset inventory", "Vendor coordination", "Documentation", "Antivirus monitoring"]
};
const sk = $("sk"), ch = $("chips");
Object.entries(K).filter((e) => e[1]).forEach(([g, list]) => list.forEach((x) => { const s = document.createElement("span"); s.textContent = x; s.dataset.g = g; sk.appendChild(s); }));
Object.keys(K).forEach((g, i) => {
  const b = document.createElement("button"); b.className = "chip"; b.textContent = g; b.setAttribute("aria-pressed", i === 0);
  b.onclick = () => {
    ch.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", c === b));
    sk.querySelectorAll("span").forEach((s) => s.classList.toggle("off", g !== "All" && s.dataset.g !== g));
  };
  ch.appendChild(b);
});

// Scroll reveal + cable-style progress bar
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in-v"); io.unobserve(e.target); } }), { threshold: 0.1 });
document.querySelectorAll(".reveal").forEach((e) => io.observe(e));
addEventListener("scroll", () => {
  const h = document.documentElement; $("prog").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) * 100 + "%";
}, { passive: true });

// Go
if (matchMedia("(prefers-reduced-motion: reduce)").matches) { intro.classList.add("done"); startTyping(); } else { playIntro(); }
