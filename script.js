/* ===== EDIT YOUR DETAILS HERE ===== */
const CONFIG = {
  proprietor: "",
  phone: "",
  whatsapp: "", // digits only with country code, e.g. 919876543210
  email: "",
  instagram: ""
};
/* ================================= */

const IMG = {
  p1: "assets/images/p1.jpg",
  p2: "assets/images/p2.jpg",
  p3: "assets/images/p3.jpg",
  p4: "assets/images/p4.jpg",
  p5: "assets/images/p5.jpg",
  p6: "assets/images/p6.jpg",
  night: "assets/images/night.jpg",
  eng: "assets/images/eng.jpg",
  logo: "assets/logo/logo.png"
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const WA_NUMBER = CONFIG.whatsapp;

/* ===== IMAGE SETUP ===== */
$$("[data-i]").forEach(i => {
  i.src = IMG[i.dataset.i] || "";
});

$$("[data-bg]").forEach(b => {
  b.style.backgroundImage = `url("${IMG[b.dataset.bg]}")`;
});

if ($("#yr")) {
  $("#yr").textContent = new Date().getFullYear();
}

/* ===== PROJECT DATA ===== */
const P = [
  {
    k: "p1",
    t: "JP Nagar Residence",
    l: "JP Nagar, Bengaluru",
    y: 2023,
    d: "A contemporary home with a dark stone feature wall, timber cladding and a landscaped terrace."
  },
  {
    k: "p2",
    t: "JP Nagar Home",
    l: "JP Nagar, Bengaluru",
    y: 2017,
    d: "A timber-fronted residence with a terrace pergola, balcony and warm yellow accent walls."
  },
  {
    k: "p3",
    t: "Uttarahalli Residence",
    l: "Uttarahalli, Bengaluru",
    y: 2023,
    d: "A home with a patterned jaali balcony screen, glass railings and natural stone cladding."
  },
  {
    k: "p4",
    t: "Gubbalala Residence",
    l: "Gubbalala, Bengaluru",
    y: 2024,
    d: "A multi-storey home with planted balconies, a timber fin and a vertical louvre screen."
  },
  {
    k: "p5",
    t: "Electronic City Residence",
    l: "Electronic City, Bengaluru",
    y: 2026,
    d: "A framed three-storey home with brick, timber and grey tones and a rooftop pergola."
  },
  {
    k: "p6",
    t: "JP Nagar 9th Phase Residence",
    l: "JP Nagar 9th Phase, Bengaluru",
    y: 2025,
    d: "A three-level home with glass balconies, wall lighting and a stone-clad entrance."
  }
];

/* ===== SERVICES ===== */
const SV = [
  ["Residential Construction", "p4", "Homes built with care, from foundation to final handover."],
  ["Commercial Construction", "p5", "Well-planned commercial buildings built to last."],
  ["Architectural Design", "p3", "Facades and plans shaped around your plot and lifestyle."],
  ["Interior Works", "night", "Finishes, joinery and lighting that complete a space."],
  ["Renovation and Remodeling", "p2", "Fresh life for an existing home, done with minimum disruption."],
  ["Complete Building Solutions", "p1", "Design, construction and interiors managed together."]
];

if ($("#svc")) {
  $("#svc").innerHTML = SV.map((s, i) => `
    <article class="card rv" style="--d:${i % 3}">
      <img src="${IMG[s[1]]}" alt="${s[0]}" loading="lazy">
      <div class="t">
        <h3 class="serif">${s[0]}</h3>
        <p>${s[2]}</p>
        <a href="#contact" data-svc="${s[0]}">Enquire</a>
      </div>
    </article>
  `).join("");
}

$$("[data-svc]").forEach(a => {
  a.addEventListener("click", () => {
    const map = {
      "Residential Construction": "Construction",
      "Commercial Construction": "Construction",
      "Architectural Design": "Architectural Design",
      "Interior Works": "Interior Works",
      "Renovation and Remodeling": "Renovation",
      "Complete Building Solutions": "Complete Project"
    };

    if ($("#s")) {
      $("#s").value = map[a.dataset.svc] || "";
    }
  });
});

/* ===== ARCHITECTURAL WORLDS SLIDER ===== */
const W = [
  ["Modern Residential Architecture", "p4", "Clean lines, timber and stone shaped for everyday family life.", "#2a2119"],
  ["Luxury Villas", "night", "Generous spaces, layered lighting and a calm sense of arrival.", "#1b1a1f"],
  ["Contemporary Interiors", "p6", "Warm materials and considered detail inside every room.", "#2b1f1a"],
  ["Commercial Spaces", "p5", "Efficient, durable buildings with a strong street presence.", "#1c211f"],
  ["Urban Living", "p2", "Homes designed to make the most of city plots.", "#241f18"],
  ["Renovation and Transformation", "p3", "Reworking existing buildings into homes that feel new.", "#22191b"]
];

if ($("#track") && $("#dots")) {
  $("#track").innerHTML = W.map((w, i) => `
    <div class="w" style="background:${w[3]}" aria-label="${i + 1} of ${W.length}">
      <div class="txt">
        <span class="n">${i + 1} / ${W.length}</span>
        <h3>${w[0]}</h3>
        <p>${w[2]}</p>
        <a class="btn" href="#contact">Enquire</a>
      </div>
      <div class="pic">
        <img src="${IMG[w[1]]}" alt="${w[0]}" draggable="false">
      </div>
    </div>
  `).join("");

  $("#dots").innerHTML = W.map((w, i) => `
    <button aria-label="Go to ${w[0]}"></button>
  `).join("");

  let cur = 0;
  const tr = $("#track");
  const ws = $$(".w");
  const ds = $$("#dots button");
  const worlds = $("#worlds");

  function go(n) {
    cur = (n + W.length) % W.length;

    tr.style.transform = `translateX(${-cur * 100}%)`;

    ws.forEach((w, i) => {
      w.classList.toggle("on", i === cur);
    });

    ds.forEach((d, i) => {
      d.classList.toggle("on", i === cur);
    });
  }

  go(0);

  if ($("#prev")) {
    $("#prev").onclick = () => go(cur - 1);
  }

  if ($("#next")) {
    $("#next").onclick = () => go(cur + 1);
  }

  ds.forEach((d, i) => {
    d.onclick = () => go(i);
  });

  worlds.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") go(cur + 1);
    if (e.key === "ArrowLeft") go(cur - 1);
  });

  /* Mobile swipe support */
  let startX = null;
  let moveX = 0;

  worlds.addEventListener("pointerdown", e => {
    if (e.target.closest("button, a")) return;

    startX = e.clientX;
    moveX = 0;
    tr.classList.add("drag");
  });

  worlds.addEventListener("pointermove", e => {
    if (startX === null) return;

    moveX = e.clientX - startX;

    tr.style.transform =
      `translateX(calc(${-cur * 100}% + ${moveX}px))`;
  });

  function endSwipe() {
    if (startX === null) return;

    tr.classList.remove("drag");

    if (moveX < -60) {
      go(cur + 1);
    } else if (moveX > 60) {
      go(cur - 1);
    } else {
      go(cur);
    }

    startX = null;
    moveX = 0;
  }

  worlds.addEventListener("pointerup", endSwipe);
  worlds.addEventListener("pointercancel", endSwipe);
}

