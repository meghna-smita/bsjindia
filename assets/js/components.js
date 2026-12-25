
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

      <div id="mobile-menu" class="hidden border-t border-slate-200 bg-white md:hidden">
        <div class="mx-auto max-w-7xl px-4 pb-5">
          ${SITE_CONFIG.navigation.map(item => {
            if (item.label === "Products") {
              return `
                <details class="border-b border-slate-100">
                  <summary class="flex cursor-pointer list-none items-center justify-between py-4 text-sm font-semibold ${currentPage === item.url ? "text-blue-800" : "text-slate-700"}">
                    ${item.label}<span aria-hidden="true">⌄</span>
                  </summary>
                  <div class="pb-3 pl-4">
                    <a href="hot-runner.html" class="block py-3 text-sm text-slate-600">Hot Runner Systems</a>
                    <a href="auxiliary-equipment.html" class="block py-3 text-sm text-slate-600">Auxiliary Equipment</a>
                    <a href="robot-systems.html" class="block py-3 text-sm text-slate-600">Robot Systems</a>
     
                  </div>
                </details>
              `;
            }

            return `
              <a href="${item.url}"
                class="flex items-center justify-between border-b border-slate-100 py-4 text-sm font-semibold
                ${currentPage === item.url ? "text-blue-800" : "text-slate-700"}">
                ${item.label}<span>↗</span>
              </a>
            `;
          }).join("")}

          <a href="contact.html"
            class="mt-4 flex justify-center rounded bg-blue-950 px-5 py-3 font-bold text-white transition hover:bg-blue-700">
            Request a Quote
          </a>
        </div>
      </div>
    </header>
    <a href="https://wa.me/917498714509?text=${encodeURIComponent("Hello BSJ, I would like to make an enquiry.")}"
      target="_blank"
      rel="noopener noreferrer"
      class="whatsapp-float"
      aria-label="Chat with BSJ on WhatsApp">
      <span class="whatsapp-pulse" aria-hidden="true"></span>
      <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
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
