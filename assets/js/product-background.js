(function () {
  const processed = new WeakSet();

  function removeBackground(image) {
    if (!image || processed.has(image) || image.dataset.backgroundProcessed === "true") return;
    if (!image.complete || image.naturalWidth === 0) {
      image.addEventListener("load", () => removeBackground(image), { once: true });
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.drawImage(image, 0, 0);

      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      const { data, width, height } = pixels;
      const visited = new Uint8Array(width * height);
      const queue = [];

      const cornerSamples = [];
      const cornerPoints = [[0, 0], [width - 1, 0], [0, height - 1], [width - 1, height - 1]];
      cornerPoints.forEach(([x, y]) => {
        const offset = (y * width + x) * 4;
        cornerSamples.push([data[offset], data[offset + 1], data[offset + 2]]);
      });
      const background = cornerSamples.reduce((sum, point) => [
        sum[0] + point[0] / cornerSamples.length,
        sum[1] + point[1] / cornerSamples.length,
        sum[2] + point[2] / cornerSamples.length
      ], [0, 0, 0]);

      const isBackground = (index) => {
        const offset = index * 4;
        const r = data[offset];
        const g = data[offset + 1];
        const b = data[offset + 2];
        const distance = Math.sqrt(
          (r - background[0]) ** 2 +
          (g - background[1]) ** 2 +
          (b - background[2]) ** 2
        );
        const brightness = (r + g + b) / 3;
        const neutral = Math.max(r, g, b) - Math.min(r, g, b) < 28;
        return distance < 38 && brightness > 175 && neutral;
      };

      const enqueue = (x, y) => {
        if (x < 0 || y < 0 || x >= width || y >= height) return;
        const index = y * width + x;
        if (!visited[index] && isBackground(index)) {
          visited[index] = 1;
          queue.push(index);
        }
      };

      for (let x = 0; x < width; x++) {
        enqueue(x, 0);
        enqueue(x, height - 1);
      }
      for (let y = 0; y < height; y++) {
        enqueue(0, y);
        enqueue(width - 1, y);
      }

      for (let cursor = 0; cursor < queue.length; cursor++) {
        const index = queue[cursor];
        const x = index % width;
        const y = Math.floor(index / width);
        data[index * 4 + 3] = 0;
        enqueue(x - 1, y);
        enqueue(x + 1, y);
        enqueue(x, y - 1);
        enqueue(x, y + 1);
      }

      context.putImageData(pixels, 0, 0);
      processed.add(image);
      image.dataset.backgroundProcessed = "true";
      image.src = canvas.toDataURL("image/png");
      image.classList.remove("product-photo");
      image.style.mixBlendMode = "normal";
    } catch (error) {
      console.warn("Product background removal skipped:", error);
    }
  }

  function scan(root = document) {
    root.querySelectorAll("img.product-photo").forEach(removeBackground);
  }

  scan();
  new MutationObserver((records) => {
    records.forEach((record) => record.addedNodes.forEach((node) => {
      if (!(node instanceof Element)) return;
      if (node.matches("img.product-photo")) removeBackground(node);
      scan(node);
    }));
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
