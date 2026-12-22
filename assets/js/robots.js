(async function () {
  const response = await fetch("assets/data/robots.json");
  if (!response.ok) throw new Error("Unable to load robot catalogue");
  const data = await response.json();

  const cards = document.getElementById("robot-cards");
  cards.innerHTML = data.robots.map((robot, index) => `
    <article class="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" id="${robot.id}">
      <div class="relative flex h-72 items-center justify-center overflow-hidden bg-slate-50 p-7">
        <span class="absolute left-5 top-5 rounded-full bg-blue-950 px-3 py-1 text-xs font-bold text-white">${robot.series}</span>
        ${robot.secondaryImage ? `
          <div class="flex h-full w-full items-center justify-center gap-3">
            <img src="${robot.image}" alt="${robot.name}" class="h-full w-[48%] object-contain" loading="lazy">
            <img src="${robot.secondaryImage}" alt="${robot.name} alternate configuration" class="h-full w-[48%] object-contain" loading="lazy">
          </div>` : `
          <img src="${robot.image}" alt="${robot.name}" class="h-full w-full object-contain transition duration-500 group-hover:scale-105" loading="lazy">`}
      </div>
      <div class="p-6">
        <p class="text-xs font-bold uppercase tracking-[0.18em] text-blue-700">${robot.machineRange} injection molding machines</p>
        <h3 class="mt-3 text-xl font-bold leading-snug text-slate-950">${robot.name}</h3>
        <p class="mt-4 text-sm leading-7 text-slate-600">${robot.summary}</p>
        <ul class="mt-5 space-y-2 text-sm text-slate-700">
          ${robot.specifications.slice(0, 4).map(item => `<li class="flex gap-2"><span class="text-amber-500">•</span><span>${item}</span></li>`).join("")}
        </ul>
        <a href="contact.html?product=${encodeURIComponent(robot.name)}" class="mt-6 inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">Request details <span aria-hidden="true">→</span></a>
      </div>
    </article>`).join("");

  document.getElementById("robot-gallery").innerHTML = data.gallery.map((image, index) => `
    <figure class="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <img src="${image}" alt="BSJ automation robot equipment presentation ${index + 1}" class="aspect-[16/9] w-full object-cover" loading="lazy">
    </figure>`).join("");
})();
