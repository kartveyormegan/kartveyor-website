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
//    WEB3FORMS_KEY: free access key from web3forms.com (sends submissions to your inbox).
//    If left "", the form opens the visitor's email app addressed to CONTACT_EMAIL.
const WEB3FORMS_KEY = "8f6d7bef-366e-4214-b0b9-06be239c398b";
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

    const crops = data.getAll("crops").join(", ") || "—";

    if (WEB3FORMS_KEY) {
      if (data.get("botcheck")) return; // spam bot filled the hidden field
      btn.disabled = true;
      btn.textContent = "Sending…";
      const payload = {
        access_key: WEB3FORMS_KEY,
        subject: `KartVeyor website: ${data.get("interest")} from ${data.get("name")}`,
        from_name: "KartVeyor Website",
        replyto: data.get("email"),
        "Name": data.get("name"),
        "Farm / company": data.get("company") || "—",
        "Email": data.get("email"),
        "Phone": data.get("phone") || "—",
        "City / state": data.get("location") || "—",
        "I am a": data.get("role") || "—",
        "Acres": data.get("acres") || "—",
        "Harvester & tractor": data.get("equipment") || "—",
        "Crops": crops,
        "Interested in": data.get("interest"),
        "Message": data.get("message") || "—",
      };
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        if (!json.success) throw new Error(json.message);
        card.classList.add("sent");
      } catch {
        btn.disabled = false;
        btn.textContent = "Request a demo";
        alert(`Sorry, that didn't go through. Please email us at ${CONTACT_EMAIL}.`);
      }
      return;
    }

    // No form service: hand off to the visitor's email app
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
