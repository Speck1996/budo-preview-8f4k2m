/* ==========================================================================
   BUDŌ (葡萄) — Interactive Behavior
   Restrained scroll choreography, vintage cellar ledger, Tomodachi Nights
   room showcase, and reservation modal.
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. DATA — Vintages & Tomodachi Nights Guest Rooms
     ------------------------------------------------------------------------ */
  const VINTAGES = {
    budo: {
      name: "Budō Rosso",
      kanji: "葡萄",
      year: "2022",
      varietal: "100% Sangiovese · Single Hillside Parcel",
      production: "1,800 bottles",
      notes:
        "Translucent garnet in the glass. Wild Morello cherry, crushed violet, cedar bark, and a delicate umami-saline finish drawn from limestone subsoil. Aged 18 months in unlined clay amphorae and neutral Slavonian oak.",
      elevation: "420 m · South-East",
      vessel: "Impruneta Clay & Oak",
      serve: "16°C · Unfiltered",
      mineral: 86,
      tannin: 72,
      aromatic: 88,
      pairing: "Charcoal-grilled porcini & dashi broth",
    },
    kiri: {
      name: "Kiri Bianco",
      kanji: "霧",
      year: "2024",
      varietal: "Vermentino & Malvasia · 6-Day Skin Maceration",
      production: "1,250 bottles",
      notes:
        "Named for the morning fog drifting through Val d’Orcia. Luminous pale gold with aromatics of yuzu zest, white peach blossom, wet river stone, and sage leaf. Crisp, crystalline tension with a whisper of tea-leaf grip.",
      elevation: "465 m · North-West",
      vessel: "Concrete Egg & Chestnut",
      serve: "11°C · Natural Yeast",
      mineral: 94,
      tannin: 34,
      aromatic: 91,
      pairing: "Sea bream crudo with estate olive oil & sudachi",
    },
    akane: {
      name: "Akane Rosato",
      kanji: "茜",
      year: "2024",
      varietal: "Sangiovese & Canaiolo · Direct Press at Dawn",
      production: "950 bottles",
      notes:
        "The deep madder-rose color of a late Tuscan sunset. Wild alpine strawberry, pomegranate skin, hibiscus, and crushed chalk. Bone-dry, weightless, and made for unhurried twilight aperitivi overlooking the cypresses.",
      elevation: "390 m · West Ridge",
      vessel: "Neutral Acacia Cask",
      serve: "12°C · Unfined",
      mineral: 82,
      tannin: 28,
      aromatic: 95,
      pairing: "Heirloom figs, aged pecorino & toasted sesame",
    },
    yoi: {
      name: "Yoi Amphora",
      kanji: "宵",
      year: "2021",
      varietal: "Old-Vine Sangiovese · Whole-Cluster Reserve",
      production: "640 bottles",
      notes:
        "Yoi describes the quiet hour just after dusk. Deep ruby-plum with notes of black plum, dried rose petal, hinoki incense, and dark terracotta earth. Bottled unfined from our oldest vines for late-night conversations.",
      elevation: "440 m · South Crest",
      vessel: "24 Months Terracotta",
      serve: "17°C · Decant 30 min",
      mineral: 90,
      tannin: 84,
      aromatic: 82,
      pairing: "Slow-braised wild boar ragù with black pepper",
    },
  };

  const ROOMS = {
    tsuki: {
      name: "Tsuki — Moon Pavilion",
      jpLabel: "月・客室",
      size: "48 m² · 2 Guests",
      rate: "€460",
      image: "assets/images/tomodachi-room-tsuki.jpg",
      alt: "Tsuki minimalist Japanese-Tuscan guest suite with low linen platform bed and warm paper floor lantern overlooking twilight Tuscan hills",
      description:
        "Positioned at the western edge of the estate, Tsuki frames an uninterrupted horizon of Val d’Orcia hills through pale timber glass doors. Rest on a low platform bed in undyed linen beneath lime-plaster walls warmed by a handmade washi floor lantern.",
      features: [
        "Private limestone terrace facing sunset cypress ridges",
        "Low hinoki wood platform bed & organic Italian linen",
        "Curated vinyl corner & complimentary cellar carafe",
        "Includes Tomodachi evening supper & morning breakfast",
      ],
    },
    kiri: {
      name: "Kiri — Morning Mist Loft",
      jpLabel: "霧・客室",
      size: "44 m² · 2 Guests",
      rate: "€420",
      image: "assets/images/tomodachi-room-kiri.jpg",
      alt: "Kiri minimalist Japanese-Tuscan loft room with beamed ceiling, travertine floor, and tatami tea nook beside an arched stone window overlooking misty hills",
      description:
        "Set above the stone aging vault, Kiri pairs exposed Tuscan timber beams with a woven tatami reading alcove. Wake slowly with hand-whisked tea at the low oak table as silver fog lifts across the olive groves.",
      features: [
        "Elevated tatami tea nook overlooking misty olive slopes",
        "Arched travertine stone window & natural lime-plaster walls",
        "Kyoto stoneware tea service & Uji matcha bar",
        "Includes Tomodachi evening supper & morning breakfast",
      ],
    },
    hinoki: {
      name: "Hinoki — Cypress Bath Suite",
      jpLabel: "檜・客室",
      size: "56 m² · 2 Guests",
      rate: "€510",
      image: "assets/images/tomodachi-room-hinoki.jpg",
      alt: "Hinoki minimalist Japanese-Tuscan suite featuring a steaming pale cypress wood soaking tub beside a tall window overlooking Tuscan hills at dusk",
      description:
        "Our largest sanctuary centers on a deep soaking tub hand-crafted from aromatic Japanese hinoki cypress, placed directly beside a tall window facing the valley. Soak by candlelight while night settles over the vines.",
      features: [
        "Deep Japanese hinoki cypress soaking tub with valley views",
        "Shoji-inspired sliding cedar shutters & travertine floor",
        "Private direct stairway to the vinyl listening cellar",
        "Includes Tomodachi evening supper & morning breakfast",
      ],
    },
  };

  // Preload room images for seamless transitions
  Object.values(ROOMS).forEach((room) => {
    const img = new Image();
    img.src = room.image;
  });

  /* ------------------------------------------------------------------------
     2. SCROLL REVEAL & HEADER ADAPTATION
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 80px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    // Eagerly reveal target section content on anchor navigation
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", () => {
        const targetId = anchor.getAttribute("href").slice(1);
        const targetSec = targetId ? document.getElementById(targetId) : null;
        if (targetSec) {
          targetSec.querySelectorAll(".reveal").forEach((el) => {
            el.classList.add("is-visible");
            revealObserver.unobserve(el);
          });
        }
      });
    });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  const header = document.getElementById("siteHeader");
  const nightSection = document.getElementById("tomodachi-nights");
  const navLinks = document.querySelectorAll(".nav-link");
  const trackedSections = ["philosophy", "hikaru", "vintages", "tomodachi-nights", "visit"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateHeaderState() {
    const scrollY = window.scrollY;
    const isScrolled = scrollY > 60;
    header.classList.toggle("is-scrolled", isScrolled);

    if (nightSection) {
      const rect = nightSection.getBoundingClientRect();
      const midHeader = (header.offsetHeight || 68) * 0.5;
      const inNight = rect.top <= midHeader && rect.bottom >= midHeader;
      header.classList.toggle("is-night", isScrolled && inNight);
    }

    // Highlight active section link
    let activeId = "";
    const probeY = window.innerHeight * 0.35;
    trackedSections.forEach((sec) => {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) {
        activeId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute("href").replace("#", "");
      link.classList.toggle("is-active", target === activeId);
    });
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  window.addEventListener("resize", updateHeaderState);
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.setAttribute("aria-hidden", String(!open));
    mobileNav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    setMenuOpen(open);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  /* ------------------------------------------------------------------------
     4. INTERACTIVE VINTAGES TASTING LEDGER
     ------------------------------------------------------------------------ */
  const wineTabs = document.querySelectorAll(".wine-tab");
  const tastingSheet = document.getElementById("tastingSheet");
  const wineTagKanji = document.getElementById("wineTagKanji");
  const wineTagName = document.getElementById("wineTagName");
  const wineVarietal = document.getElementById("wineVarietal");
  const wineName = document.getElementById("wineName");
  const wineProduction = document.getElementById("wineProduction");
  const wineNotes = document.getElementById("wineNotes");
  const wineElevation = document.getElementById("wineElevation");
  const wineVessel = document.getElementById("wineVessel");
  const wineServe = document.getElementById("wineServe");
  const barMineral = document.getElementById("barMineral");
  const barTannin = document.getElementById("barTannin");
  const barAromatic = document.getElementById("barAromatic");
  const winePairing = document.getElementById("winePairing");

  function selectWine(key) {
    const wine = VINTAGES[key];
    if (!wine) return;

    wineTabs.forEach((tab) => {
      const active = tab.dataset.wine === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    tastingSheet.classList.add("is-updating");
    window.setTimeout(() => {
      wineTagKanji.textContent = wine.kanji;
      wineTagName.textContent = `${wine.name} · ${wine.year}`;
      wineVarietal.textContent = wine.varietal;
      wineName.innerHTML = `${wine.name} <span lang="ja">${wine.kanji}</span>`;
      wineProduction.textContent = wine.production;
      wineNotes.textContent = wine.notes;
      wineElevation.textContent = wine.elevation;
      wineVessel.textContent = wine.vessel;
      wineServe.textContent = wine.serve;
      barMineral.style.width = `${wine.mineral}%`;
      barTannin.style.width = `${wine.tannin}%`;
      barAromatic.style.width = `${wine.aromatic}%`;
      winePairing.innerHTML = `<em>Hikaru pairs with:</em> ${wine.pairing}`;
      tastingSheet.classList.remove("is-updating");
    }, 150);
  }

  wineTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectWine(tab.dataset.wine));
  });

  /* ------------------------------------------------------------------------
     5. INTERACTIVE TOMODACHI NIGHTS ROOM SWITCHER
     ------------------------------------------------------------------------ */
  const roomTabs = document.querySelectorAll(".room-tab");
  const roomImage = document.getElementById("roomImage");
  const roomVerticalJp = document.getElementById("roomVerticalJp");
  const roomDetails = document.querySelector(".room-details");
  const roomName = document.getElementById("roomName");
  const roomSize = document.getElementById("roomSize");
  const roomDescription = document.getElementById("roomDescription");
  const roomFeatures = document.getElementById("roomFeatures");
  const roomRate = document.getElementById("roomRate");
  const roomBookBtn = document.getElementById("roomBookBtn");

  function selectRoom(key) {
    const room = ROOMS[key];
    if (!room) return;

    roomTabs.forEach((tab) => {
      const active = tab.dataset.room === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    roomImage.classList.add("is-fading");
    roomDetails.classList.add("is-updating");

    window.setTimeout(() => {
      roomImage.src = room.image;
      roomImage.alt = room.alt;
      roomVerticalJp.textContent = room.jpLabel;
      roomName.textContent = room.name;
      roomSize.textContent = room.size;
      roomDescription.textContent = room.description;
      roomRate.textContent = room.rate;
      roomBookBtn.dataset.roomSelect = room.name;

      roomFeatures.innerHTML = room.features.map((feat) => `<li>${feat}</li>`).join("");

      roomImage.classList.remove("is-fading");
      roomDetails.classList.remove("is-updating");
    }, 220);
  }

  roomTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectRoom(tab.dataset.room));
  });

  /* ------------------------------------------------------------------------
     6. RESERVATION MODAL (Cellar Tasting & Tomodachi Nights)
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("reservationModal");
  const modalClose = document.getElementById("modalClose");
  const modalTriggers = document.querySelectorAll("[data-open-modal]");
  const modalTabsContainer = modal.querySelector(".modal-tabs");
  const modalTabs = document.querySelectorAll(".modal-tab");
  const modalTitle = document.getElementById("modalTitle");
  const experienceInput = document.getElementById("experienceInput");
  const roomFieldWrapper = document.getElementById("roomFieldWrapper");
  const roomSelect = document.getElementById("roomSelect");
  const reservationForm = document.getElementById("reservationForm");
  const confirmationView = document.getElementById("reservationConfirmation");
  const confirmationSummary = document.getElementById("confirmationSummary");
  const confirmationDoneBtn = document.getElementById("confirmationDoneBtn");
  const formError = document.getElementById("formError");
  const guestDate = document.getElementById("guestDate");

  // Default min date to today
  const todayIso = new Date().toISOString().split("T")[0];
  guestDate.min = todayIso;
  guestDate.value = todayIso;

  function setModalMode(mode, preselectedRoom) {
    const isStay = mode === "stay";
    modalTabs.forEach((tab) => {
      const active = tab.dataset.modalMode === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    experienceInput.value = isStay ? "Tomodachi Nights Stay" : "Cellar Tasting";
    modalTitle.textContent = isStay ? "Reserve Tomodachi Nights" : "Reserve a Cellar Tasting";
    roomFieldWrapper.hidden = !isStay;

    if (isStay && preselectedRoom) {
      roomSelect.value = preselectedRoom;
    }
  }

  function openModal(mode = "tasting", preselectedRoom = "") {
    setMenuOpen(false);
    setModalMode(mode, preselectedRoom);
    if (modalTabsContainer) modalTabsContainer.hidden = false;
    reservationForm.hidden = false;
    confirmationView.hidden = true;
    formError.hidden = true;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const nameField = document.getElementById("guestName");
    window.setTimeout(() => nameField && nameField.focus(), 200);
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openModal(trigger.dataset.openModal || "tasting", trigger.dataset.roomSelect || "");
    });
  });

  modalTabs.forEach((tab) => {
    tab.addEventListener("click", () => setModalMode(tab.dataset.modalMode));
  });

  modalClose.addEventListener("click", closeModal);
  confirmationDoneBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (modal.classList.contains("is-open")) closeModal();
      if (mobileNav.classList.contains("is-open")) setMenuOpen(false);
    }
  });

  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("guestName").value.trim();
    const email = document.getElementById("guestEmail").value.trim();
    const date = guestDate.value;
    const guests = document.getElementById("guestCount").value;
    const experience = experienceInput.value;
    const room = roomSelect.value;

    if (!name || !email || !email.includes("@") || !date) {
      formError.textContent = "Please share your name, a valid email address, and a preferred date.";
      formError.hidden = false;
      return;
    }

    formError.hidden = true;
    const guestLabel = Number(guests) === 1 ? "1 guest" : `${guests} guests`;
    const roomPart = experience.includes("Tomodachi") ? ` in ${room}` : "";

    confirmationSummary.textContent = `${experience}${roomPart} for ${guestLabel} on ${date} — registered under ${name} (${email}).`;
    if (modalTabsContainer) modalTabsContainer.hidden = true;
    reservationForm.hidden = true;
    confirmationView.hidden = false;
    reservationForm.reset();
    guestDate.value = todayIso;
  });
})();
