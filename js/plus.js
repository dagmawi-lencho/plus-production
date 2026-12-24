(function () {
  const PAGE = document.body.dataset.page || "home";
  const YEAR = new Date().getFullYear();
  const ON_GITHUB = /\.github\.io$/.test(location.hostname);
  const MEDIA_ROOT = ON_GITHUB
    ? "https://media.githubusercontent.com/media/dagmawi-lencho/plus-production/main/"
    : "";

  function media(path) {
    if (!path || path.startsWith("http")) return path || "";
    return MEDIA_ROOT + path;
  }

  const logo = (size) => `
    <a class="logo ${size || ""}" href="index.html" aria-label="PLUS PRODUCTION, home">
      <img src="${media(size === "lg" ? "public/media/logo.webp" : "public/media/logo-sm.webp")}" alt="" width="900" height="583">
    </a>`;

  const links = [
    ["index.html", "Home", "home"],
    ["about.html", "About", "about"],
    ["services.html", "Services", "services"],
    ["packages.html", "Packages", "packages"],
    ["portfolio.html", "Portfolio", "portfolio"],
    ["contact.html", "Contact", "contact"],
  ];

  function chrome() {
    const holes = Array.from({ length: 18 }, () => "<i></i>").join("");
    const nav = links
      .map(
        ([href, label, id]) =>
          `<li><a href="${href}" class="${PAGE === id ? "is-on" : ""}"${PAGE === id ? ' aria-current="page"' : ""}>${label}</a></li>`
      )
      .join("");

    document.body.insertAdjacentHTML(
      "afterbegin",
      `<a class="skip" href="#content">Skip to content</a>
       <div class="grain" aria-hidden="true"></div>
       <div class="sprocket" aria-hidden="true">${holes}</div>
       <div class="sprocket sprocket-right" aria-hidden="true">${holes}</div>
       <header class="site-header">
         ${logo()}
         <nav class="nav-panel" id="nav-panel" aria-label="Primary">
           <ul class="nav-links">${nav}</ul>
           <a class="btn btn-lime menu-cta" href="contact.html#inquiry">Start a project</a>
         </nav>
         <a class="btn btn-lime header-cta" href="contact.html#inquiry">Start a project</a>
         <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-panel">
           <span class="sr">Menu</span><span></span><span></span>
         </button>
       </header>`
    );

    document.body.insertAdjacentHTML(
      "beforeend",
      `<footer class="site-footer">
         <div class="wrap foot-grid">
           <div>
             ${logo("lg")}
             <p class="foot-tag">We Create Stories That Build Brands.</p>
             <p class="foot-note">Premium social media and video production agency in Addis Ababa.</p>
           </div>
           <div>
             <p class="foot-label">Navigate</p>
             <ul class="foot-links">${links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}
             <li><a href="terms.html">Terms</a></li></ul>
           </div>
           <div>
             <p class="foot-label">Services</p>
             <ul class="foot-links">
               <li><a href="services.html#photography">Photography</a></li>
               <li><a href="services.html#commercial-video">Campaign Films</a></li>
               <li><a href="services.html#lip-sync">Lip-Sync</a></li>
               <li><a href="services.html#branding">Identity</a></li>
               <li><a href="services.html">All services</a></li>
             </ul>
           </div>
           <div>
             <p class="foot-label">Contact</p>
             <ul class="foot-links">
               <li>Addis Ababa, Ethiopia</li>
               <li><a href="tel:+251973234567">+251 97 323 4567</a></li>
               <li><a href="https://wa.me/251973234567" target="_blank" rel="noreferrer">WhatsApp</a></li>
              <li><a href="mailto:Dagiplus3@gmail.com">Dagiplus3@gmail.com</a></li>
             </ul>
           </div>
         </div>
         <div class="wrap foot-base"><p>© ${YEAR} PLUS PRODUCTION. All Rights Reserved.</p></div>
       </footer>`
    );
  }

  function headerState() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".menu-toggle");
    const panel = document.getElementById("nav-panel");
    const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 10 || toggle.classList.contains("is-open"));
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toggle.addEventListener("click", () => {
      const open = !toggle.classList.contains("is-open");
      toggle.classList.toggle("is-open", open);
      panel.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      onScroll();
    });
  }

  const categories = ["All", "Fashion", "Beauty", "Events", "Commercials", "Lip-sync", "Testimonials", "Hotels"];
  const work = [
    {id: "plus-film", title: "PLUS PRODUCTION Film", category: "Testimonials", kind: "video", src: "public/media/reel-plus.mp4", poster: "public/media/reel-plus.jpg", alt: "PLUS PRODUCTION studio film.", description: "PLUS PRODUCTION studio film.", ratio: "story"},
    {id: "beauty-film-01", title: "Beauty Film 01", category: "Beauty", kind: "video", src: "public/media/reel-4160.mp4", poster: "public/media/reel-4160.jpg", alt: "Hair styling film.", description: "Hair styling film.", ratio: "story"},
    {id: "event-film-01", title: "Event Film 01", category: "Events", kind: "video", src: "public/media/reel-0686.mp4", poster: "public/media/reel-0686.jpg", alt: "Live band at a night event.", description: "Live band at a night event.", ratio: "story"},
    {id: "fashion-film-03", title: "Fashion Film 03", category: "Fashion", kind: "video", src: "public/media/film-06.mp4", poster: "public/media/poster-fashion-03.jpg", alt: "Studio fashion film.", description: "Studio fashion film.", ratio: "story"},
    {id: "commercial-03", title: "Featured Commercial 03", category: "Commercials", kind: "video", src: "public/media/reel-0960.mp4", poster: "public/media/reel-0960.jpg", alt: "Commercials film from the studio archive.", description: "Commercials film from the studio archive.", ratio: "story"},
    {id: "event-film-02", title: "Event Film 02", category: "Events", kind: "video", src: "public/media/reel-4657.mp4", poster: "public/media/reel-4657.jpg", alt: "EMU Furniture event film.", description: "EMU Furniture event film.", ratio: "story"},
    {id: "commercial-01", title: "Featured Commercial 01", category: "Commercials", kind: "video", src: "public/media/film-04.mp4", poster: "public/media/poster-commercial-01.jpg", alt: "Product film from the studio archive.", description: "Product film from the studio archive.", ratio: "story"},
    {id: "fashion-film-05", title: "Fashion Film 05", category: "Fashion", kind: "video", src: "public/media/reel-7814.mp4", poster: "public/media/reel-7814.jpg", alt: "Traditional dress fashion film.", description: "Traditional dress fashion film.", ratio: "story"},
    {id: "commercial-02", title: "Featured Commercial 02", category: "Commercials", kind: "video", src: "public/media/film-05.mp4", poster: "public/media/poster-commercial-02.jpg", alt: "Studio commercial from the archive.", description: "Studio commercial from the archive.", ratio: "story"},
    {id: "beauty-film-02", title: "Beauty Film 02", category: "Beauty", kind: "video", src: "public/media/reel-beauty-01.mp4", poster: "public/media/reel-beauty-01.jpg", alt: "Makeup transformation film.", description: "Makeup transformation film.", ratio: "story"},
    {id: "fashion-film-06", title: "Fashion Film 06", category: "Fashion", kind: "video", src: "public/media/reel-fashion-01.mp4", poster: "public/media/reel-fashion-01.jpg", alt: "Fashion film in a leopard print set.", description: "Fashion film in a leopard print set.", ratio: "story"},
    {id: "event-film-03", title: "Event Film 03", category: "Events", kind: "video", src: "public/media/reel-event-02.mp4", poster: "public/media/reel-event-02.jpg", alt: "VIP opening recap at Tomi Fashion.", description: "VIP opening recap at Tomi Fashion.", ratio: "story"},
    {id: "beauty-film-03", title: "Beauty Film 03", category: "Beauty", kind: "video", src: "public/media/reel-beauty-02.mp4", poster: "public/media/reel-beauty-02.jpg", alt: "Traditional beauty look film.", description: "Traditional beauty look film.", ratio: "story"},
    {id: "fashion-film-07", title: "Fashion Film 07", category: "Fashion", kind: "video", src: "public/media/reel-fashion-02.mp4", poster: "public/media/reel-fashion-02.jpg", alt: "Fashion store film.", description: "Fashion store film.", ratio: "story"},
    {id: "event-film-04", title: "Event Film 04", category: "Events", kind: "video", src: "public/media/reel-event-01.mp4", poster: "public/media/reel-event-01.jpg", alt: "Outdoor celebration film.", description: "Outdoor celebration film.", ratio: "story"},
    {id: "beauty-film-04", title: "Beauty Film 04", category: "Beauty", kind: "video", src: "public/media/reel-beauty-03.mp4", poster: "public/media/reel-beauty-03.jpg", alt: "Bridal beauty film for Heni Afro Beauty.", description: "Bridal beauty film for Heni Afro Beauty.", ratio: "story"},
    {id: "event-01", title: "Event Photo 01", category: "Events", kind: "image", src: "public/media/event-01.jpg", alt: "Guests arrive under red umbrellas at the EMU Furniture event.", description: "Guests arrive under red umbrellas at the EMU Furniture event.", ratio: "portrait"},
    {id: "event-02", title: "Event Photo 02", category: "Events", kind: "image", src: "public/media/event-02.jpg", alt: "Host in traditional dress at the EMU Furniture backdrop.", description: "Host in traditional dress at the EMU Furniture backdrop.", ratio: "portrait"},
    {id: "event-03", title: "Event Photo 03", category: "Events", kind: "image", src: "public/media/event-03.jpg", alt: "Arrival with red umbrellas at the EMU Furniture event.", description: "Arrival with red umbrellas at the EMU Furniture event.", ratio: "portrait"},
    {id: "event-04", title: "Event Photo 04", category: "Events", kind: "image", src: "public/media/event-04.jpg", alt: "Speaker with a microphone at the EMU Furniture event.", description: "Speaker with a microphone at the EMU Furniture event.", ratio: "portrait"},
    {id: "event-05", title: "Event Photo 05", category: "Events", kind: "image", src: "public/media/event-05.jpg", alt: "Guests at the EMU Furniture logo wall.", description: "Guests at the EMU Furniture logo wall.", ratio: "portrait"},
    {id: "event-06", title: "Event Photo 06", category: "Events", kind: "image", src: "public/media/event-06.jpg", alt: "Guest in traditional dress on a showroom sofa.", description: "Guest in traditional dress on a showroom sofa.", ratio: "portrait"},
    {id: "event-07", title: "Event Photo 07", category: "Events", kind: "image", src: "public/media/event-07.jpg", alt: "Guests celebrating at the EMU Furniture event.", description: "Guests celebrating at the EMU Furniture event.", ratio: "portrait"},
    {id: "event-08", title: "Event Photo 08", category: "Events", kind: "image", src: "public/media/event-08.jpg", alt: "Camera crew covering the EMU Furniture event.", description: "Camera crew covering the EMU Furniture event.", ratio: "portrait"},
    {id: "fashion-01", title: "Featured Fashion 01", category: "Fashion", kind: "image", src: "public/media/fashion-01.jpg", alt: "Studio fashion portrait in a black embroidered dress, long gloves, and a wide-brim hat.", description: "Studio fashion portrait in a black embroidered dress, long gloves, and a wide-brim hat.", ratio: "portrait"},
    {id: "fashion-02", title: "Featured Fashion 02", category: "Fashion", kind: "image", src: "public/media/fashion-02.jpg", alt: "Studio fashion portrait with a gold headpiece and sheer black draping.", description: "Studio fashion portrait with a gold headpiece and sheer black draping.", ratio: "portrait"},
    {id: "fashion-03", title: "Featured Fashion 03", category: "Fashion", kind: "image", src: "public/media/fashion-03.jpg", alt: "Studio fashion portrait in a nude lace dress with ruffled sleeves.", description: "Studio fashion portrait in a nude lace dress with ruffled sleeves.", ratio: "portrait"},
    {id: "fashion-04", title: "Featured Fashion 04", category: "Fashion", kind: "image", src: "public/media/fashion-04.jpg", alt: "Profile studio fashion portrait in a nude lace dress.", description: "Profile studio fashion portrait in a nude lace dress.", ratio: "portrait"},
    {id: "fashion-05", title: "Featured Fashion 05", category: "Fashion", kind: "image", src: "public/media/fashion-05.jpg", alt: "Studio fashion portrait in a black ruffled dress.", description: "Studio fashion portrait in a black ruffled dress.", ratio: "portrait"},
    {id: "fashion-06", title: "Featured Fashion 06", category: "Fashion", kind: "image", src: "public/media/fashion-06.jpg", alt: "Studio fashion portrait in an olive and rust knit set.", description: "Studio fashion portrait in an olive and rust knit set.", ratio: "portrait"},
    {id: "fashion-07", title: "Featured Fashion 07", category: "Fashion", kind: "image", src: "public/media/fashion-07.jpg", alt: "Studio fashion portrait in a yellow and sand striped dress.", description: "Studio fashion portrait in a yellow and sand striped dress.", ratio: "portrait"},
    {id: "fashion-08", title: "Featured Fashion 08", category: "Fashion", kind: "image", src: "public/media/fashion-08.jpg", alt: "Seated studio fashion portrait in a tan jacket and brown set, on a green marble table.", description: "Seated studio fashion portrait in a tan jacket and brown set, on a green marble table.", ratio: "portrait"},
    {id: "fashion-film-01", title: "Featured Commercial 04", category: "Commercials", kind: "video", src: "public/media/film-01.mp4", poster: "public/media/poster-fashion-01.jpg", alt: "Commercials film from the studio archive.", description: "Commercials film from the studio archive.", ratio: "story"},
    {id: "fashion-film-02", title: "Lip-sync Film 01", category: "Lip-sync", kind: "video", src: "public/media/film-02.mp4", poster: "public/media/poster-fashion-02.jpg", alt: "Lip-sync film from the studio archive.", description: "Lip-sync film from the studio archive.", ratio: "story"},
    {id: "fashion-film-04", title: "Featured Commercial 05", category: "Commercials", kind: "video", src: "public/media/film-07.mp4", poster: "public/media/poster-fashion-04.jpg", alt: "Commercials film from the studio archive.", description: "Commercials film from the studio archive.", ratio: "story"},
    {id: "hotel-01", title: "Featured Hotel Film", category: "Hotels", kind: "video", src: "public/media/film-03.mp4", poster: "public/media/poster-hotel.jpg", alt: "Film photographed in a hotel room.", description: "Film photographed in a hotel room.", ratio: "story"},
    {id: "film-presenter", title: "Testimonial 02", category: "Testimonials", kind: "video", src: "public/media/reel-02.mp4", poster: "public/media/poster-presenter.jpg", alt: "Direct-to-camera testimonial.", description: "Direct-to-camera testimonial.", ratio: "story"},
    {id: "film-tv", title: "Testimonial 01", category: "Testimonials", kind: "video", src: "public/media/reel-hero.mp4", poster: "public/media/poster-tv.jpg", alt: "Television testimonial segment.", description: "Television testimonial segment.", ratio: "landscape"},
  ];

  function portfolio() {
    const root = document.getElementById("archive");
    if (!root) return;
    let filter = "All";
    const filters = document.getElementById("filters");
    const empty = document.getElementById("empty");
    const dialog = document.getElementById("lightbox");

    filters.innerHTML = categories
      .map((cat) => {
        const count = cat === "All" ? work.length : work.filter((w) => w.category === cat).length;
        return `<button type="button" data-cat="${cat}">${cat} <span>${count}</span></button>`;
      })
      .join("");

    function draw() {
      const list = filter === "All" ? work : work.filter((w) => w.category === filter);
      empty.hidden = list.length > 0;
      root.innerHTML = list
        .map((item) => {
          const thumb = item.kind === "video" ? item.poster : item.src;
          const play = item.kind === "video"
            ? `<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg></span>`
            : "";
          return `<li class="tile" id="${item.id}">
            <button type="button" data-open="${item.id}">
              <span class="frame"><img src="${thumb}" alt="" loading="lazy" decoding="async">${play}
                <span class="caption"><span>${item.category === "Film" ? "Archive" : item.category}</span><span>${item.title}</span></span>
              </span>
              <span class="sr">Open ${item.title}</span>
            </button>
          </li>`;
        })
        .join("");
      [...filters.querySelectorAll("button")].forEach((b) => b.classList.toggle("is-on", b.dataset.cat === filter));
    }

    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      filter = btn.dataset.cat;
      draw();
    });

    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open]");
      if (!btn) return;
      const item = work.find((w) => w.id === btn.dataset.open);
      if (!item) return;
      const media =
        item.kind === "video"
          ? `<video src="${item.src}" poster="${item.poster || ""}" controls autoplay playsinline></video>`
          : `<img src="${item.src}" alt="${item.alt}">`;
      dialog.querySelector(".lb-media").className = `lb-media is-${item.ratio}`;
      dialog.querySelector(".lb-media").innerHTML = media;
      dialog.querySelector(".lb-copy").innerHTML = `<p>${item.category}</p><h2>${item.title}</h2><p>${item.description || ""}</p>`;
      dialog.showModal();
    });

    dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });

    draw();
    const hash = location.hash.replace("#", "");
    if (hash) {
      const item = work.find((w) => w.id === hash);
      if (item) {
        const btn = root.querySelector(`[data-open="${item.id}"]`);
        btn?.click();
      }
    }
  }

  function form() {
    const form = document.getElementById("inquiry");
    if (!form) return;
    const params = new URLSearchParams(location.search);
    const pack = params.get("package") || "";
    const service = params.get("service") || "";
    if (pack) form.packageId.value = pack;
    if (service) form.service.value = service;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.querySelectorAll("small").forEach((n) => n.remove());
      const data = Object.fromEntries(new FormData(form).entries());
      const errors = {};
      if ((data.name || "").trim().length < 2) errors.name = "Enter your name.";
      if ((data.phone || "").replace(/\D/g, "").length < 8) errors.phone = "Enter a phone number.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((data.email || "").trim())) errors.email = "Enter a valid email address.";
      if (!data.service) errors.service = "Select a service.";
      if ((data.details || "").trim().length < 10) errors.details = "Tell us a little about the project.";
      Object.entries(errors).forEach(([key, msg]) => {
        const field = form.querySelector(`[name="${key}"]`);
        const note = document.createElement("small");
        note.textContent = msg;
        field?.closest(".field")?.append(note);
      });
      const first = Object.keys(errors)[0];
      if (first) {
        form.querySelector(`[name="${first}"]`)?.focus();
        return;
      }
      const serviceLabel = form.service.selectedOptions[0]?.text || data.service;
      const packLabel = form.packageId.selectedOptions[0]?.text || "Not decided yet";
      const message = [
        "PLUS PRODUCTION — Project inquiry",
        "",
        `Name: ${data.name.trim()}`,
        `Company: ${(data.company || "").trim() || "—"}`,
        `Phone: ${data.phone.trim()}`,
        `Email: ${data.email.trim()}`,
        `Service: ${serviceLabel}`,
        `Package: ${packLabel}`,
        `Budget: ${(data.budget || "").trim() || "—"}`,
        `Details: ${data.details.trim().slice(0, 1500)}`,
      ].join("\n");
      const href = `https://wa.me/251973234567?text=${encodeURIComponent(message)}`;
      const opened = window.open(href, "_blank", "noopener,noreferrer");
      const box = form.querySelector(".status");
      box.hidden = false;
      box.querySelector("p").textContent = opened
        ? "WhatsApp is open with your inquiry. Send the message to deliver it."
        : "The WhatsApp window was blocked. Use the link below to send the same inquiry.";
      box.querySelector("[data-wa]").href = href;
      box.querySelector("[data-copy]").onclick = async () => {
        try {
          await navigator.clipboard.writeText(message);
          box.querySelector("[data-copy]").textContent = "Copied";
        } catch {
          box.querySelector("[data-copy]").textContent = "Copy failed";
        }
      };
    });
  }

  function reels() {
    const root = document.getElementById("reels");
    if (!root) return;
    const videos = [...root.querySelectorAll("video")];
    const icon = (on) =>
      `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/>${
        on
          ? '<path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none"/>'
          : '<path d="M17 9.5l5 5M22 9.5l-5 5" fill="none"/>'
      }</svg>`;
    const buttons = videos.map((video) => {
      video.muted = true;
      const label = video.getAttribute("aria-label");
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-pressed", "false");
      button.setAttribute("aria-label", `Play ${label} with sound`);
      button.innerHTML = icon(false);
      video.after(button);
      return button;
    });
    buttons.forEach((button, index) => {
      button.addEventListener("click", () => {
        const turnOn = button.getAttribute("aria-pressed") !== "true";
        videos.forEach((video, i) => {
          const on = turnOn && i === index;
          video.muted = !on;
          if (on) video.play().catch(() => {});
          const label = video.getAttribute("aria-label");
          buttons[i].setAttribute("aria-pressed", String(on));
          buttons[i].setAttribute("aria-label", on ? `Mute ${label}` : `Play ${label} with sound`);
          buttons[i].innerHTML = icon(on);
        });
      });
    });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.play().catch(() => {});
          else entry.target.pause();
        });
      },
      { threshold: 0.35 }
    );
    videos.forEach((video) => observer.observe(video));
  }

  // `image` is a square logo or profile picture. The circle stays empty until one is set.
  const partners = [
    { name: "TOMI FASHION", image: "public/media/partners/tomi-fashion.jpg" },
    { name: "HENI AFRO BEAUTY", image: "public/media/partners/heni-afro-beauty.jpg" },
    { name: "VERONICA ADANE", image: "public/media/partners/veronica-adane.jpg" },
    { name: "ADONAY", image: "public/media/partners/adonay.jpg" },
    { name: "HABIBA ABAS" },
    { name: "EMU FURNITURE", image: "public/media/partners/emu-furniture.jpg" },
    { name: "ZEIMA", image: "public/media/partners/zeima.jpg" },
  ];

  function partnerStrip() {
    const root = document.getElementById("partners");
    if (!root) return;
    // Four copies: the animation moves half the strip, and each half must be wider than the screen.
    const loop = [...partners, ...partners, ...partners, ...partners];
    root.innerHTML = `<ul>${loop
      .map(
        (p, i) => `<li${i >= partners.length ? ' aria-hidden="true"' : ""}>
          <span class="avatar">${p.image ? `<img src="${media(p.image)}" alt="">` : ""}</span>
          <strong>${p.name}</strong>
        </li>`
      )
      .join("")}</ul>`;
  }

  function githubMedia() {
    if (!ON_GITHUB) return;
    work.forEach((item) => {
      item.src = media(item.src);
      if (item.poster) item.poster = media(item.poster);
    });
    document.querySelectorAll("[src],[poster]").forEach((el) => {
      ["src", "poster"].forEach((attr) => {
        const value = el.getAttribute(attr);
        if (value && value.startsWith("public/media/")) el.setAttribute(attr, media(value));
      });
    });
    const still = document.querySelector(".hero-still");
    if (still) still.style.backgroundImage = `url("${media("public/media/fashion-01.jpg")}")`;
  }

  githubMedia();
  chrome();
  headerState();
  portfolio();
  reels();
  partnerStrip();
  form();
})();
