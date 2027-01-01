/* AETHER Frontend — Three.js 3D Glass Hero, GSAP Night-to-Day ScrollTrigger & Micro-Interactions */
(function () {
  "use strict";

  var reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. THREE.JS 3D CURSOR-RESPONSIVE GLASS-CARD HERO ---------- */
  function initThreeGlassHero() {
    var canvas = document.getElementById("heroCanvas");
    if (!canvas || typeof THREE === "undefined") return null;

    var scene = new THREE.Scene();
    var heroEl = document.getElementById("hero");
    var w = heroEl.clientWidth || window.innerWidth;
    var h = heroEl.clientHeight || window.innerHeight;

    var camera = new THREE.PerspectiveCamera(42, w / Math.max(1, h), 0.1, 100);
    camera.position.set(0, 0, 7.2);

    var renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(w, h);

    /* Lighting anchored to the 3 brand colors */
    var ambient = new THREE.AmbientLight(0x432366, 1.3);
    scene.add(ambient);

    var violetLight = new THREE.PointLight(0x432366, 3.2, 18);
    violetLight.position.set(-4, -3, 5);
    scene.add(violetLight);

    var orangeLight = new THREE.PointLight(0xff6b2b, 2.8, 16);
    orangeLight.position.set(3.5, 2.5, 5);
    scene.add(orangeLight);

    var rimLight = new THREE.DirectionalLight(0xffffff, 1.4);
    rimLight.position.set(0, 4, 6);
    scene.add(rimLight);

    /* 3D Frosted Glass Card */
    var cardGroup = new THREE.Group();
    cardGroup.position.set(1.4, 0.1, 0);
    scene.add(cardGroup);

    var cardGeom = new THREE.BoxGeometry(3.4, 4.4, 0.16);
    var glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x432366,
      metalness: 0.12,
      roughness: 0.16,
      transparent: true,
      opacity: 0.56,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    var glassMesh = new THREE.Mesh(cardGeom, glassMat);
    cardGroup.add(glassMesh);

    /* Crisp luminous wireframe edge */
    var edgesGeom = new THREE.EdgesGeometry(cardGeom);
    var edgesMat = new THREE.LineBasicMaterial({
      color: 0xff6b2b,
      transparent: true,
      opacity: 0.72
    });
    var edgeLines = new THREE.LineSegments(edgesGeom, edgesMat);
    cardGroup.add(edgeLines);

    /* Floating inner glass ring prism */
    var torusGeom = new THREE.TorusGeometry(0.92, 0.04, 16, 64);
    var torusMat = new THREE.MeshStandardMaterial({
      color: 0xff6b2b,
      emissive: 0xff6b2b,
      emissiveIntensity: 0.45,
      metalness: 0.5,
      roughness: 0.25
    });
    var innerRing = new THREE.Mesh(torusGeom, torusMat);
    innerRing.position.z = 0.12;
    cardGroup.add(innerRing);

    /* Ambient Star Particles in Dusk Sky */
    var starCount = 140;
    var starPositions = new Float32Array(starCount * 3);
    for (var i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 16;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    var starGeom = new THREE.BufferGeometry();
    starGeom.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    var starMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.055,
      transparent: true,
      opacity: 0.75
    });
    var starField = new THREE.Points(starGeom, starMat);
    scene.add(starField);

    var targetX = 0;
    var targetY = 0;

    function updatePointer(clientX, clientY) {
      targetX = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetY = -((clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    }

    window.addEventListener(
      "pointermove",
      function (e) {
        updatePointer(e.clientX, e.clientY);
      },
      { passive: true }
    );

    window.addEventListener("resize", function () {
      var nw = heroEl.clientWidth || window.innerWidth;
      var nh = heroEl.clientHeight || window.innerHeight;
      camera.aspect = nw / Math.max(1, nh);
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      cardGroup.position.x = nw < 768 ? 0 : 1.4;
    });
    if (w < 768) cardGroup.position.x = 0;

    var clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      var t = clock.getElapsedTime();

      if (!reducedMotion) {
        cardGroup.rotation.y += (targetX * 0.42 - cardGroup.rotation.y) * 0.07;
        cardGroup.rotation.x += (-targetY * 0.28 - cardGroup.rotation.x) * 0.07;
        cardGroup.position.y = Math.sin(t * 1.1) * 0.14;
        innerRing.rotation.z = t * 0.25;
        orangeLight.position.x = 3.2 + targetX * 2.5;
        orangeLight.position.y = 2.2 + targetY * 2.0;
        starField.rotation.y = t * 0.02 + targetX * 0.05;
      }
      renderer.render(scene, camera);
    }
    animate();

    return {
      setDaylightProgress: function (p) {
        starMat.opacity = Math.max(0.08, 0.78 * (1 - p));
        glassMat.opacity = 0.56 - p * 0.18;
      }
    };
  }

  var hero3D = initThreeGlassHero();

  /* ---------- 2. GSAP SCROLLTRIGGER: NIGHT TO DAY TRANSITION ---------- */
  function initScrollTrigger() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    if (reducedMotion) return;

    var tl = gsap.timeline({
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        onUpdate: function (self) {
          if (hero3D) hero3D.setDaylightProgress(self.progress);
        }
      }
    });

    /* Night -> Twilight -> Day sky crossfade + sun/moon orbital rise */
    tl.to("#skyTwilight", { opacity: 1, duration: 0.45, ease: "none" }, 0)
      .to("#skyDay", { opacity: 1, duration: 0.55, ease: "none" }, 0.45)
      .to(
        "#celestialOrb",
        {
          left: "78%",
          top: "14%",
          scale: 1.35,
          opacity: 0.95,
          duration: 1,
          ease: "power1.inOut"
        },
        0
      )
      .to("#dayLabel, #dayHeadline", { color: "#1e2448", duration: 0.35 }, 0.65)
      .to("#footerLabel", { color: "#1e2448", duration: 0.35 }, 0.75);

    /* Staggered card arrivals */
    gsap.from(".reveal-card", {
      y: 32,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#system",
        start: "top 78%",
        once: true
      }
    });
  }

  initScrollTrigger();

  /* ---------- 3. BUTTON MICRO-INTERACTIONS (HOVER, PRESS, RIPPLE & SUCCESS) ---------- */
  var liveRegion = document.getElementById("liveRegion");
  var buttons = document.querySelectorAll("[data-micro-btn]");

  buttons.forEach(function (btn) {
    btn.addEventListener("pointerdown", function (e) {
      btn.classList.add("is-pressed");

      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement("span");
      ripple.className = "btn-ripple";
      var size = Math.max(rect.width, rect.height);
      ripple.style.width = size + "px";
      ripple.style.height = size + "px";
      ripple.style.left = e.clientX - rect.left - size / 2 + "px";
      ripple.style.top = e.clientY - rect.top - size / 2 + "px";
      btn.appendChild(ripple);
      setTimeout(function () {
        ripple.remove();
      }, 600);
    });

    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
      btn.addEventListener(ev, function () {
        btn.classList.remove("is-pressed");
      });
    });

    btn.addEventListener("click", function (e) {
      var targetSel = btn.getAttribute("data-scroll-target");
      if (targetSel) {
        var el = document.querySelector(targetSel);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }

      if (btn.getAttribute("data-default-label") === "Copy Tokens" && navigator.clipboard) {
        navigator.clipboard
          .writeText(
            "--color-dusk:#1e2448; --color-violet:#432366; --color-orange:#ff6b2b; grid:8/16/24/32/48;"
          )
          .catch(function () {});
      }

      if (btn.tagName === "A") {
        e.preventDefault();
        var href = btn.getAttribute("href");
        btn.classList.add("is-success");
        btn.textContent = btn.getAttribute("data-success-label") || "Opening ✓";
        setTimeout(function () {
          window.location.href = href;
        }, 320);
        return;
      }

      var defaultText = btn.getAttribute("data-default-label") || btn.textContent.trim();
      var successText = btn.getAttribute("data-success-label") || "Success ✓";

      clearTimeout(btn._resetTimer);
      btn.classList.add("is-success");
      btn.textContent = successText;
      if (liveRegion) liveRegion.textContent = successText;

      btn._resetTimer = setTimeout(function () {
        btn.classList.remove("is-success");
        btn.textContent = defaultText;
      }, 2200);
    });
  });
})();
