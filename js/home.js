document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS
    .filter(p => p.featured)
    .slice(0, 4)
    .map(productCard)
    .join("");

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    const bgStyle = sample.image
      ? `background-image: linear-gradient(to top, rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0.15)), url('${sample.image}'); background-size: cover; background-position: center;`
      : `--h:${sample.hue}`;

    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="${bgStyle}">
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} ${count === 1 ? "item" : "items"}</span>
      </a>`;
  }).join("");
});