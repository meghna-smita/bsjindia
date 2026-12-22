document.addEventListener("DOMContentLoaded", () => {
  const productGrid = document.getElementById("product-grid");
  const productStatus = document.getElementById("product-status");
  const categorySelect = document.getElementById("product-category");
  const categoryCards = document.querySelectorAll("[data-category-card]");

  if (!productGrid || !productStatus || !categorySelect) return;

  let products = [];

  const escapeHtml = value => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

  function renderProductCard(product, index) {
    const name = escapeHtml(product.name);
    const category = escapeHtml(product.categoryLabel);
    const enquiryUrl = `contact.html?product=${encodeURIComponent(product.name)}`;

    return `
      <article class="product-card-enter group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
        style="animation-delay:${index * 70}ms">
        <div class="relative h-56 overflow-hidden border-b border-slate-100 bg-slate-50">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,64,175,.10),transparent_62%)]"></div>
          <img src="${escapeHtml(product.image)}" alt="${name} hot runner application"
            loading="lazy" class="relative h-full w-full object-contain p-5 transition duration-500 group-hover:scale-105">
          <span class="absolute left-4 top-4 rounded bg-blue-950 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
            ${category}
          </span>
          <span class="absolute bottom-2 right-4 text-5xl font-black text-blue-950/[0.07]">
            ${String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-slate-950">${name}</h3>
          <p class="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">Technical Specifications</p>
          <div class="mt-5 divide-y divide-slate-100 text-sm">
            ${renderSpecification("Material", product.material)}
            ${product.size ? renderSpecification("Product Size", product.size) : ""}
            ${renderSpecification("Valve Gate System", product.system)}
            ${renderSpecification("Number of Nozzles", product.nozzleQuantity)}
            ${renderSpecification("Gate Size", product.gateSize)}
            ${renderSpecification("Wall Thickness", product.wallThickness)}
            ${renderSpecification("Cavity", product.cavityNumber)}
          </div>
          <a href="${enquiryUrl}"
            class="mt-6 flex items-center justify-between rounded-md bg-blue-950 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-800">
            Enquire About ${name} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    `;
  }

  function renderSpecification(label, value) {
    return `
      <div class="flex justify-between gap-3 py-3">
        <span class="text-slate-500">${escapeHtml(label)}</span>
        <strong class="text-right">${escapeHtml(value)}</strong>
      </div>
    `;
  }

  function renderProducts(category) {
    const filteredProducts = category === "all"
      ? products
      : products.filter(product => product.category === category);

    productGrid.innerHTML = filteredProducts.map(renderProductCard).join("");
    productStatus.textContent = `Showing ${filteredProducts.length} of ${products.length} products`;
  }

  categorySelect.addEventListener("change", () => {
    renderProducts(categorySelect.value);
  });

  categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      categorySelect.value = card.dataset.categoryCard;
      categorySelect.dispatchEvent(new Event("change", { bubbles: true }));
      document.getElementById("applications").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    });
  });

  fetch("assets/data/hot-runner-products.json")
    .then(response => {
      if (!response.ok) {
        throw new Error(`Product data request failed (${response.status})`);
      }
      return response.json();
    })
    .then(data => {
      if (!data || !Array.isArray(data.products)) {
        throw new Error("Product data has an invalid format");
      }
      products = data.products;
      productGrid.hidden = false;
      renderProducts(categorySelect.value);
    })
    .catch(error => {
      console.error(error);
      productGrid.hidden = false;
      productGrid.innerHTML = `
        <div class="col-span-full rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">
          Product details could not be loaded. Please refresh the page or contact us for the latest information.
        </div>
      `;
      productStatus.textContent = "Product details unavailable";
    });
});
