(async function () {
  const cards = document.getElementById("robot-cards");
  const gallery = document.getElementById("robot-gallery");

  const escapeHtml = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const formatLabel = (value) => String(value)
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

  const formatValue = (value) => {
    if (Array.isArray(value)) return value.map((item) => escapeHtml(item)).join(", ");
    if (value && typeof value === "object") {
      return Object.entries(value).map(([key, item]) =>
        `${formatLabel(key)}: ${formatValue(item)}`
      ).join("<br>");
    }
    return escapeHtml(value);
  };

  const getImage = (product, index) => {
    if (Array.isArray(product.images) && product.images.length) return product.images[0];
    const slideNumber = index + 2;
    const extension = slideNumber === 10 || slideNumber === 11 ? "png" : "jpg";
    return `assets/images/robot-ppt/robot-slide-${String(slideNumber).padStart(2, "0")}.${extension}`;
  };

  const getSummary = (product) => {
    const fromTonnage = product.recommended_imm_tonnage || product.imm_size;
    if (fromTonnage) return `Suitable for ${fromTonnage} injection moulding machine applications.`;
    if (product.application) return product.application;
    if (product.features?.length) return product.features.slice(0, 2).join(". ") + ".";
    if (product.applications?.length) return `Applications include ${product.applications.slice(0, 3).join(", ")}.`;
    return product.category || "Industrial automation solution";
  };

  try {
    const response = await fetch("assets/data/robots.json");
    if (!response.ok) throw new Error("Unable to load robot catalogue");
    const data = await response.json();
    const products = data.products || data.robots || [];

    const modal = document.createElement("div");
    modal.id = "robot-modal";
    modal.className = "fixed inset-0 z-[100] hidden items-stretch justify-center";
    modal.innerHTML = `
      <div class="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" data-close-modal></div>
      <div class="relative h-[100dvh] w-full overflow-hidden bg-white shadow-2xl">
        <button type="button" class="absolute right-3 top-3 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-2xl leading-none text-slate-700 shadow-lg backdrop-blur hover:bg-slate-100 sm:right-5 sm:top-5" aria-label="Close details" data-close-modal>&times;</button>
        <div id="robot-modal-content" class="h-full overflow-y-auto overscroll-contain pb-28 sm:pb-0"></div>
        <div id="robot-modal-mobile-actions" class="absolute inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur sm:hidden"></div>
      </div>`;
    document.body.appendChild(modal);

    const closeModal = () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.classList.remove("overflow-hidden");
    };

    const openModal = (index) => {
      const product = products[index];
      const image = getImage(product, index);
      const images = (Array.isArray(product.images) && product.images.length)
        ? product.images
        : [image];
      const modalImages = images.map((source) => `
        <img src="${escapeHtml(source)}" alt="${escapeHtml(product.name)}" class="h-full min-w-0 flex-1 object-contain drop-shadow-xl">`).join("");
      const excluded = new Set(["id", "name", "category", "pages", "models", "images"]);
      const detailSections = Object.entries(product)
        .filter(([key, value]) => !excluded.has(key) && value !== undefined && value !== null && !(Array.isArray(value) && value.length === 0))
        .map(([key, value]) => `
          <section class="border-t border-slate-200 pt-5">
            <h3 class="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">${formatLabel(key)}</h3>
            <div class="mt-3 text-sm leading-7 text-slate-600">${formatValue(value)}</div>
          </section>`).join("");

      const modelTable = product.models?.length ? `
        <section class="border-t border-slate-200 pt-5">
          <h3 class="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Models</h3>
          <div class="-mx-1 mt-4 overflow-x-auto rounded-lg border border-slate-200">
            <table class="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr class="bg-slate-100 text-slate-800">${Object.keys(product.models[0]).map((key) => `<th class="px-3 py-3">${formatLabel(key)}</th>`).join("")}</tr>
              </thead>
              <tbody>${product.models.map((model) => `
                <tr class="border-t border-slate-200">${Object.entries(model).map(([, value]) => `<td class="px-3 py-3 text-slate-600">${formatValue(value)}</td>`).join("")}</tr>`).join("")}</tbody>
            </table>
          </div>
        </section>` : "";

      const content = document.getElementById("robot-modal-content");
      content.innerHTML = `
        <div class="grid min-h-full sm:grid-cols-[minmax(280px,.75fr)_1.25fr] lg:grid-cols-[minmax(360px,.75fr)_1.25fr]">
          <div class="flex h-56 items-center justify-center gap-2 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 p-4 sm:h-auto sm:min-h-full sm:p-8">
            ${modalImages}
          </div>
          <div class="min-w-0 p-5 pb-8 sm:p-8 lg:px-12 lg:py-10">
            <p class="pr-12 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">${escapeHtml(product.category || "Robot System")}</p>
            <h2 class="mt-3 pr-12 break-words text-2xl font-bold leading-tight text-slate-950 sm:text-3xl lg:text-4xl">${escapeHtml(product.name)}</h2>
            <div class="mt-6 space-y-5 sm:mt-7">
              ${detailSections}
              ${modelTable}
            </div>
            <a href="contact.html?product=${encodeURIComponent(product.name)}" class="mt-8 hidden min-h-12 items-center justify-center rounded-xl bg-amber-400 px-8 py-3.5 font-bold text-blue-950 shadow-lg shadow-amber-400/20 transition hover:bg-amber-300 sm:inline-flex">Send Enquiry</a>
          </div>
        </div>`;
      document.getElementById("robot-modal-mobile-actions").innerHTML = `
        <a href="contact.html?product=${encodeURIComponent(product.name)}" class="flex min-h-12 w-full items-center justify-center rounded-xl bg-amber-400 px-5 py-3 font-bold text-blue-950 shadow-lg shadow-amber-400/20">Send Enquiry</a>`;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.classList.add("overflow-hidden");
    };

    cards.innerHTML = products.map((product, index) => {
      const image = getImage(product, index);
      const machineRange = product.recommended_imm_tonnage || product.imm_size || product.category || "Industrial Robot";
      const feature = product.features?.[0] || product.applications?.[0] || getSummary(product);
      return `
        <article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl" id="${escapeHtml(product.id)}">
          <div class="relative flex h-72 items-center justify-center overflow-hidden bg-slate-100 p-6">
            <span class="absolute left-5 top-5 rounded-full bg-blue-950 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">${escapeHtml(product.category || "Robot")}</span>
            <img src="${image}" alt="${escapeHtml(product.name)}" class="h-full w-full object-contain transition duration-500 group-hover:scale-105" loading="lazy">
          </div>
          <div class="flex flex-1 flex-col p-6">
            <p class="text-xs font-bold uppercase tracking-[0.16em] text-blue-700">${escapeHtml(machineRange)}</p>
            <h3 class="mt-3 text-xl font-bold leading-snug text-slate-950">${escapeHtml(product.name)}</h3>
            <p class="mt-4 flex-1 text-sm leading-7 text-slate-600">${escapeHtml(feature)}</p>
            <button type="button" data-robot-index="${index}" class="mt-6 inline-flex items-center justify-between rounded-lg bg-blue-700 px-5 py-3.5 font-bold text-white transition hover:bg-blue-800">
              View Details <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>`;
    }).join("");

    cards.querySelectorAll("[data-robot-index]").forEach((button) => {
      button.addEventListener("click", () => openModal(Number(button.dataset.robotIndex)));
    });
    modal.querySelectorAll("[data-close-modal]").forEach((element) => {
      element.addEventListener("click", closeModal);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
    });

    if (gallery) {
      gallery.innerHTML = ["01", "02", "03", "04", "05", "06"].map((number) => `
        <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <img src="assets/images/robot-ppt/robot-slide-${number}.${number === "10" || number === "11" ? "png" : "jpg"}" alt="BSJ automation robot equipment presentation ${number}" class="aspect-[16/9] w-full object-cover" loading="lazy">
        </figure>`).join("");
    }
  } catch (error) {
    console.error(error);
    cards.innerHTML = `<p class="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">Unable to load the robot catalogue. Please try again.</p>`;
  }
})();
