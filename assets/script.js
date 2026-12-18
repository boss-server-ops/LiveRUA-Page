/**
 * LiveRUA Project Page Interactions
 * - Hero overview video renderer (config-driven via assets/demos.js)
 * - Clean 3-card editorial video gallery renderer (config-driven via assets/demos.js)
 * - 4-Tab Benchmark underline switcher
 * - Full-screen publication figure lightbox
 * - One-click BibTeX copy
 * - Left-rail active section scrollspy
 */

(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ------------------------------------------------------------------------
     1. Hero Overview Video (driven by window.LIVERUA_HERO_VIDEO)
     ------------------------------------------------------------------------ */
  const heroVideoEl = document.getElementById("hero-overview-video");
  const heroCfg = window.LIVERUA_HERO_VIDEO;

  if (heroVideoEl && heroCfg) {
    if (heroCfg.ready) {
      heroVideoEl.innerHTML = `
        <video controls preload="metadata" playsinline
               poster="${escapeHtml(heroCfg.posterSrc)}"
               aria-label="${escapeHtml(heroCfg.label)}">
          <source src="${escapeHtml(heroCfg.videoSrc)}" type="video/mp4" />
          Your browser does not support embedded HTML5 video.
        </video>
        <figcaption>
          <b>${escapeHtml(heroCfg.label)}.</b> ${escapeHtml(heroCfg.caption)}
        </figcaption>
      `;
    } else {
      heroVideoEl.innerHTML = `
        <div class="video-slot-placeholder hero-slot">
          <div class="slot-play" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>
          </div>
          <span class="slot-meta">Overview Video · Ready for Drop-In</span>
          <span class="slot-path">${escapeHtml(heroCfg.videoSrc)}</span>
        </div>
        <figcaption>
          <b>${escapeHtml(heroCfg.label)}.</b> ${escapeHtml(heroCfg.caption)}
        </figcaption>
      `;
    }
  }

  /* ------------------------------------------------------------------------
     2. Clean 2x2 Editorial Video Gallery (driven by window.LIVERUA_DEMOS)
     ------------------------------------------------------------------------ */
  const galleryEl = document.getElementById("video-gallery");
  const demos = Array.isArray(window.LIVERUA_DEMOS) ? window.LIVERUA_DEMOS : [];

  if (galleryEl && demos.length) {
    galleryEl.innerHTML = demos
      .map((d) => {
        const mediaHtml = d.ready
          ? `
            <div class="video-tile-media">
              <video controls preload="metadata" playsinline
                     ${d.posterSrc ? `poster="${escapeHtml(d.posterSrc)}"` : ""}
                     aria-label="${escapeHtml(d.title)}">
                <source src="${escapeHtml(d.videoSrc)}" type="video/mp4" />
                Your browser does not support embedded HTML5 video.
              </video>
            </div>
          `
          : `
            <div class="video-tile-media">
              <div class="video-slot-placeholder">
                <div class="slot-play" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.02-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z"/></svg>
                </div>
                <span class="slot-meta">Video ${escapeHtml(d.index)} · Coming Soon</span>
                <span class="slot-path">${escapeHtml(d.dropInPath)}</span>
              </div>
            </div>
          `;

        return `
          <article class="video-tile">
            ${mediaHtml}
            <div class="video-tile-body">
              <div class="video-tile-meta">
                <span class="video-tile-tag">${escapeHtml(d.tag)}</span>
                <span class="video-tile-idx ${d.ready ? "live" : ""}">${d.ready ? `${escapeHtml(d.index)} · Live` : `${escapeHtml(d.index)} · Slot`}</span>
              </div>
              <h3>${escapeHtml(d.title)}</h3>
              <p>${escapeHtml(d.caption)}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     3. Benchmark Tabs
     ------------------------------------------------------------------------ */
  const tabButtons = document.querySelectorAll(".exp-tab-btn");
  const tabPanels = document.querySelectorAll(".exp-panel");

  function activateExpTab(targetId) {
    tabButtons.forEach((b) => {
      const active = b.dataset.tab === targetId;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", String(active));
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetId);
    });
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => activateExpTab(btn.dataset.tab));
  });

  const ALLOWED_TABS = new Set(Array.from(tabButtons, (b) => b.dataset.tab));
  const params = new URLSearchParams(window.location.search);
  const requestedTab = params.get("tab");
  if (requestedTab && ALLOWED_TABS.has(requestedTab) && document.getElementById(requestedTab)) {
    activateExpTab(requestedTab);
  }

  /* ------------------------------------------------------------------------
     4. Publication Figure Lightbox
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById("figure-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, alt, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    if (lightboxCaption) lightboxCaption.textContent = caption || alt || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".figure-clickable").forEach((el) => {
    const triggerOpen = () => {
      const img = el.querySelector("img");
      if (!img) return;
      const figCaption = el.parentElement
        ? el.parentElement.querySelector("figcaption")
        : null;
      openLightbox(
        img.getAttribute("src"),
        img.getAttribute("alt"),
        figCaption ? figCaption.textContent.trim() : img.getAttribute("alt")
      );
    };
    el.addEventListener("click", triggerOpen);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerOpen();
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  /* ------------------------------------------------------------------------
     5. One-Click BibTeX Copy
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-bibtex-btn");
  const bibtexCode = document.getElementById("bibtex-code");

  if (copyBtn && bibtexCode) {
    const defaultLabel = copyBtn.textContent.trim() || "Copy BibTeX";
    let copyResetTimer = null;
    copyBtn.addEventListener("click", async () => {
      const text = bibtexCode.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      if (copyResetTimer !== null) {
        clearTimeout(copyResetTimer);
      }
      copyBtn.classList.add("copied");
      copyBtn.textContent = "Copied";
      copyResetTimer = setTimeout(() => {
        copyBtn.classList.remove("copied");
        copyBtn.textContent = defaultLabel;
        copyResetTimer = null;
      }, 1800);
    });
  }

  /* ------------------------------------------------------------------------
     6. Left-Rail Scrollspy
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("section.article-section[id]");
  const railAnchors = document.querySelectorAll(".rail-nav a[href^='#']");

  if ("IntersectionObserver" in window && sections.length && railAnchors.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          railAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
})();
