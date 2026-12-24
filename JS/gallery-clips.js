document.addEventListener("DOMContentLoaded", () => {
  const clips = Array.isArray(window.NETHERWORLD_CLIPS) ? window.NETHERWORLD_CLIPS : [];
  const archive = document.getElementById("open-archive-container");
  const toolbar = archive?.querySelector(".archive-toolbar");
  const imageGrid = document.getElementById("archive-grid");
  const folderName = document.getElementById("current-folder-name");
  if (!archive || !toolbar || !imageGrid || !folderName || !clips.length) return;

  const clipButton = document.createElement("button");
  clipButton.type = "button";
  clipButton.className = "gallery-clip-toggle interactive";
  clipButton.textContent = `WATCH CLIPS · ${clips.length}`;
  toolbar.appendChild(clipButton);

  const clipGrid = document.createElement("section");
  clipGrid.id = "gallery-clip-grid";
  clipGrid.className = "gallery-clip-grid hidden";
  clipGrid.setAttribute("aria-label", "Video clip archive");
  imageGrid.insertAdjacentElement("afterend", clipGrid);

  const viewer = document.createElement("div");
  viewer.className = "gallery-clip-viewer hidden";
  viewer.setAttribute("role", "dialog");
  viewer.setAttribute("aria-modal", "true");
  viewer.setAttribute("aria-label", "Video clip player");
  viewer.innerHTML = `
    <button type="button" class="gallery-clip-close" aria-label="Close video">×</button>
    <div class="gallery-clip-player-wrap">
      <video class="gallery-clip-player" controls playsinline preload="metadata"></video>
      <p class="gallery-clip-caption"></p>
    </div>`;
  document.body.appendChild(viewer);

  const player = viewer.querySelector("video");
  const caption = viewer.querySelector(".gallery-clip-caption");
  const closeButton = viewer.querySelector(".gallery-clip-close");
  let currentClip = "";

  const mediaUrl = (path) => "../" + path.split("/").map(encodeURIComponent).join("/");
  const displayName = (path) => decodeURIComponent(path.split("/").pop().replace(/\.mp4$/i, "").replace(/[_]+/g, " "));

  function openClip(path) {
    currentClip = path;
    player.pause();
    player.src = mediaUrl(path);
    player.load();
    caption.textContent = displayName(path);
    viewer.classList.remove("hidden");
    document.body.classList.add("gallery-video-open");
    player.play().catch(() => {});
  }

  function closeClip() {
    player.pause();
    player.removeAttribute("src");
    player.load();
    viewer.classList.add("hidden");
    document.body.classList.remove("gallery-video-open");
    currentClip = "";
  }

  closeButton.addEventListener("click", closeClip);
  viewer.addEventListener("click", (event) => {
    if (event.target === viewer) closeClip();
  });
  document.addEventListener("keydown", (event) => {
    if (viewer.classList.contains("hidden")) return;
    if (event.key === "Escape") closeClip();
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const video = entry.target.querySelector("video");
      if (video && !video.dataset.loaded) {
        video.src = video.dataset.src;
        video.dataset.loaded = "true";
        video.load();
      }
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "180px" });

  clips.forEach((path, index) => {
    const card = document.createElement("article");
    card.className = "gallery-clip-card";
    const preview = document.createElement("video");
    preview.className = "gallery-clip-preview";
    preview.muted = true;
    preview.playsInline = true;
    preview.preload = "none";
    preview.dataset.src = mediaUrl(path);
    preview.setAttribute("aria-label", displayName(path));

    const play = document.createElement("button");
    play.type = "button";
    play.className = "gallery-clip-play";
    play.textContent = "▶ PLAY CLIP";
    play.addEventListener("click", () => openClip(path));

    const title = document.createElement("p");
    title.className = "gallery-clip-title";
    title.textContent = displayName(path);

    const number = document.createElement("span");
    number.className = "gallery-clip-number";
    number.textContent = `CLIP ${String(index + 1).padStart(3, "0")}`;

    card.append(preview, number, title, play);
    card.addEventListener("pointerenter", () => {
      if (!preview.dataset.loaded) {
        preview.src = preview.dataset.src;
        preview.dataset.loaded = "true";
        preview.load();
      }
      preview.play().catch(() => {});
    });
    card.addEventListener("pointerleave", () => {
      preview.pause();
      try { preview.currentTime = 0; } catch {}
    });
    card.addEventListener("click", (event) => {
      if (event.target !== play) openClip(path);
    });
    clipGrid.appendChild(card);
    observer.observe(card);
  });

  clipButton.addEventListener("click", () => {
    const showing = !clipGrid.classList.contains("hidden");
    clipGrid.classList.toggle("hidden", showing);
    imageGrid.classList.toggle("hidden", !showing);
    clipButton.classList.toggle("is-active", !showing);
    clipButton.textContent = showing ? `WATCH CLIPS · ${clips.length}` : "RETURN TO IMAGES";
    const search = document.getElementById("archive-search");
    if (search) search.disabled = !showing;
  });

  const archiveObserver = new MutationObserver(() => {
    const isOtm = folderName.textContent.toUpperCase().includes("OTM");
    clipButton.classList.toggle("hidden", !isOtm);
    if (!isOtm) {
      clipGrid.classList.add("hidden");
      imageGrid.classList.remove("hidden");
      clipButton.classList.remove("is-active");
      clipButton.textContent = `WATCH CLIPS · ${clips.length}`;
    }
  });
  archiveObserver.observe(folderName, { childList: true, characterData: true, subtree: true });
  clipButton.classList.add("hidden");
});
