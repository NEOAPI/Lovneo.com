(function () {
  const previews = {
    "Dentia Clinic": {
      url: "https://reachlovneo.github.io/Dentia_clinic/",
      label: "Dental clinic landing page",
      accent: "#38bdf8"
    },
    "LOVNEO Gym": {
      url: "https://gym-elit.reachlovneo.workers.dev/",
      label: "Premium fitness center landing page",
      accent: "#f97316"
    },
    "Woodform Studio": {
      url: "https://solitary-shadow-c63f.apitestneo.workers.dev/",
      label: "Furniture studio landing page",
      accent: "#a3e635"
    },
    "IronX Studio": {
      url: "https://snowy-grass-af82.reachlovneo.workers.dev/",
      label: "Fitness studio landing page",
      accent: "#f97316"
    },
    "LOVnEo Restaurant": {
      url: "https://muddy-art-22dc.reachlovneo.workers.dev/",
      label: "Restaurant landing page",
      accent: "#f43f5e"
    }
  };

  function addStyles() {
    if (document.getElementById("lovneo-local-preview-styles")) return;

    const style = document.createElement("style");
    style.id = "lovneo-local-preview-styles";
    style.textContent = `
      .local-preview-shell {
        margin: 0 0 3rem;
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 26px;
        background: #050507;
        box-shadow: 0 24px 60px rgba(0,0,0,0.42);
        overflow: hidden;
        position: relative;
      }

      .local-preview-toolbar {
        min-height: 54px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.8rem 1rem;
        border-bottom: 1px solid rgba(255,255,255,0.08);
        background: linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03));
      }

      .local-preview-window-dots {
        display: flex;
        gap: 0.45rem;
        flex: 0 0 auto;
      }

      .local-preview-window-dots span {
        width: 10px;
        height: 10px;
        border-radius: 999px;
        display: block;
      }

      .local-preview-window-dots span:nth-child(1) { background: #ff5f57; }
      .local-preview-window-dots span:nth-child(2) { background: #ffbd2e; }
      .local-preview-window-dots span:nth-child(3) { background: #28c840; }

      .local-preview-title {
        min-width: 0;
        color: #fff;
        font-family: Outfit, sans-serif;
        font-size: 0.95rem;
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      .local-preview-link {
        color: #050507;
        background: #fff;
        border-radius: 999px;
        padding: 0.48rem 0.95rem;
        font-family: Outfit, sans-serif;
        font-size: 0.85rem;
        font-weight: 700;
        text-decoration: none;
        flex: 0 0 auto;
      }

      .local-preview-frame-wrap {
        height: min(64vw, 620px);
        min-height: 360px;
        background:
          radial-gradient(circle at 78% 12%, var(--preview-accent), transparent 24rem),
          #08080a;
        position: relative;
        overflow: hidden;
      }

      .local-preview-frame {
        width: 100%;
        height: 100%;
        border: 0;
        background: #fff;
        display: block;
      }

      .local-preview-fallback {
        position: absolute;
        inset: auto 1rem 1rem;
        padding: 0.9rem 1rem;
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 16px;
        background: rgba(5,5,7,0.86);
        color: rgba(255,255,255,0.78);
        font-size: 0.9rem;
        backdrop-filter: blur(12px);
        pointer-events: none;
      }

      @media (max-width: 768px) {
        .local-preview-toolbar {
          align-items: flex-start;
          flex-direction: column;
        }

        .local-preview-title {
          white-space: normal;
        }

        .local-preview-link {
          width: 100%;
          text-align: center;
        }

        .local-preview-frame-wrap {
          height: 520px;
          min-height: 520px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function createPreview(projectName, config) {
    const shell = document.createElement("section");
    shell.className = "local-preview-shell";
    shell.dataset.localPreviewName = projectName;
    shell.style.setProperty("--preview-accent", `${config.accent}33`);

    shell.innerHTML = `
      <div class="local-preview-toolbar">
        <div class="local-preview-window-dots" aria-hidden="true">
          <span></span><span></span><span></span>
        </div>
        <div class="local-preview-title">${projectName} - ${config.label}</div>
        <a class="local-preview-link" href="${config.url}" target="_blank" rel="noopener noreferrer">Open Site</a>
      </div>
      <div class="local-preview-frame-wrap">
        <iframe
          class="local-preview-frame"
          src="${config.url}"
          title="${projectName} landing page preview"
          loading="lazy"
          referrerpolicy="no-referrer"
        ></iframe>
        <div class="local-preview-fallback">Live landing-page preview. Use Open Site if a browser security rule blocks the frame.</div>
      </div>
    `;

    return shell;
  }

  function enhanceLocalBusiness() {
    if (!location.pathname.includes("/project/local-business")) return;
    addStyles();

    Object.keys(previews).forEach((projectName) => {
      if (document.querySelector(`[data-local-preview-name="${projectName.replace(/"/g, "&quot;")}"]`)) return;

      const headings = Array.from(document.querySelectorAll("h2"));
      const heading = headings.find((item) => item.textContent.trim() === projectName);
      if (!heading) return;

      let card = heading.parentElement;
      while (card && card !== document.body) {
        const text = card.innerText || "";
        if (text.includes(projectName) && text.includes("Key Features") && text.includes("Tech Stack")) break;
        card = card.parentElement;
      }
      if (!card || card === document.body) return;

      const grid = Array.from(card.querySelectorAll("div")).find((child) => {
        const text = child.innerText || "";
        return text.includes("Key Features") && text.includes("Tech Stack");
      });

      const preview = createPreview(projectName, previews[projectName]);
      if (grid) {
        card.insertBefore(preview, grid);
      } else {
        heading.insertAdjacentElement("afterend", preview);
      }
    });
  }

  function scheduleEnhancement() {
    window.requestAnimationFrame(() => {
      enhanceLocalBusiness();
      setTimeout(enhanceLocalBusiness, 300);
      setTimeout(enhanceLocalBusiness, 900);
      setTimeout(enhanceLocalBusiness, 1800);
    });
  }

  ["pushState", "replaceState"].forEach((method) => {
    const original = history[method];
    history[method] = function () {
      const result = original.apply(this, arguments);
      scheduleEnhancement();
      return result;
    };
  });

  window.addEventListener("popstate", scheduleEnhancement);
  window.addEventListener("DOMContentLoaded", scheduleEnhancement);
  window.addEventListener("load", scheduleEnhancement);
  const observer = new MutationObserver(() => {
    if (location.pathname.includes("/project/local-business")) enhanceLocalBusiness();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  scheduleEnhancement();
})();
