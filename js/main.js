/* ============================================================
   KartVeyor site settings — edit these three lines
   ============================================================ */

// 1) Your YouTube video. Paste the ID from the link:
//    https://www.youtube.com/watch?v=ABC123xyz  ->  "ABC123xyz"
//    Leave "" to play the local video file instead.
const YOUTUBE_ID = "snI16qA0OWc";

// 2) Local video used until the YouTube ID is set.
const LOCAL_VIDEO = "KartVeyor4226.mp4";

// 3) Where demo requests go.
//    FORM_ENDPOINT: a form service URL (e.g. https://formspree.io/f/xxxxxx).
//    If left "", the form opens the visitor's email app addressed to CONTACT_EMAIL.
const FORM_ENDPOINT = "";
const CONTACT_EMAIL = "megan@kartveyor.com";

/* ============================================================ */

// Mobile menu
document.querySelectorAll(".menu-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const nav = document.getElementById(btn.getAttribute("aria-controls"));
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
});

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Home page video
const videoSlot = document.getElementById("video-slot");
if (videoSlot) {
  if (YOUTUBE_ID) {
    videoSlot.innerHTML =
      `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(YOUTUBE_ID)}?rel=0&modestbranding=1"
        title="KartVeyor in action" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen loading="lazy"></iframe>`;
  } else {
    videoSlot.innerHTML =
      `<video controls preload="metadata" playsinline poster="assets/img/unloading.jpg">
         <source src="${LOCAL_VIDEO}" type="video/mp4">
       </video>`;
  }
}

// Demo / contact form
const form = document.getElementById("demo-form");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const card = form.closest(".form-card");
    const btn = form.querySelector("button[type=submit]");

    if (FORM_ENDPOINT) {
      btn.disabled = true;
      btn.textContent = "Sending…";
      try {
        const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(res.status);
        card.classList.add("sent");
      } catch {
        btn.disabled = false;
        btn.textContent = "Request a demo";
        alert(`Sorry, that didn't go through. Please email us at ${CONTACT_EMAIL}.`);
      }
      return;
    }

    // No form service yet: hand off to the visitor's email app
    const crops = data.getAll("crops").join(", ") || "—";
    const lines = [
      `Name: ${data.get("name")}`,
      `Farm / company: ${data.get("company") || "—"}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "—"}`,
      `Location: ${data.get("location") || "—"}`,
      `I am a: ${data.get("role") || "—"}`,
      `Acres: ${data.get("acres") || "—"}`,
      `Harvester & tractor: ${data.get("equipment") || "—"}`,
      `Crops: ${crops}`,
      `Interested in: ${data.get("interest")}`,
      "",
      data.get("message") || "",
    ];
    const subject = `${data.get("interest")} — ${data.get("name")}`;
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    card.classList.add("sent");
  });
}
