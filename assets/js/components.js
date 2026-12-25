
function renderHeader() {
  const currentPage = location.pathname.split("/").pop() || "index.html";

  return `
    <div class="bg-slate-950 text-slate-300 text-xs sm:text-sm">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex flex-wrap justify-between gap-2">
        <p>Precision Engineering Since ${SITE_CONFIG.company.established}</p>
        <a href="mailto:${SITE_CONFIG.contact.email}" class="hover:text-amber-400 transition">
          ${SITE_CONFIG.contact.email}
        </a>
      </div>
    </div>

    <header class="modern-navbar sticky top-0 z-50">
      <nav class="mx-auto max-w-7xl px-4 sm:px-6 py-3.5 flex items-center justify-between gap-5">
        <a href="index.html" class="flex items-center gap-3 shrink-0">
          <img src="${SITE_CONFIG.logo.image}"
            alt="${SITE_CONFIG.logo.alt}"
            class="h-12 w-auto max-w-[220px] rounded-lg bg-white p-1 object-contain"
            onerror="this.style.display='none'">
        </a>

        <button id="menu-toggle"
          type="button"
          aria-label="Open navigation"
          aria-expanded="false"
          aria-controls="mobile-menu"
          class="md:hidden rounded-lg border border-slate-200 p-2 text-slate-800 transition hover:bg-slate-100">
          <svg id="menu-icon" xmlns="http://www.w3.org/2000/svg"
            width="24" height="24" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round">
            <path d="M4 7h16M4 12h16M4 17h16"/>
          </svg>
        </button>

        <div class="hidden md:flex items-center gap-5 lg:gap-7">
          ${SITE_CONFIG.navigation.map(item => {
            if (item.label === "Products") {
              return `
                <div class="relative group">
                  <a href="${item.url}"
                    ${currentPage === item.url ? 'aria-current="page"' : ""}
                    class="inline-flex items-center gap-1 text-sm font-semibold transition hover:text-blue-700
                    ${currentPage === item.url ? "text-blue-800" : "text-slate-600"}">
                    ${item.label}
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24"
                      fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                      class="transition-transform group-hover:rotate-180" aria-hidden="true">
                      <path d="m6 9 6 6 6-6"/>
                    </svg>
                  </a>
                  <div class="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div class="overflow-hidden rounded-lg border border-slate-200 bg-white py-2 shadow-xl">
                      <a href="hot-runner.html" class="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">Hot Runner Systems</a>
                      <a href="auxiliary-equipment.html" class="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">Auxiliary Equipment</a>
                      <a href="robot-systems.html" class="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">Robot Systems</a>
                      <a href="oil-type-mold-temperature-controller.html" class="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">Oil-Type Controllers</a>
                      <a href="water-type-mold-temperature-controller.html" class="block px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-800">Water-Type Controllers</a>
                    </div>
                  </div>
                </div>
              `;
            }

            return `
              <a href="${item.url}"
                ${currentPage === item.url ? 'aria-current="page"' : ""}
                class="text-sm font-semibold transition hover:text-blue-700
                ${currentPage === item.url ? "text-blue-800" : "text-slate-600"}">
                ${item.label}
              </a>
            `;
          }).join("")}

          <a href="contact.html"
            class="inline-flex items-center gap-2 rounded bg-blue-950 px-5 py-3 text-sm font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-blue-700">
            Request a Quote <span>↗</span>
          </a>
        </div>
      </nav>

      <div id="mobile-menu-backdrop" class="mobile-menu-backdrop md:hidden" aria-hidden="true"></div>
      <aside id="mobile-menu" class="mobile-menu-drawer md:hidden" aria-hidden="true" aria-label="Mobile navigation">
        <div class="mobile-drawer-head">
          <img src="${SITE_CONFIG.logo.image}" alt="${SITE_CONFIG.logo.alt}" class="h-10 w-auto rounded bg-white p-1 object-contain">
          <button id="mobile-menu-close" type="button" aria-label="Close navigation">×</button>
        </div>
        <div class="mobile-drawer-links">
          ${SITE_CONFIG.navigation.map((item, index) => {
            if (item.label === "Products") {
              return `
                <details class="mobile-drawer-product" style="--drawer-index:${index}">
                  <summary>
                    <span><small>0${index + 1}</small>${item.label}</span><span aria-hidden="true">⌄</span>
                  </summary>
                  <div class="mobile-drawer-submenu">
                    <a href="hot-runner.html">Hot Runner Systems</a>
                    <a href="auxiliary-equipment.html">Auxiliary Equipment</a>
                    <a href="robot-systems.html">Robot Systems</a>
                  </div>
                </details>
              `;
            }

            return `
              <a href="${item.url}" style="--drawer-index:${index}" class="mobile-drawer-link ${currentPage === item.url ? "is-current" : ""}">
                <span><small>0${index + 1}</small>${item.label}</span><span aria-hidden="true">→</span>
              </a>
            `;
          }).join("")}
        </div>
        <a href="contact.html" class="mobile-drawer-cta">Request a Quote <span>→</span></a>
      </aside>
    </header>
    <a href="https://wa.me/917498714509?text=${encodeURIComponent("Hello BSJ, I would like to make an enquiry.")}"
      target="_blank"
      rel="noopener noreferrer"
      class="whatsapp-float"
      aria-label="Chat with BSJ on WhatsApp">
      <span class="whatsapp-pulse" aria-hidden="true"></span>
      <svg viewBox="0 0 32 32" aria-hidden="true" class="h-7 w-7 fill-current">
        <path d="M16.04 3A12.93 12.93 0 0 0 5.1 22.25L3.3 28.7l6.61-1.73A13 13 0 1 0 16.04 3Zm0 23.63a10.63 10.63 0 0 1-5.42-1.49l-.39-.23-3.92 1.03 1.05-3.82-.25-.4A10.65 10.65 0 1 1 16.04 26.63Zm5.84-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.1-.5-.16-.72.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.42 4.79.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z"/>
      </svg>
      <span class="whatsapp-label">WhatsApp</span>
    </a>
  `;
}





