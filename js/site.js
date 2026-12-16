/* ============================================================
   nathanielscates.com — site settings + small behaviors
   ------------------------------------------------------------
   EDIT THIS BLOCK to update links across every page at once.
   Leave a value as "" and that link simply won't appear.
   ============================================================ */

const SITE = {
  links: {
    spotify:   "https://open.spotify.com/artist/3mWQE8Tl9yLoomOakaNMSw",
    youtube:   "https://www.youtube.com/channel/UCse1U5aIZbZ26lMuzR5yCZg",  // swap for the Official Artist Channel once approved
    instagram: "https://www.instagram.com/nathanielscates_music",
    facebook:  "https://www.facebook.com/N8stunes",
    apple:     "",   // Apple Music artist page
    email:     "mailto:n8stunes@gmail.com"
  },

  // Mailing list: signups go to the Google Form owned by n8stunes@gmail.com,
  // which records them in its linked Google Sheet.
  signup: {
    formId: "1FAIpQLSfc_hj027Bw6E6DMGjLmEddSlTADbDoRVcvnWhAPAHlOlQ9gg",
    emailField: "entry.332603590",
    firstNameField: "entry.1677224717",
    sourceField: "entry.330262698",
    source: "Website"
  }
};

/* ---------------- nothing below needs editing ---------------- */

(function () {
  document.querySelectorAll("[data-link]").forEach(function (el) {
    const url = SITE.links[el.dataset.link];
    if (url) {
      el.href = url;
      if (!url.startsWith("mailto:")) { el.target = "_blank"; el.rel = "noopener"; }
    } else {
      (el.closest("li") || el).hidden = true;
    }
  });

  // Spotify players: <div class="player" data-spotify="(Spotify link)">
  // An empty value shows the artist player instead.
  const ARTIST = SITE.links.spotify;
  document.querySelectorAll(".player").forEach(function (box) {
    const src = (box.dataset.spotify || "").trim() || ARTIST;
    const m = src.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|artist|playlist)\/([A-Za-z0-9]+)/);
    if (!m) return;
    const tall = box.classList.contains("tall") || m[1] !== "track";
    const iframe = document.createElement("iframe");
    iframe.src = "https://open.spotify.com/embed/" + m[1] + "/" + m[2] + "?utm_source=generator&theme=0";
    iframe.height = tall ? "352" : "152";
    iframe.loading = "lazy";
    iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    iframe.title = "Spotify player";
    box.style.minHeight = iframe.height + "px";
    box.appendChild(iframe);
  });

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll(".signup-form").forEach(function (form) {
    const status = form.parentElement.querySelector(".signup-status");
    const cfg = SITE.signup;
    const formUrl = "https://docs.google.com/forms/d/e/" + cfg.formId;
    const loadedAt = Date.now();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value.trim();
      const trap = form.querySelector('input[name="website"]');
      // Spam guard 1: bots fill the hidden field or submit within seconds.
      // Pretend it worked, but send nothing.
      if ((trap && trap.value) || Date.now() - loadedAt < 3000) {
        form.hidden = true;
        status.textContent = "You're on the list. Thanks for listening.";
        return;
      }
      // Spam guard 2: Gmail addresses stuffed with dots are a common bot
      // pattern. Still recorded, but tagged so they can be reviewed.
      const local = email.split("@")[0] || "";
      const domain = (email.split("@")[1] || "").toLowerCase();
      const suspicious = (domain === "gmail.com" || domain === "googlemail.com") &&
        (local.match(/\./g) || []).length >= 3;
      const firstEl = form.querySelector('input[name="first"]');
      const button = form.querySelector("button");
      const data = new URLSearchParams();
      data.append(cfg.emailField, email);
      if (firstEl && firstEl.value.trim()) data.append(cfg.firstNameField, firstEl.value.trim());
      data.append(cfg.sourceField, suspicious ? cfg.source + " (check)" : cfg.source);
      button.disabled = true;
      status.textContent = "Adding you...";
      fetch(formUrl + "/formResponse", { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          form.hidden = true;
          status.textContent = "You're on the list. Thanks for listening.";
        })
        .catch(function () {
          button.disabled = false;
          status.innerHTML = 'Something went wrong. You can <a href="' + formUrl +
            '/viewform" target="_blank" rel="noopener">sign up here instead</a>.';
        });
    });
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
