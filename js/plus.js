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
      <b>PLUS<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="6.75" y="0" width="2.5" height="16"/><rect x="0" y="6.75" width="16" height="2.5"/></svg></b>
      <em><span>P</span><span>R</span><span>O</span><span>D</span><span>U</span><span>C</span><span>T</span><span>I</span><span>O</span><span>N</span></em>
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
               <li><a href="services.html#commercial-video">Commercial Video</a></li>
               <li><a href="services.html#social-media">Social Media Content</a></li>
               <li><a href="services.html#branding">Branding</a></li>
               <li><a href="services.html">All services</a></li>
             </ul>
           </div>
           <div>
             <p class="foot-label">Contact</p>
             <ul class="foot-links">
               <li>Addis Ababa, Ethiopia</li>
               <li><a href="tel:+251973459123">+251 97 345 9123</a></li>
               <li><a href="https://wa.me/251973459123" target="_blank" rel="noreferrer">WhatsApp</a></li>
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

  const categories = ["All", "Commercials", "Fashion", "Restaurants", "Hotels", "Real Estate", "Music Videos", "Corporate Events"];
  const work = [
    { id: "fashion-01", title: "Featured Fashion 01", category: "Fashion", kind: "image", src: "public/media/fashion-01.jpg", alt: "Studio fashion portrait in a black embroidered dress, long gloves, and a wide-brim hat.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "fashion-02", title: "Featured Fashion 02", category: "Fashion", kind: "image", src: "public/media/fashion-02.jpg", alt: "Studio fashion portrait with a gold headpiece and sheer black draping.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "fashion-03", title: "Featured Fashion 03", category: "Fashion", kind: "image", src: "public/media/fashion-03.jpg", alt: "Studio fashion portrait in a nude lace dress with ruffled sleeves.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "fashion-04", title: "Featured Fashion 04", category: "Fashion", kind: "image", src: "public/media/fashion-04.jpg", alt: "Profile studio fashion portrait in a nude lace dress.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "fashion-05", title: "Featured Fashion 05", category: "Fashion", kind: "image", src: "public/media/fashion-05.jpg", alt: "Studio fashion portrait in a black ruffled dress.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "fashion-06", title: "Featured Fashion 06", category: "Fashion", kind: "image", src: "public/media/fashion-06.jpg", alt: "Studio fashion portrait in an olive and rust knit set.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "fashion-07", title: "Featured Fashion 07", category: "Fashion", kind: "image", src: "public/media/fashion-07.jpg", alt: "Studio fashion portrait in a yellow and sand striped dress.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "fashion-08", title: "Featured Fashion 08", category: "Fashion", kind: "image", src: "public/media/fashion-08.jpg", alt: "Seated studio fashion portrait in a tan jacket and brown set.", description: "Studio fashion portrait.", ratio: "portrait" },
    { id: "film-tv", title: "Featured Film 01", category: "Film", kind: "video", src: "public/media/reel-hero.mp4", poster: "public/media/poster-tv.jpg", alt: "Television segment from the studio archive.", description: "Television segment from the studio archive.", ratio: "landscape" },
    { id: "film-presenter", title: "Featured Film 02", category: "Film", kind: "video", src: "public/media/reel-02.mp4", poster: "public/media/poster-presenter.jpg", alt: "Direct-to-camera film from the studio archive.", description: "Direct-to-camera film from the studio archive.", ratio: "story" },
    { id: "commercial-01", title: "Featured Commercial 01", category: "Commercials", kind: "video", src: "public/media/film-04.mp4", poster: "public/media/poster-commercial-01.jpg", alt: "Product film from the studio archive.", description: "Product film from the studio archive.", ratio: "story" },
    { id: "commercial-02", title: "Featured Commercial 02", category: "Commercials", kind: "video", src: "public/media/film-05.mp4", poster: "public/media/poster-commercial-02.jpg", alt: "Studio commercial from the archive.", description: "Studio commercial from the archive.", ratio: "story" },
    { id: "hotel-01", title: "Featured Hotel Film", category: "Hotels", kind: "video", src: "public/media/film-03.mp4", poster: "public/media/poster-hotel.jpg", alt: "Film photographed in a hotel room.", description: "Film photographed in a hotel room.", ratio: "story" },
    { id: "fashion-film-01", title: "Fashion Film 01", category: "Fashion", kind: "video", src: "public/media/film-01.mp4", poster: "public/media/poster-fashion-01.jpg", alt: "Fashion film from the studio archive.", description: "Fashion film from the studio archive.", ratio: "story" },
    { id: "fashion-film-02", title: "Fashion Film 02", category: "Fashion", kind: "video", src: "public/media/film-02.mp4", poster: "public/media/poster-fashion-02.jpg", alt: "Fashion film from the studio archive.", description: "Fashion film from the studio archive.", ratio: "story" },
    { id: "fashion-film-03", title: "Fashion Film 03", category: "Fashion", kind: "video", src: "public/media/film-06.mp4", poster: "public/media/poster-fashion-03.jpg", alt: "Studio fashion film.", description: "Studio fashion film.", ratio: "story" },
    { id: "fashion-film-04", title: "Fashion Film 04", category: "Fashion", kind: "video", src: "public/media/film-07.mp4", poster: "public/media/poster-fashion-04.jpg", alt: "Fashion film from the studio archive.", description: "Fashion film from the studio archive.", ratio: "story" },
  ];

  function spanFor(item, i) {
    if (item.ratio === "story") return "span-4";
    if (item.ratio === "landscape") return "span-8";
    if (i % 5 === 0) return "span-7";
    if (i % 5 === 1) return "span-5";
    return "span-4";
  }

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
        .map((item, i) => {
          const thumb = item.kind === "video" ? item.poster : item.src;
          return `<li class="tile ${spanFor(item, i)}" id="${item.id}">
            <button type="button" data-open="${item.id}">
              <span class="frame ratio-${item.ratio}"><img src="${thumb}" alt=""></span>
              <span class="caption"><span>${item.category}</span><span>${item.title}</span></span>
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
      const href = `https://wa.me/251973459123?text=${encodeURIComponent(message)}`;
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
  form();
})();
