
  const tabs = document.querySelectorAll("nav.tabs button");
  const panels = document.querySelectorAll("section.panel");
  function showTab(name){
    tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.tab === name)));
    panels.forEach(p => p.classList.toggle("active", p.id === "panel-" + name));
    history.replaceState(null, "", "#" + name);
  }
  tabs.forEach(b => b.addEventListener("click", () => showTab(b.dataset.tab)));
  const initial = location.hash.replace("#", "");
  if (document.getElementById("panel-" + initial)) showTab(initial);

  const search = document.getElementById("search");
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    document.querySelectorAll("[data-search], .file-list li").forEach(el => {
      const hit = !q || ((el.dataset.search || "") + " " + el.textContent).toLowerCase().includes(q);
      el.classList.toggle("hidden-by-search", !hit);
    });
  });

  const root = document.documentElement;
  function applyTheme(t){ root.dataset.theme = t; localStorage.setItem("tools-theme", t); }
  const saved = localStorage.getItem("tools-theme");
  if (saved) applyTheme(saved);
  else if (matchMedia("(prefers-color-scheme: dark)").matches) applyTheme("dark");
  document.getElementById("themeBtn").addEventListener("click", () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
