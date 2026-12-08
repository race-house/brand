(() => {
  const VARIANT_CONFIG = {
    indigo: {
      src: "logo/rh-indigo.svg",
      caption:
        "<strong>rh-indigo.svg</strong> — Org avatar, app icon, and square crops. Clears circular masks (GitHub, Slack) cleanly.",
    },
    light: {
      src: "logo/rh-light.svg",
      caption:
        "<strong>rh-light.svg</strong> — Light backgrounds, documentation, and print on #F5F2FA.",
    },
    "mark-white": {
      src: "logo/rh-mark-white.svg",
      caption:
        "<strong>rh-mark-white.svg</strong> — Transparent white mark with tight viewBox for dark headers and slides.",
    },
    "mark-dark": {
      src: "logo/rh-mark-dark.svg",
      caption:
        "<strong>rh-mark-dark.svg</strong> — Transparent dark mark for light surfaces when you do not want the square tile.",
    },
  };

  const stageCanvas = document.getElementById("stage-canvas");
  const stageArtwork = document.getElementById("stage-artwork");
  const stageImg = document.getElementById("stage-img");
  const stageCaption = document.getElementById("stage-caption");
  const variantTabs = document.querySelectorAll(".tab-btn");
  const toggleCircle = document.getElementById("toggle-circle");
  const toggleGuides = document.getElementById("toggle-guides");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  variantTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const variant = btn.dataset.variant;
      const config = VARIANT_CONFIG[variant];
      if (!config) return;

      variantTabs.forEach((tab) => {
        const active = tab === btn;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });

      stageCanvas.dataset.variant = variant;
      stageImg.src = config.src;
      stageCaption.innerHTML = config.caption;
    });
  });

  if (toggleCircle) {
    toggleCircle.addEventListener("click", () => {
      const next = toggleCircle.getAttribute("aria-pressed") !== "true";
      toggleCircle.setAttribute("aria-pressed", String(next));
      stageArtwork.classList.toggle("is-circle", next);
    });
  }

  if (toggleGuides) {
    toggleGuides.addEventListener("click", () => {
      const next = toggleGuides.getAttribute("aria-pressed") !== "true";
      toggleGuides.setAttribute("aria-pressed", String(next));
      stageArtwork.classList.toggle("show-guides", next);
    });
  }

  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);
    } catch {
      showToast("Copy failed — please copy manually.");
    }
  }

  document.querySelectorAll(".swatch-card").forEach((card) => {
    card.addEventListener("click", () => {
      const hex = card.dataset.hex;
      if (hex) {
        copyText(hex, `Copied ${hex}`);
      }
    });
  });

  document.querySelectorAll(".copy-svg-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const path = btn.dataset.svg;
      if (!path) return;
      try {
        const res = await fetch(path);
        const svgText = await res.text();
        await copyText(svgText, `Copied ${path} markup`);
      } catch {
        showToast("Could not load SVG markup.");
      }
    });
  });

  document.querySelectorAll(".copy-url-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const path = btn.dataset.path;
      if (!path) return;
      const fullUrl = new URL(path, window.location.href).href;
      copyText(fullUrl, `Copied ${fullUrl}`);
    });
  });

  const copySnippetBtn = document.getElementById("copy-snippet-btn");
  const toggleSnippetUrlsBtn = document.getElementById("toggle-snippet-urls");
  const snippetEl = document.getElementById("favicon-snippet");

  function renderSnippet(useFullUrls) {
    if (!snippetEl) return;
    const prefix = useFullUrls
      ? new URL("./", window.location.href).href.replace(/\/$/, "")
      : "";
    snippetEl.textContent = [
      `<link rel="icon" href="${prefix}/favicon/favicon.ico" sizes="any">`,
      `<link rel="icon" href="${prefix}/favicon/favicon.svg" type="image/svg+xml">`,
      `<link rel="icon" href="${prefix}/favicon/favicon-32.png" type="image/png" sizes="32x32">`,
      `<link rel="apple-touch-icon" href="${prefix}/favicon/apple-touch-icon.png">`,
    ].join("\n");
  }

  if (toggleSnippetUrlsBtn && snippetEl) {
    toggleSnippetUrlsBtn.addEventListener("click", () => {
      const next = toggleSnippetUrlsBtn.getAttribute("aria-pressed") !== "true";
      toggleSnippetUrlsBtn.setAttribute("aria-pressed", String(next));
      renderSnippet(next);
    });
  }

  if (copySnippetBtn && snippetEl) {
    copySnippetBtn.addEventListener("click", () => {
      copyText(snippetEl.textContent.trim(), "Copied favicon HTML snippet");
    });
  }
})();