/* ===== PROJECT GALLERY ===== */
if ($("#gal")) {
  $("#gal").innerHTML = P.map((p, i) => `
    <button class="gi rv" style="--d:${i % 3}"
      data-i="${i}"
      aria-label="${p.t}, ${p.l}, ${p.y}">
      <img src="${IMG[p.k]}" alt="${p.t}" loading="lazy">
      <div class="cap">
        <h4 class="serif">${p.t}</h4>
        <span>${p.l} · ${p.y}</span>
      </div>
    </button>
  `).join("");
}

/* ===== PROJECT DETAIL LIGHTBOX + MOBILE BACK FIX ===== */
const lb = $("#lb");
let lastProject = null;
let lightboxOpen = false;

function openProject(g) {
  if (!lb) return;

  const p = P[g.dataset.i];
  if (!p) return;

  lastProject = g;

  $("img", lb).src = IMG[p.k];
  $("img", lb).alt = p.t;

  $("h3", lb).textContent = p.t;
  $(".n", lb).textContent = `${p.l}, ${p.y}`;
  $(".lead", lb).textContent = p.d;

  lb.classList.add("on");
  document.body.style.overflow = "hidden";

  lightboxOpen = true;

  /* Add browser history entry so Android back closes the project */
  if (!history.state || !history.state.projectLightbox) {
    history.pushState(
      { projectLightbox: true },
      "",
      location.href
    );
  }

  $(".x", lb)?.focus();
}

function closeProject(updateHistory = true) {
  if (!lb || !lightboxOpen) return;

  lb.classList.remove("on");
  document.body.style.overflow = "";

  lightboxOpen = false;

  if (updateHistory && history.state && history.state.projectLightbox) {
    history.back();
  }

  if (lastProject) {
    lastProject.focus();
  }
}

