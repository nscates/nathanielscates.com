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

  // Mailing list: paste the form "action" URL from your email service
  // (MailerLite, Buttondown, Mailchimp...). Until then, the signup
  // box tells visitors the list is coming and offers your email.
  signupAction: "",
  signupEmailField: "email"   // the field name your service expects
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
    const input = form.querySelector('input[type="email"]');
    if (SITE.signupAction) {
      form.action = SITE.signupAction;
      form.method = "post";
      input.name = SITE.signupEmailField;
    } else {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (status) {
          status.innerHTML = 'The mailing list opens soon. In the meantime, say hello at ' +
            '<a href="mailto:n8stunes@gmail.com">n8stunes@gmail.com</a>.';
        }
      });
    }
  });

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
