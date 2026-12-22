// 記事ページ用：目次の現在位置ハイライト
(function () {
  const links = document.querySelectorAll(".toc a[href^='#']");
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map();
  links.forEach(a => byId.set(decodeURIComponent(a.hash.slice(1)), a));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.style.fontWeight = "");
      const a = byId.get(e.target.id);
      if (a) a.style.fontWeight = "800";
    });
  }, { rootMargin: "-20% 0px -70% 0px" });
  byId.forEach((a, id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
})();