$$(".gi").forEach(g => {
  g.addEventListener("click", () => openProject(g));
});

/* Close button */
if ($(".x", lb)) {
  $(".x", lb).addEventListener("click", () => closeProject());
}

/* Click outside project image */
if (lb) {
  lb.addEventListener("click", e => {
    if (e.target === lb) {
      closeProject();
    }
  });
}

/* Android browser back button */
window.addEventListener("popstate", () => {
  if (lightboxOpen) {
    closeProject(false);
  }
});

/* Keyboard escape */
window.addEventListener("keydown", e => {
  if (e.key === "Escape" && lightboxOpen) {
    closeProject();
  }
});

/* ===== PROCESS ===== */
const S = [
  ["Discovery and Consultation", "We listen to your needs, plot and budget."],
  ["Planning and Design", "Plans and elevations shaped around your vision."],
  ["Budget and Coordination", "Clear costs, schedules and material choices."],
  ["Construction and Execution", "Careful building with regular progress updates."],
  ["Finishing and Quality Review", "Detailed checks on every finish before handover."],
  ["Project Handover", "You receive your finished home, ready to live in."]
];

if ($("#steps")) {
  $("#steps").innerHTML = S.map((s, i) => `
    <div class="st rv" style="--d:${i % 3}">
      <b>${i + 1}</b>
      <h4>${s[0]}</h4>
      <p>${s[1]}</p>
    </div>
  `).join("");
}

/* ===== NAVIGATION ===== */
const nav = $("#nav");
const lk = $("#links");
const burger = $("#burger");

function updateNav() {
  if (nav) {
    nav.classList.toggle("solid", window.scrollY > 60);
  }
}

window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

function toggleMenu(open) {
  if (!lk || !burger) return;

  lk.classList.toggle("open", open);
  burger.classList.toggle("x", open);
  burger.setAttribute("aria-expanded", open);

  document.body.style.overflow = open ? "hidden" : "";
}

if (burger && lk) {
  burger.onclick = () => {
    toggleMenu(!lk.classList.contains("open"));
  }

  $$("a", lk).forEach(a => {
    a.addEventListener("click", () => toggleMenu(false));
  });
}

/* ===== SCROLL REVEALS ===== */
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

$$(".rv").forEach(r => io.observe(r));

/* ===== INTRO ANIMATION ===== */
setTimeout(() => {
  $("#intro")?.classList.add("out");

  $$("#home .mask").forEach(m => m.classList.add("in"));
  $$("#home .rv").forEach(r => r.classList.add("in"));
}, 2600);

/* ===== HERO VIDEO ===== */
(() => {
  const v = $("#hv");

  if (!v) return;

  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    v.remove();
    return;
  }

  v.addEventListener("playing", () => {
    v.classList.add("ready");
  });

  v.addEventListener("error", () => {
    v.remove();
  });

  const playPromise = v.play();

  if (playPromise) {
    playPromise.catch(() => {});
  }

  window.addEventListener("scroll", () => {
    if (scrollY > innerHeight) {
      v.pause();
    } else if (v.paused) {
      v.play().catch(() => {});
    }
  }, { passive: true });
})();

/* ===== PARALLAX ===== */
let parallaxElements = $$("[data-par]");

window.addEventListener("scroll", () => {
  parallaxElements.forEach(i => {
    const r = i.parentElement.getBoundingClientRect();

    if (r.bottom > 0 && r.top < innerHeight) {
      i.style.transform =
        `translateY(${-(r.top / innerHeight) * 6}%)`;
    }
  });
}, { passive: true });

/* ===== CONTACT FORM ===== */
if ($("#enq")) {
  $("#enq").onsubmit = e => {
    e.preventDefault();

    const name = $("#n").value.trim();
    const phone = $("#p").value.trim();

    $("#en").textContent = name ? "" : "Enter your name.";

    $("#ep").textContent =
      /^[+\d\s()-]{7,}$/.test(phone)
        ? ""
        : "Enter a valid phone number.";

    if (!name || !/^[+\d\s()-]{7,}$/.test(phone)) {
      return;
    }

    if (!WA_NUMBER) {
      alert("Please configure the company WhatsApp number first.");
      return;
    }

    const value = id => $("#" + id)?.value.trim() || "-";

    const message = `
*New project enquiry: Anugraha Constructions*

Name: ${name}
Phone: ${phone}
Email: ${value("e")}
Project location: ${value("l")}
Property type: ${value("t")}
Service required: ${value("s")}
Plot dimensions: ${value("d")}
Number of floors: ${value("fl")}
Estimated budget: ${value("b")}
Expected timeline: ${value("tm")}
Description: ${value("ds")}
`;

    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener"
    );
  };
}

