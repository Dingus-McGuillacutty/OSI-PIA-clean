(() => {
  const control = document.getElementById("article-sort");
  const list = document.getElementById("article-list");

  if (!control || !list) return;

  const collator = new Intl.Collator("en", { sensitivity: "base" });
  const articles = Array.from(list.querySelectorAll("li"));

  const sortArticles = () => {
    const mode = control.value;
    const ordered = [...articles].sort((a, b) => {
      const titleOrder = collator.compare(a.dataset.title || "", b.dataset.title || "");
      if (mode === "title-asc") return titleOrder;

      const dateOrder = (a.dataset.date || "").localeCompare(b.dataset.date || "");
      const primaryOrder = mode === "date-asc" ? dateOrder : -dateOrder;
      return primaryOrder || titleOrder;
    });

    ordered.forEach((article) => list.appendChild(article));
  };

  control.addEventListener("change", sortArticles);
  sortArticles();
})();
