window.PORTFOLIO_CONFIG = {
  brand: {
    name: "Acuriqs Studio",
    tagline: "Bespoke Digital Wedding Invitations",
    subtitle:
      "Mobile-first, interactive wedding invitations crafted for modern celebrations. Instant delivery, live countdowns, event schedules, and Google Maps integration.",
    whatsappNumber: "918904050147",
    currency: "₹"
  },
  tiers: {
    standard: {
      label: "Standard",
      price: 2999,
      displayPrice: "₹2,999"
    },
    premium: {
      label: "Premium",
      price: 4999,
      displayPrice: "₹4,999"
    }
  },
  templates: [
    {
      code: "STD-01",
      title: "Olive Fresco",
      tier: "standard",
      price: "₹2,999",
      demoPath: "./standard/std-01/index.html",
      palette: ["#FBF7EF", "#585B2F", "#474B26"],
      previewLabel: "K & M",
      previewSub: "Cream Paper & Olive Ink",
      features: [
        "Ribbon-tied envelope & painted botanical card",
        "Engraved olive arch, polaroids & falling petals",
        "Countdown, .ics calendar, map & wishes"
      ]
    },
    {
      code: "STD-02",
      title: "Palace Wine Heritage",
      tier: "standard",
      price: "₹2,999",
      demoPath: "./standard/std-02/index.html",
      palette: ["#F4EEE4", "#581F22", "#A8823F"],
      previewLabel: "R & Z",
      previewSub: "Royal Palace & Wine Foil",
      features: [
        "Pop-up envelope reveal & floating rose petals",
        "Mughal arch families & palace watercolors",
        "Live map, wine countdown & wishes wall"
      ]
    },
    {
      code: "STD-03",
      title: "Sunset Terracotta",
      tier: "standard",
      price: "₹2,999",
      demoPath: "./standard/std-03/index.html",
      palette: ["#FFF6F0", "#B85337", "#D49B6A"],
      previewLabel: "S & V",
      previewSub: "Warm Editorial",
      features: [
        "Curtain split reveal",
        "Event timeline cards",
        "Mobile-first 360px layout"
      ]
    },
    {
      code: "STD-04",
      title: "Midnight Minimal",
      tier: "standard",
      price: "₹2,999",
      demoPath: "./standard/std-04/index.html",
      palette: ["#151821", "#E5C384", "#F4EFE6"],
      previewLabel: "N & D",
      previewSub: "Modern Noir",
      features: [
        "Sleek dark-mode reveal",
        "Live countdown timer",
        "Interactive venue map"
      ]
    },
    {
      code: "STD-05",
      title: "Heritage Vermilion",
      tier: "standard",
      price: "₹2,999",
      demoPath: "./standard/std-05/index.html",
      palette: ["#FFF8EC", "#9E1B1B", "#D9A441"],
      previewLabel: "P & T",
      previewSub: "Classic Festive",
      features: [
        "Traditional arch intro",
        "Multi-ceremony schedule",
        "Google Maps directions"
      ]
    },
    {
      code: "PREM-01",
      title: "Ruby Hour Cinema",
      tier: "premium",
      price: "₹4,999",
      demoPath: "./premium/prem-01/index.html",
      palette: ["#1A0207", "#8F1426", "#D9B47C"],
      previewLabel: "A & S",
      previewSub: "Ruby Glitter & Flip Calendar",
      features: [
        "Falling glitter, slow-mo video & velvet reveal",
        "Rising envelope letter & 3D flip calendar",
        "Illuminated timeline, gallery & wishes wall"
      ]
    },
    {
      code: "PREM-02",
      title: "Emerald Lily Pond",
      tier: "premium",
      price: "₹4,999",
      demoPath: "./premium/prem-02/index.html",
      palette: ["#0F3A33", "#809B6F", "#E0D9BD"],
      previewLabel: "B & I",
      previewSub: "Botanical Lotus Suite",
      features: [
        "Frosted emerald cover & floating petals",
        "Wooden boat countdown & diamond date",
        "Family cards, moments & guestbook"
      ]
    },
    {
      code: "PREM-03",
      title: "Starlit Waltz",
      tier: "premium",
      price: "₹4,999",
      demoPath: "./premium/prem-03/index.html",
      palette: ["#0E1726", "#C8D6EA", "#E4C17A"],
      previewLabel: "E & R",
      previewSub: "Celestial Motion",
      features: [
        "Slow-motion couple showcase",
        "Synced ambient soundtrack",
        "Live countdown & venue map"
      ]
    }
  ],
  songs: [
    {
      id: "song-01",
      title: "Jiya Dhadak Dhadak Jaye",
      mood: "Romantic Bollywood Ballad",
      assignedTo: "PREM-02",
      file: "./songs/jiya-dhadak.mp3"
    },
    {
      id: "song-02",
      title: "Nazar Lagi",
      mood: "Soft Melodic Acoustic",
      assignedTo: "Saved Collection",
      file: "./songs/nazar-lagi.mp3"
    },
    {
      id: "song-03",
      title: "Ala Jabeeni (Wedding Nasheed)",
      mood: "Ceremonial Arabic Vocal",
      assignedTo: "STD-01 & PREM-01",
      file: "./songs/ala-jabeeni-nasheed.mp3"
    }
  ]
};