/* ===== CONTACT DETAILS ===== */
$$("[data-c]").forEach(d => {
  const key = d.dataset.c;
  const value = CONFIG[key];
  const hiddenElement = $(`[data-h="${key}"]`);

  if (!value) {
    d.hidden = true;

    if (hiddenElement) {
      hiddenElement.hidden = true;
    }

    return;
  }

  if (key === "email") {
    d.innerHTML = `<a href="mailto:${value}">${value}</a>`;
  } else if (key === "instagram") {
    d.innerHTML = `
      <a href="https://instagram.com/${value}"
         target="_blank"
         rel="noopener">@${value}</a>
    `;
  } else if (key === "phone") {
    d.innerHTML = `
      <a href="tel:${value.replace(/[^+\d]/g, "")}">${value}</a>
    `;
  } else {
    d.textContent = value;
  }
});

/* ===== SOCIAL LINKS ===== */
const socialLinks = [];

if (CONFIG.instagram) {
  socialLinks.push(`
    <a href="https://instagram.com/${CONFIG.instagram}"
       target="_blank" rel="noopener">Instagram</a>
  `);
}

if (CONFIG.whatsapp) {
  socialLinks.push(`
    <a href="https://wa.me/${CONFIG.whatsapp}"
       target="_blank" rel="noopener">WhatsApp</a>
  `);
}

if (CONFIG.email) {
  socialLinks.push(`<a href="mailto:${CONFIG.email}">Email</a>`);
}

if ($("#soc")) {
  $("#soc").innerHTML = socialLinks.join("");
}

/* ===== FLOATING WHATSAPP ===== */
if ($("#wa")) {
  $("#wa").href = CONFIG.whatsapp
    ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(
        "Hello Anugraha Constructions, I would like to enquire about a project."
      )}`
    : "#contact";

  if (!CONFIG.whatsapp) {
    $("#wa").removeAttribute("target");
  }
}

/* ===== SERVICE DETAILS ===== */
const SD = [
  [
    "Residential Construction",
    "p4",
    "Homes built around your family",
    "Construction",
    "Independent houses and villas",
    [
      "Foundation to finishing, managed end to end",
      "Quality materials and supervised workmanship",
      "Clear schedule and regular updates"
    ]
  ],
  [
    "Commercial Construction",
    "p5",
    "Buildings made for business",
    "Construction",
    "Commercial and apartment buildings",
    [
      "Efficient layouts and durable structures",
      "Coordination of trades and approvals support",
      "Built to your timeline and budget"
    ]
  ],
  [
    "Architectural Design",
    "p3",
    "Design that fits your plot",
    "Architectural Design",
    "Plans, elevations and 3D views",
    [
      "Floor plans shaped around how you live",
      "Elevation concepts with 3D visualisation",
      "Materials and detailing guidance"
    ]
  ],
  [
    "Interior Design",
    "p6",
    "Interiors that complete the home",
    "Interior Works",
    "Finishes, joinery and lighting",
    [
      "Modular kitchens, wardrobes and woodwork",
      "Lighting and material planning",
      "Coordinated with the build for a clean result"
    ]
  ],
  [
    "Renovation & Remodeling",
    "p2",
    "New life for an existing home",
    "Renovation",
    "Upgrades and transformations",
    [
      "Facade and structural improvements",
      "Space reconfiguration and additions",
      "Planned to minimise disruption"
    ]
  ]
];

if ($("#sdet")) {
  $("#sdet").innerHTML = SD.map((s, i) => `
    <div class="sd">
      <div>
        <h3 class="serif rv">${s[0]}</h3>
        <p class="lead rv" style="--d:1">${s[2]}. ${s[4]}.</p>
        <ul class="rv" style="--d:2">
          ${s[5].map(x => `<li>${x}</li>`).join("")}
        </ul>
        <a class="btn rv" style="--d:3"
           href="#contact" data-pre="${s[3]}">
          Enquire about this
        </a>
      </div>
      <div class="frame rv" style="--d:1">
        <img src="${IMG[s[1]]}" data-par alt="${s[0]}" loading="lazy">
      </div>
    </div>
  `).join("");
}

$$("[data-pre]").forEach(a => {
  a.addEventListener("click", () => {
    if ($("#s")) {
      $("#s").value = a.dataset.pre;
    }
  });
});

$$$("#sdet .rv").forEach(r => io.observe(r));

$$$("#sdet [data-par]").forEach(i => {
  parallaxElements.push(i);
});