function renderFooter() {
  return `
    <footer class="bg-slate-950 text-slate-300">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-8">
        <div class="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="index.html" class="inline-flex items-center">
              <img src="${SITE_CONFIG.logo.image}" alt="${SITE_CONFIG.logo.alt}" class="h-14 w-auto max-w-[240px] rounded bg-white p-2 object-contain">
            </a>
            <p class="mt-5 text-sm leading-7 text-slate-400">
              ${SITE_CONFIG.company.description}
            </p>
          </div>

          <div>
            <h2 class="mb-5 font-bold text-white">Quick Links</h2>
            <div class="flex flex-col gap-3 text-sm">
              ${SITE_CONFIG.navigation.map(item => `
                <a href="${item.url}" class="transition hover:text-white">
                  ${item.label}
                </a>
              `).join("")}
            </div>
          </div>

          <div>
            <h2 class="mb-5 font-bold text-white">Industries</h2>
            <div class="flex flex-col gap-3 text-sm">
              ${SITE_CONFIG.industries.map(item => `
                <span>${item.title}</span>
              `).join("")}
            </div>
          </div>

          <div>
            <h2 class="mb-5 font-bold text-white">Contact Information</h2>
            <div class="flex flex-col gap-4 break-words text-sm">
              <a href="mailto:${SITE_CONFIG.contact.email}"
                class="transition hover:text-white">
                ${SITE_CONFIG.contact.email}
              </a>
              <a href="tel:${SITE_CONFIG.contact.phone.replace(/[^+\\d]/g, '')}"
                class="transition hover:text-white">
                ${SITE_CONFIG.contact.phone}
              </a>
              <p>${SITE_CONFIG.contact.address}</p>
              <a href="contact.html" class="font-semibold text-blue-400 hover:text-blue-300">
                Discuss Your Project ↗
              </a>
            </div>
          </div>
        </div>

        <div class="flex flex-col justify-between gap-3 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© <span id="current-year"></span> ${SITE_CONFIG.company.name}. All rights reserved.</p>
          <a href="contact.html" class="hover:text-white">Contact Us ↗</a>
        </div>
      </div>
    </footer>
  `;
}
