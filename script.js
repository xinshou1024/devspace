// DevSpace: local browser clock, theme and copy-link interaction.
"use strict";
const clock = document.getElementById("clock");
const date = document.getElementById("date");
const theme = document.getElementById("theme");
const copy = document.getElementById("copy");
const feedback = document.getElementById("feedback");
function tick() {
  const now = new Date();
  clock.textContent = now.toLocaleTimeString("zh-CN", {hour12:false, hour:"2-digit", minute:"2-digit", second:"2-digit"});
  date.textContent = now.toLocaleDateString("zh-CN", {year:"numeric",month:"long",day:"numeric",weekday:"long"});
  document.getElementById("year").textContent = now.getFullYear();
}
tick();
setInterval(tick, 1000);
function setTheme(light) {
  document.body.classList.toggle("light", light);
  theme.textContent = light ? "☾" : "☀";
  theme.setAttribute("aria-pressed", String(light));
}
try { setTheme(localStorage.getItem("devspace-theme") === "light"); } catch { setTheme(false); }
theme.addEventListener("click", () => {
  const light = !document.body.classList.contains("light");
  setTheme(light);
  try { localStorage.setItem("devspace-theme", light ? "light" : "dark"); } catch {}
});
copy.addEventListener("click", async () => {
  const url = location.href.split("#")[0];
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url);
    } else {
      // Fallback for ordinary HTTP IP-address testing.
      const field = document.createElement("textarea");
      field.value = url;
      field.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(field);
      field.select();
      let ok;
      try { ok = document.execCommand("copy"); } finally { field.remove(); }
      if (!ok) throw new Error("Copy unavailable");
    }
    feedback.textContent = "当前网页地址已复制！";
  } catch {
    feedback.textContent = "浏览器限制了复制，请从地址栏手动复制。";
  }
});
