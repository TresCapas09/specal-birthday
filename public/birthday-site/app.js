/* Birthday site engine — vanilla JS, no build step. Reads window.BIRTHDAY_CONFIG from content.js */
(function () {
  "use strict";
  var C = window.BIRTHDAY_CONFIG;
  var $ = function (id) { return document.getElementById(id); };
  var SVGNS = "http://www.w3.org/2000/svg";
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("zia_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("zia_" + k, JSON.stringify(v)); } catch (e) {} },
    clear: function () { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("zia_") === 0) localStorage.removeItem(k); }); } catch (e) {} }
  };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k.indexOf("on") === 0) n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function svg(markup, cls) { var s = el("span", { html: markup }); var n = s.firstChild; if (cls) n.setAttribute("class", cls); return n; }
  var ICON = {
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1" fill="currentColor"/></svg>',
    unlock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 7.5-2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.5" height="14" rx="1.2"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.5 2.6c0 5.6-7.5 10.2-7.5 10.2Z"/></svg>',
    flip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/></svg>'
  };

  /* ------------------------------------------------------------ Dates */
  function parseISO(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function daysBetween(a, b) { return Math.round((b - a) / 86400000); }

  /* ------------------------------------------------------------ Audio (confetti chime + music) */
  var actx = null;
  function ctx() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (actx && actx.state === "suspended") actx.resume();
    return actx;
  }
  function tone(freq, t0, dur, vol, type, dest) {
    var a = ctx(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || a.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  function chime() {
    var a = ctx(); if (!a) return;
    [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, a.currentTime + i * 0.09, 1.2, 0.12, "sine"); });
  }

  var Music = (function () {
    var audio = null, useSynth = false, playing = false, timer = null, master = null, step = 0;
    var btn = $("musicBtn"), pill = $("music");
    var tuck = el("button", { class: "music-tuck", type: "button", "aria-label": "Collapse music player" });
    var tab = el("button", { class: "music-tab", type: "button", hidden: "", "aria-label": "Show music player", "aria-controls": "music", "aria-expanded": "true", html: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 5v11a3 3 0 1 1-2-2.83V6l12-3v10a3 3 0 1 1-2-2.83V6.5z"/></svg>' });
    Array.from(pill.children).forEach(function (child) {
      if (child !== btn) tuck.appendChild(child);
    });
    pill.prepend(tuck);
    pill.after(tab);
    function setCollapsed(collapsed, moveFocus) {
      pill.inert = collapsed;
      pill.classList.toggle("music-tucked", collapsed);
      tab.classList.toggle("is-hanging", collapsed);
      tab.inert = !collapsed;
      tab.setAttribute("aria-expanded", String(!collapsed));
      if (moveFocus) (collapsed ? tab : tuck).focus({ preventScroll: true });
    }
    pill.addEventListener("click", function (event) {
      if (!btn.contains(event.target)) setCollapsed(true, true);
    });
    tab.addEventListener("click", function () { setCollapsed(false, true); });
    $("songTitle").textContent = C.music.songTitle;
    function showPlayer() {
      pill.hidden = false;
      tab.hidden = false;
      setCollapsed(false, false);
    }

    function load() {
      if (audio) return;
      audio = new Audio();
      audio.loop = true; audio.preload = "auto"; audio.volume = 0;
      audio.addEventListener("error", function () { useSynth = true; if (playing) { startSynth(); } });
      audio.src = C.music.audioFile;
    }
    // warm music-box loop: Cmaj7 - Am7 - Fmaj7 - G6 arpeggios
    var chords = [[261.6, 329.6, 392, 493.9], [220, 261.6, 329.6, 392], [174.6, 220, 261.6, 329.6], [196, 246.9, 293.7, 329.6]];
    function startSynth() {
      var a = ctx(); if (!a || timer) return;
      master = a.createGain(); master.gain.value = 0.55; master.connect(a.destination);
      timer = setInterval(function () {
        var ch = chords[Math.floor(step / 8) % chords.length], n = step % 8;
        var note = ch[[0, 1, 2, 3, 2, 1, 3, 2][n]] * (n === 0 ? 0.5 : 1) * 2;
        tone(note, a.currentTime + 0.02, 1.4, 0.07, "triangle", master);
        if (n === 0) tone(ch[0], a.currentTime + 0.02, 2.4, 0.06, "sine", master);
        step++;
      }, 420);
    }
    function stopSynth() { if (timer) { clearInterval(timer); timer = null; } if (master) { try { master.disconnect(); } catch (e) {} master = null; } }
    function fadeTo(v) {
      if (!audio) return;
      var s = audio.volume, i = 0;
      var f = setInterval(function () { i++; audio.volume = Math.max(0, Math.min(1, s + (v - s) * (i / 15))); if (i >= 15) clearInterval(f); }, 60);
    }
    function setUI() {
      pill.classList.toggle("playing", playing);
      document.body.classList.toggle("music-playing", playing);
      btn.innerHTML = playing ? ICON.pause : ICON.play;
      btn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
    }
    function play() {
      load(); playing = true; setUI();
      if (useSynth) { startSynth(); return; }
      audio.play().then(function () { fadeTo(0.6); }).catch(function () { useSynth = true; if (playing) startSynth(); });
    }
    function pause() {
      playing = false; setUI(); stopSynth();
      if (audio) audio.pause();
    }
    btn.addEventListener("click", function () { playing ? pause() : play(); });
    setUI();
    return {
      play: play, pause: pause, show: showPlayer,
      hide: function () { pill.hidden = true; tab.hidden = true; },
      isPlaying: function () { return playing; }
    };
  })();

  /* ------------------------------------------------------------ Confetti */
  var Confetti = (function () {
    var cv = $("confetti"), cx = cv.getContext("2d"), parts = [], raf = null;
    var colors = ["#de5d86", "#f3a8c0", "#fff0f4", "#d9b072", "#f7c6d6", "#b84268"];
    function size() { var d = window.devicePixelRatio || 1; cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
    window.addEventListener("resize", size); size();
    function burst() {
      for (var i = 0; i < 160; i++) {
        var left = i % 2 === 0;
        parts.push({ x: left ? -10 : innerWidth + 10, y: innerHeight * (0.35 + Math.random() * 0.3), vx: (left ? 1 : -1) * (4 + Math.random() * 9), vy: -6 - Math.random() * 9, w: 6 + Math.random() * 7, h: 4 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: colors[i % colors.length], life: 0 });
      }
      if (!raf) loop();
    }
    function loop() {
      cx.clearRect(0, 0, innerWidth, innerHeight);
      parts = parts.filter(function (p) { return p.y < innerHeight + 30 && p.life < 420; });
      parts.forEach(function (p) {
        p.vy += 0.22; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c; cx.globalAlpha = Math.max(0, 1 - p.life / 420);
        cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); cx.restore();
      });
      raf = parts.length ? requestAnimationFrame(loop) : null;
      if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
    }
    return { burst: burst };
  })();

  var pinGateEnabled = !(C.gates && C.gates.pinCode === false);
  var candleGateEnabled = !(C.gates && C.gates.candles === false);

  /* ------------------------------------------------------------ Gate 1: Lock */
  var lockEl = $("lock"), candlesEl = $("candles"), mainEl = $("main");
  var changingPage = false;
  function celebrateHero() {
    var hero = mainEl.querySelector(".hero");
    if (!hero) return;
    var previous = hero.querySelector(".hero-celebration");
    if (previous) previous.remove();
    var layer = el("div", { class: "hero-celebration", "aria-hidden": "true" });
    var count = window.matchMedia("(max-width: 600px)").matches ? 16 : 26;
    for (var i = 0; i < count; i++) {
      var petal = el("span", { class: "hero-petal" });
      petal.style.left = (3 + (i + Math.random()) * 94 / count) + "%";
      petal.style.top = (-4 + Math.random() * 46) + "%";
      petal.style.setProperty("--size", (9 + Math.random() * 14) + "px");
      petal.style.setProperty("--sway", (i % 2 ? 1 : -1) * (18 + Math.random() * 36) + "px");
      petal.style.setProperty("--tint", ["#de6692", "#ef9cb9", "#f5bfd0"][i % 3]);
      petal.style.animationDelay = (i % 7) * 110 + "ms";
      petal.style.animationDuration = (2900 + Math.random() * 650) + "ms";
      layer.appendChild(petal);
    }
    [[9, 24], [25, 62], [41, 18], [58, 39], [77, 71], [91, 27], [93, 57]].forEach(function (point, index) {
      var star = svg('<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 0c1.2 8.2 3.8 10.8 12 12-8.2 1.2-10.8 3.8-12 12C10.8 15.8 8.2 13.2 0 12 8.2 10.8 10.8 8.2 12 0Z"/></svg>', "hero-sparkle");
      star.style.left = point[0] + "%";
      star.style.top = point[1] + "%";
      star.style.animationDelay = (300 + index * 190) + "ms";
      layer.appendChild(star);
    });
    hero.prepend(layer);
    setTimeout(function () { layer.remove(); }, 4400);
  }

  function transitionPage(from, to, ready) {
    if (changingPage) return;
    changingPage = true;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var options = { duration: reduced ? 0 : 450, easing: "cubic-bezier(.22,1,.36,1)" };
    function animate(node, frames, settings) {
      if (!node.animate || reduced) return Promise.resolve();
      return node.animate(frames, settings).finished.catch(function () {});
    }
    from.inert = true;
    document.body.style.overflow = "hidden";
    animate(from, [{ opacity: 1 }, { opacity: 0 }], options).then(function () {
      from.hidden = true;
      if (ready) ready();
      to.classList.remove("leaving");
      to.hidden = false;
      to.inert = false;
      document.body.classList.toggle("locked", to !== mainEl);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      var animations = [animate(to, [{ opacity: 0 }, { opacity: 1 }], {
        duration: to === mainEl ? 360 : 800, easing: options.easing
      })];
      if (to === mainEl) {
        if (!reduced) celebrateHero();
        [
          ["#heroBadge", 40, 10], ["#heroHeadline", 120, 24],
          ["#heroHeadline em", 290, 0], ["#heroLead", 325, 14],
          ["#heroSub", 385, 14], ["#counters", 445, 12],
          [".hero-art", 210, 20]
        ].forEach(function (cue) {
          var node = to.querySelector(cue[0]);
          if (!node) return;
          var frames = cue[0] === "#heroHeadline em"
            ? [{ opacity: 0 }, { opacity: 1 }]
            : [
              { opacity: 0, transform: "translateY(" + cue[2] + "px)" },
              { opacity: 1, transform: "none" }
            ];
          animations.push(animate(node, frames, {
            duration: 540, delay: cue[1], easing: options.easing, fill: "backwards"
          }));
        });
      } else {
        to.querySelectorAll(".lock-card, .candle-card").forEach(function (node, index) {
          animations.push(animate(node, [
            { opacity: 0, transform: "translateY(18px) scale(.99)" },
            { opacity: 1, transform: "translateY(0) scale(1)" }
          ], { duration: 950, delay: index * 100, easing: options.easing, fill: "backwards" }));
        });
      }
      return Promise.all(animations);
    }).then(function () {
      document.body.style.overflow = "";
      changingPage = false;
      var heading = to.querySelector("h1, h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
      if (to === mainEl) {
        observe();
        window.dispatchEvent(new Event("resize"));
      }
    });
  }
  (function buildLock() {
    var L = C.lockScreen;
    $("lockIcon").appendChild(svg(ICON.lock));
    $("lockBadge").textContent = L.badge; $("lockTitle").textContent = L.title; $("lockSub").textContent = L.subtitle;
    var pet = $("lockPetals");
    for (var i = 0; i < 16; i++) {
      var p = el("i", { class: "petal" });
      p.style.left = Math.random() * 100 + "%"; p.style.animationDuration = 9 + Math.random() * 9 + "s"; p.style.animationDelay = -Math.random() * 14 + "s";
      p.style.setProperty("--dx", (Math.random() * 120 - 60) + "px"); p.style.transform = "scale(" + (0.6 + Math.random() * 0.9) + ")";
      pet.appendChild(p);
    }
  })();

  var pin = "", attempts = 0, locked = true;
  function renderDots() { Array.prototype.forEach.call($("dots").children, function (d, i) { d.classList.toggle("on", i < pin.length); }); }
  function pressKey(k) {
    if (!locked) return;
    if (k === "clear") { pin = ""; renderDots(); return; }
    if (k === "hint") { $("lockMsg").textContent = C.lockScreen.manualHintText; return; }
    if (k === "back") { pin = pin.slice(0, -1); renderDots(); return; }
    if (pin.length >= 4) return;
    pin += k; renderDots();
    if (pin.length === 4) setTimeout(checkPin, 160);
  }
  function checkPin() {
    var ok = C.lockScreen.acceptedPins[pin];
    if (ok) {
      locked = false; $("lockMsg").textContent = ok;
      $("lockCard").classList.add("opening");
      $("lockIcon").innerHTML = ""; $("lockIcon").appendChild(svg(ICON.unlock));
      ctx(); // unlock audio on this user gesture
      setTimeout(function () {
        if (candleGateEnabled) toCandles();
        else { Music.show(); transitionPage(lockEl, mainEl); }
      }, 1700);
    } else {
      var h = C.lockScreen.wrongPinHints;
      $("lockMsg").textContent = h[attempts % h.length]; attempts++;
      var d = $("dots"); d.classList.remove("shake"); void d.offsetWidth; d.classList.add("shake");
      pin = ""; setTimeout(renderDots, 350);
    }
  }
  (function buildKeypad() {
    var kp = $("keypad");
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "hint", "0", "clear"].forEach(function (k) {
      var util = k === "hint" || k === "clear";
      kp.appendChild(el("button", { class: "key" + (util ? " util" : ""), type: "button", text: util ? (k === "hint" ? "Hint" : "Clear") : k, "aria-label": util ? k : "Digit " + k, onclick: function () { pressKey(k); } }));
    });
  })();
  document.addEventListener("keydown", function (e) {
    if (!locked || lockEl.hidden) return;
    if (/^[0-9]$/.test(e.key)) pressKey(e.key); else if (e.key === "Backspace") pressKey("back"); else if (e.key === "Escape") pressKey("clear");
  });

  /* ------------------------------------------------------------ Gate 2: Candles */
  var cakeSvg =
    '<svg viewBox="0 0 300 260" aria-hidden="true">' +
    '<ellipse cx="150" cy="242" rx="130" ry="12" fill="#000" opacity=".22"/>' +
    '<rect x="30" y="170" width="240" height="70" rx="14" fill="#f7c6d6"/>' +
    '<rect x="30" y="170" width="240" height="70" rx="14" fill="none" stroke="#e79ab6" stroke-width="2"/>' +
    '<path d="M30 190q15 18 30 0t30 0 30 0 30 0 30 0 30 0 30 0 30 0v-4a14 14 0 0 0-14-16H44a14 14 0 0 0-14 16Z" fill="#fff0f4"/>' +
    '<rect x="62" y="110" width="176" height="64" rx="12" fill="#fbd5e1"/>' +
    '<path d="M62 128q14 16 29 0t29 0 29 0 29 0 29 0 29 0v-4a12 12 0 0 0-12-14H74a12 12 0 0 0-12 14Z" fill="#fff0f4"/>' +
    '<g fill="#de5d86"><circle cx="70" cy="214" r="5"/><circle cx="110" cy="220" r="5"/><circle cx="150" cy="214" r="5"/><circle cx="190" cy="220" r="5"/><circle cx="230" cy="214" r="5"/></g>' +
    '<g fill="#d9b072"><circle cx="90" cy="150" r="3"/><circle cx="150" cy="154" r="3"/><circle cx="210" cy="150" r="3"/></g>' +
    '<g>' + [96, 150, 204].map(function (x) {
      return '<rect x="' + (x - 4) + '" y="68" width="8" height="44" rx="2" fill="#fff" stroke="#f3a8c0" stroke-width="1.5"/>' +
        '<path d="M' + (x - 4) + ' 78l8 5M' + (x - 4) + ' 90l8 5" stroke="#de5d86" stroke-width="2"/>' +
        '<path class="smoke" d="M' + x + ' 62c-6-8 6-12 0-20"/>' +
        '<g class="flame"><path d="M' + x + ' 36c9 10 9 20 0 28-9-8-9-18 0-28Z" fill="#ffb347"/><path d="M' + x + ' 46c5 6 5 12 0 17-5-5-5-11 0-17Z" fill="#fff3b0"/></g>';
    }).join("") + '</g></svg>';

  var out = false, micStream = null, micRaf = null;
  function prepareCandles() {
    stopMic();
    var I = C.candleIntro;
    $("candleEyebrow").textContent = I.eyebrow; $("candleTitle").textContent = I.title; $("candleSub").textContent = I.subtitle;
    $("cake").innerHTML = cakeSvg; $("cake").classList.remove("out", "leaning");
    $("candleNote").textContent = ""; $("meterWrap").hidden = true;
    candlesEl.classList.remove("lit-out", "leaving"); out = false;
    $("blowBtn").hidden = false; $("micBtn").hidden = false;
    Music.hide();
  }
  function toCandles() {
    if (changingPage) return;
    var source = mainEl.hidden ? lockEl : mainEl;
    prepareCandles();
    transitionPage(source, candlesEl);
  }
  function blowOut() {
    if (out) return; out = true; stopMic();
    var cake = $("cake");
    Array.prototype.forEach.call(cake.querySelectorAll(".flame"), function (f, i) { setTimeout(function () { f.classList.add("off"); }, i * 160); });
    Array.prototype.forEach.call(cake.querySelectorAll(".smoke"), function (s, i) { setTimeout(function () { s.classList.add("go"); }, i * 160 + 120); });
    cake.classList.add("out"); cake.classList.remove("leaning");
    setTimeout(function () {
      candlesEl.classList.add("lit-out"); $("candleTitle").textContent = C.candleIntro.wishSuccessText;
      $("candleSub").textContent = ""; $("blowBtn").hidden = true; $("micBtn").hidden = true; $("meterWrap").hidden = true; $("candleNote").textContent = "";
      Confetti.burst(); chime();
      Music.show(); if (C.music.autoPlayAfterCandles) Music.play();
    }, 700);
    setTimeout(function () { revealMain(); }, 3200);
  }
  function stopMic() {
    if (micRaf) cancelAnimationFrame(micRaf); micRaf = null;
    if (micStream) { micStream.getTracks().forEach(function (t) { t.stop(); }); micStream = null; }
  }
  function startMic() {
    var note = $("candleNote");
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.isSecureContext) {
      note.textContent = "Mic isn't available in this browser mode. Tap the candles to blow them out instead."; return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      micStream = stream; var a = ctx(); var src = a.createMediaStreamSource(stream);
      var an = a.createAnalyser(); an.fftSize = 512; src.connect(an);
      var buf = new Uint8Array(an.fftSize), over = 0;
      $("meterWrap").hidden = false; note.textContent = "Take a breath and blow gently toward your phone.";
      (function tick() {
        an.getByteTimeDomainData(buf); var sum = 0;
        for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
        var rms = Math.sqrt(sum / buf.length), lvl = Math.min(1, rms * 5);
        $("meter").style.width = lvl * 100 + "%"; $("cake").classList.toggle("leaning", lvl > 0.25);
        over = lvl > 0.55 ? over + 1 : Math.max(0, over - 1);
        if (over > 8) { blowOut(); return; }
        micRaf = requestAnimationFrame(tick);
      })();
    }).catch(function () { note.textContent = "No mic access. No worries, just tap the candles!"; });
  }
  $("cake").addEventListener("click", blowOut);
  $("cake").addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blowOut(); } });
  $("blowBtn").addEventListener("click", blowOut);
  $("micBtn").addEventListener("click", startMic);

  function revealMain() {
    transitionPage(candlesEl, mainEl);
  }

  /* ------------------------------------------------------------ Main content */
  function buildHero() {
    var H = C.hero;
    $("heroBadge").textContent = H.badge;
    var parts = H.headline.split(C.recipientFullName), h = $("heroHeadline");
    h.textContent = "";
    if (parts.length > 1) { h.appendChild(document.createTextNode(parts[0])); h.appendChild(el("em", { text: C.recipientFullName })); h.appendChild(document.createTextNode(parts[1])); }
    else h.textContent = H.headline;
    $("heroLead").textContent = H.leadParagraph; $("heroSub").textContent = H.subNote;
    $("heroImg").src = H.polaroidImage; $("heroCap").textContent = H.polaroidCaption; $("heroStamp").textContent = H.polaroidStamp;
    var met = parseISO(C.dates.metDate), court = parseISO(C.dates.courtshipDate), bday = parseISO(C.dates.birthdayDate), today = new Date();
    today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    // Before March 17 2026 (e.g. while testing), preview the numbers she'll see on the birthday.
    var ref = today < met ? bday : today, box = $("counters");
    box.appendChild(el("div", { class: "counter" }, [el("b", { text: String(daysBetween(met, ref)) }), document.createTextNode("days since March 17")]));
    box.appendChild(el("div", { class: "counter" }, [el("b", { text: String(Math.max(0, daysBetween(court, ref))) }), document.createTextNode("days since September 1")]));
    if (today < bday) box.appendChild(el("div", { class: "counter" }, [el("b", { text: String(daysBetween(today, bday)) }), document.createTextNode("days until Dec 16")]));
  }
  function section(prefix, S) { $(prefix + "Eyebrow").textContent = S.eyebrow; $(prefix + "Title").textContent = S.title; $(prefix + "Sub").textContent = S.subtitle; }

  var modalFocus = null, modalCleanup = null, modalOverflow = "";
  function openModal(content, cls, cleanup) {
    closeModal();
    modalFocus = document.activeElement;
    modalOverflow = document.body.style.overflow;
    modalCleanup = cleanup || null;
    var root = $("modalRoot");
    var close = el("button", { class: "modal-close", type: "button", "aria-label": "Close", onclick: closeModal }); close.appendChild(svg(ICON.close));
    var card = el("div", { class: "modal-card " + (cls || ""), role: "dialog", "aria-modal": "true", "aria-labelledby": "activeModalTitle" }, [close, content]);
    var heading = content.querySelector("h2, h3, .lb-title");
    if (!heading) {
      heading = el("h2", { class: "diary-sr-only", text: "A little birthday letter" });
      content.prepend(heading);
    }
    heading.id = "activeModalTitle";
    var m = el("div", { class: "modal", onclick: function (e) { if (e.target === m) closeModal(); } }, [card]);
    root.appendChild(m); document.body.style.overflow = "hidden"; close.focus();
    return card;
  }
  function closeModal() {
    if (!$("modalRoot").firstChild) return;
    if (modalCleanup) modalCleanup();
    modalCleanup = null;
    $("modalRoot").innerHTML = "";
    document.body.style.overflow = modalOverflow;
    if (modalFocus && modalFocus.isConnected) modalFocus.focus({ preventScroll: true });
    modalFocus = null;
  }
  document.addEventListener("keydown", function (e) {
    var card = $("modalRoot").querySelector('[role="dialog"]');
    if (!card) return;
    if (e.key === "Escape") { e.preventDefault(); closeModal(); }
    if (e.key === "Tab") {
      var controls = Array.from(card.querySelectorAll('button:not([disabled]), [href], [tabindex="0"]'));
      var first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && (document.activeElement === first || !card.contains(document.activeElement))) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !card.contains(document.activeElement))) {
        e.preventDefault(); first.focus();
      }
    }
  });

  function buildTimeline() {
    section("tl", C.timelineSection);
    var box = $("timeline");
    C.timeline.forEach(function (t) {
      var pol = el("figure", { class: "polaroid", tabindex: "0", role: "button", "aria-label": "Open memory: " + t.title, style: "--tilt:" + t.tilt }, [
        el("span", { class: "tape" }),
        el("div", { class: "ph" }, [el("img", { src: t.image, alt: t.title, loading: "lazy", decoding: "async" })]),
        el("span", { class: "t-tag", text: t.tag }),
        Object.prototype.hasOwnProperty.call(TIMELINE_STICKERS, t.sticker) ? svg(TIMELINE_STICKERS[t.sticker], "corner-sticker") : null,
        el("figcaption", { text: t.title })
      ]);
      var open = function () { openLightbox(t); };
      pol.addEventListener("click", open);
      pol.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      var item = el("div", { class: "t-item reveal-on" + (t.featured ? " featured" : "") }, [
        el("span", { class: "pin" }), pol,
        el("div", { class: "t-meta" }, [el("div", { class: "t-date", text: t.date }), el("h3", { class: "t-title", text: t.title }), el("p", { class: "t-cap", text: t.caption })])
      ]);
      box.appendChild(item);
    });
  }
  function openLightbox(t) {
    var photos = Array.isArray(t.images) && t.images.length ? t.images : [t.image];
    var index = 0, front = true;
    var hasNav = photos.length > 1;

    var img = el("img", { src: photos[0], alt: t.title, decoding: "async" });
    // Phone screenshots (taller than 16:9) show whole over a blurred, cropped copy; other photos keep the CSS square crop.
    var backdrop = el("img", { alt: "", "aria-hidden": "true", style: "position:absolute;inset:0;filter:blur(16px);transform:scale(1.15);display:none" });
    var fallback = svg(
      '<svg viewBox="0 0 240 200" role="img" aria-label="Memory photo unavailable">' +
      '<rect width="240" height="200" fill="#fcebf1"/>' +
      '<path d="M75 130l30-35 24 25 20-20 32 36H65" fill="#e8adc3"/>' +
      '<circle cx="157" cy="66" r="16" fill="#d9b072"/></svg>'
    );
    fallback.style.display = "none";

    img.addEventListener("load", function () {
      fallback.style.display = "none";
      img.style.display = "";
      var tall = img.naturalHeight / img.naturalWidth > 1.8;
      img.style.objectFit = tall ? "contain" : "";
      img.style.position = tall ? "relative" : ""; // paints above the backdrop
      backdrop.style.display = tall ? "" : "none";
      if (tall) backdrop.src = img.src;
    });
    img.addEventListener("error", function () {
      backdrop.style.display = "none";
      img.style.display = "none";
      fallback.style.display = "";
    });

    var prevBtn = el("button", { class: "lb-nav lb-prev", type: "button", "aria-label": "Previous photo", text: "‹" });
    var nextBtn = el("button", { class: "lb-nav lb-next", type: "button", "aria-label": "Next photo", text: "›" });
    prevBtn.hidden = !hasNav; nextBtn.hidden = !hasNav;

    var photoTag = el("span", { class: "t-tag photo-tag" });
    var ph = el("div", { class: "ph" }, [backdrop, img, fallback, prevBtn, nextBtn, photoTag]);
    var dateEl = el("div", { class: "lb-date" });
    var flipLabel = document.createTextNode("Flip over to read the back");
    var flip = el("button", { class: "btn ghost flipbtn", type: "button" }, [svg(ICON.flip), flipLabel]);
    flip.firstChild.setAttribute("aria-hidden", "true");

    var frontFace = el("figure", { class: "polaroid flip-face flip-front" }, [
      el("span", { class: "tape" }),
      ph,
      el("figcaption", {}, [
        dateEl,
        el("p", { class: "lb-title", text: t.title }),
        el("div", { class: "note", text: t.caption })
      ])
    ]);

    var backFace = el("div", { class: "polaroid flip-face flip-back", "aria-hidden": "true" }, [
      el("div", { class: "memory-note-sheet" }, [
        el("header", { class: "memory-note-header" }, [
          el("div", {}, [
            el("p", { class: "memory-note-date", text: t.date }),
            el("p", { class: "lb-title", text: t.title })
          ]),
          el("span", { class: "memory-note-stamp", "aria-hidden": "true" }, [
            svg(TIMELINE_STICKERS[t.sticker] || ICON.heart)
          ])
        ]),
        el("p", { class: "note memory-note-copy", text: t.backNote }),
        el("span", { class: "memory-note-signoff", "aria-hidden": "true" }, [
          svg(TIMELINE_STICKERS[t.sticker] || ICON.heart)
        ])
      ])
    ]);
    backFace.inert = true;

    var card = el("div", { class: "flip-card" }, [frontFace, backFace]);
    var status = el("span", { class: "diary-sr-only", role: "status" });

    function syncFlip(announce) {
      card.classList.toggle("is-flipped", !front);
      frontFace.setAttribute("aria-hidden", String(!front));
      backFace.setAttribute("aria-hidden", String(front));
      frontFace.inert = !front;
      backFace.inert = front;
      flipLabel.textContent = front ? "Flip over to read the back" : "Flip back to the photo";
      if (announce) {
        status.textContent = front ? "Photo side showing." : "Back of the photo: " + t.backNote;
      }
    }

    function render(nextIdx) {
      index = (nextIdx + photos.length) % photos.length;
      front = true;
      fallback.style.display = "none";
      img.style.display = "";
      img.style.objectFit = "";
      img.style.position = "";
      backdrop.style.display = "none";
      img.src = photos[index];
      photoTag.textContent = (t.imageCaptions || {})[photos[index]] || "";
      photoTag.hidden = !photoTag.textContent;
      img.alt = t.title + (hasNav ? " (" + (index + 1) + " of " + photos.length + ")" : "");
      dateEl.textContent = t.date + (hasNav ? " • " + (index + 1) + " / " + photos.length : "");
      syncFlip(false);
    }

    flip.addEventListener("click", function () {
      front = !front;
      syncFlip(true);
    });
    prevBtn.addEventListener("click", function (e) { e.stopPropagation(); render(index - 1); });
    nextBtn.addEventListener("click", function (e) { e.stopPropagation(); render(index + 1); });

    function onKey(e) {
      if (!hasNav || !front) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); render(index - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); render(index + 1); }
    }
    document.addEventListener("keydown", onKey);
    render(0);

    openModal(el("div", { class: "lightbox" }, [
      el("h2", { class: "diary-sr-only", text: t.title }),
      el("div", { class: "flip-stage" }, [card]), flip, status
    ]), "timeline-modal", function () {
      document.removeEventListener("keydown", onKey);
    });
  }

  function buildEnvelopes() {
    section("env", C.envelopesSection);
    var opened = store.get("opened", {}), grid = $("envGrid");
    C.envelopes.forEach(function (e) {
      var b = el("button", { class: "env reveal-on", type: "button", "aria-label": e.label }, [
        el("span", { class: "pocket" }), el("span", { class: "flap" }),
        el("span", { class: "seal" }, [svg(ICON.heart)]),
        el("span", { class: "label", text: e.label })
      ]);
      function mark() { if (opened[e.id] && !b.querySelector(".opened")) b.appendChild(el("span", { class: "opened", text: "OPENED" })); }
      mark();
      b.addEventListener("click", function () {
        b.classList.add("opening");
        setTimeout(function () {
          var paras = e.body.map(function (p) { return el("p", { text: p }); });
          var letter = el("article", { class: "letter" }, [el("span", { class: "postmark", text: e.stamp }), el("h3", { text: e.salutation })].concat(paras, [el("p", { class: "sign", text: e.signOff })]));
          openModal(letter);
          opened[e.id] = true; store.set("opened", opened); mark();
          setTimeout(function () { b.classList.remove("opening"); }, 400);
        }, 450);
      });
      grid.appendChild(b);
    });
  }

  function buildFinal() {
    var F = C.finalLetter, a = $("finalLetter");
    var mount = $("miniDiaryMount");
    function append(node) { a.insertBefore(node, mount); }
    append(el("p", { class: "date", text: F.dateLine }));
    append(el("h3", { id: "fl-greet", text: F.greeting }));
    F.paragraphs.forEach(function (p) { append(el("p", { text: p })); });
    append(el("p", { class: "closing", text: F.closing }));
    append(el("p", { class: "sign", text: F.signature }));
  }

  /* ------------------------------------------------------------ Mini Photo Diary */
  function diaryPhoto(src, alt) {
    var image = el("img", { src: src, alt: alt, decoding: "async" });
    image.addEventListener("error", function () {
      image.replaceWith(svg(
        '<svg viewBox="0 0 240 200" role="img" aria-label="Memory photo unavailable">' +
        '<rect width="240" height="200" fill="#fcebf1"/>' +
        '<path d="M75 130l30-35 24 25 20-20 32 36H65" fill="#e8adc3"/>' +
        '<circle cx="157" cy="66" r="16" fill="#d9b072"/></svg>'
      ));
    }, { once: true });
    return image;
  }
  function diaryRings() {
    return el("span", { class: "diary-rings", "aria-hidden": "true" },
      Array.from({ length: 7 }, function () { return el("i"); }));
  }
  function buildMiniDiary() {
    var D = C.miniDiary, mount = $("miniDiaryMount");
    if (!D || !D.enabled || !Array.isArray(D.pages) || !D.pages.length) {
      mount.remove(); return;
    }
    var letter = $("finalLetter");
    letter.classList.add("has-mini-diary");
    mount.hidden = false;
    mount.className = D.position === "letter-corner" ? "diary-dock" : "diary-dock diary-dock-inline";
    var trigger = el("button", {
      class: "diary-sticker", type: "button",
      "aria-label": "Open our mini photo diary", "aria-haspopup": "dialog",
      onclick: function () { openDiary(D); }
    }, [
      el("span", { class: "diary-sticker-left", "aria-hidden": "true" }, [
        diaryPhoto(D.pages[0].photo, "")
      ]),
      el("span", { class: "diary-sticker-right", "aria-hidden": "true" }),
      diaryRings()
    ]);
    mount.appendChild(trigger);
    if (D.showTitle) mount.appendChild(el("span", { class: "diary-label", text: "Our Mini Diary" }));
  }
  function openDiary(D) {
    var index = 0, turning = false, alive = true;
    var left = el("button", { class: "diary-page diary-left", type: "button", "aria-label": "Previous memory" });
    var right = el("button", { class: "diary-page diary-right", type: "button", "aria-label": "Next memory" });
    var announcement = el("span", { class: "diary-sr-only", role: "status", "aria-live": "polite" });
    var spread = el("div", { class: "diary-spread" }, [left, right, diaryRings()]);
    var book = el("div", { class: "diary-book" }, [
      el("h2", { class: D.showTitle ? "diary-heading" : "diary-sr-only", text: "Our Mini Diary" }),
      spread,
      el("p", { class: "diary-instructions", text: "Tap the left page to go back · right page to turn forward" }),
      announcement
    ]);
    function render() {
      var entry = D.pages[index];
      left.replaceChildren(el("span", { class: "diary-polaroid" }, [
        el("span", { class: "diary-tape", "aria-hidden": "true" }),
        el("span", { class: "diary-photo" }, [diaryPhoto(entry.photo, entry.caption)]),
        el("span", { class: "diary-date", text: entry.date }),
        el("span", { class: "diary-caption", text: entry.caption })
      ]));
      right.replaceChildren(
        el("span", { class: "diary-polaroid" }, [
          el("span", { class: "diary-tape", "aria-hidden": "true" }),
          el("span", { class: "diary-photo" }, [diaryPhoto(entry.photo2 || entry.photo, entry.caption)])
        ]),
        el("span", { class: "diary-page-number", text: (index + 1) + " / " + D.pages.length })
      );
      announcement.textContent = "Memory " + (index + 1) + " of " + D.pages.length + ": " + entry.date + ". " + entry.caption;
    }
    function turn(direction) {
      if (turning || !alive) return;
      turning = true;
      var page = direction > 0 ? right : left;
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function update() {
        if (!alive) return;
        index = (index + direction + D.pages.length) % D.pages.length;
        render();
        if (!page.animate || reduced) { turning = false; return; }
        page.animate([
          { opacity: 0.35, transform: "perspective(1000px) rotateY(" + (-direction * 16) + "deg)" },
          { opacity: 1, transform: "perspective(1000px) rotateY(0deg)" }
        ], { duration: 280, easing: "cubic-bezier(.22,1,.36,1)" })
          .finished.then(function () { turning = false; }).catch(function () { turning = false; });
      }
      if (!page.animate || reduced) { update(); return; }
      page.animate([
        { opacity: 1, transform: "perspective(1000px) rotateY(0deg)" },
        { opacity: 0.35, transform: "perspective(1000px) rotateY(" + (direction * 28) + "deg)" }
      ], { duration: 180, easing: "ease-in" }).finished.then(update).catch(function () { turning = false; });
    }
    function keys(e) {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault(); turn(e.key === "ArrowRight" ? 1 : -1);
      }
    }
    left.addEventListener("click", function () { turn(-1); });
    right.addEventListener("click", function () { turn(1); });
    render();
    openModal(book, "diary-modal", function () {
      alive = false; document.removeEventListener("keydown", keys);
    });
    document.addEventListener("keydown", keys);
  }

  /* ------------------------------------------------------------ Scrapbook stickers */
  var STRAWBERRY =
    '<svg viewBox="0 0 40 44" aria-hidden="true"><path d="M20 12c-9-3-16 2-14 12 2 9 9 18 14 18s12-9 14-18c2-10-5-15-14-12Z" fill="#e8456f"/>' +
    '<g fill="#fff3b0"><circle cx="13" cy="22" r="1.3"/><circle cx="20" cy="26" r="1.3"/><circle cx="27" cy="22" r="1.3"/><circle cx="16" cy="32" r="1.3"/><circle cx="24" cy="32" r="1.3"/></g>' +
    '<path d="M20 12c-4-1-8-4-9-8 5 0 7 3 9 5 2-2 4-5 9-5-1 4-5 7-9 8Z" fill="#5fa86f"/></svg>';
  function stickerArt(body) {
    return '<svg viewBox="0 0 40 44" aria-hidden="true" fill="none" stroke="#78394f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + body + '</svg>';
  }
  var TIMELINE_STICKERS = {
    strawberry: STRAWBERRY,
    coffee: stickerArt(
      '<path d="M12 14c-5-4 4-6 0-10m8 9c-5-4 4-6 0-10" stroke="#b27859"/>' +
      '<ellipse cx="19" cy="35" rx="16" ry="4.5" fill="#fbd1df"/>' +
      '<path d="M29 19h3a5 5 0 0 1 0 10h-5" fill="#fff3ec"/>' +
      '<path d="M6 17h24v8a12 12 0 0 1-24 0Z" fill="#efa4bd"/>' +
      '<ellipse cx="18" cy="17" rx="12" ry="3.4" fill="#a86b52"/>' +
      '<path d="M18 31s-5-2.5-5-5a2.5 2.5 0 0 1 5-1 2.5 2.5 0 0 1 5 1c0 2.5-5 5-5 5Z" fill="#fff1f5" stroke="none"/>'
    ),
    phone: stickerArt(
      '<rect x="8" y="4" width="24" height="36" rx="5" fill="#ed94b4"/>' +
      '<rect x="11" y="8" width="18" height="26" rx="2" fill="#fff1f6" stroke="none"/>' +
      '<path d="M17 6h6m-5 31h4" />' +
      '<path d="M14 15h12v9h-6l-4 3v-3h-2Z" fill="#f6bed2"/>' +
      '<path d="M17 19h.2m2.8 0h.2m2.8 0h.2"/>'
    ),
    stethoscope: stickerArt(
      '<path d="M9 7H6v10a8 8 0 0 0 16 0V7h-3" stroke="#748d85" stroke-width="2.5"/>' +
      '<path d="M14 25v4a8 8 0 0 0 16 0v-6" stroke="#bc4774" stroke-width="2.8"/>' +
      '<rect x="7" y="4" width="5" height="6" rx="2" fill="#f2a5bd"/><rect x="16" y="4" width="5" height="6" rx="2" fill="#f2a5bd"/>' +
      '<circle cx="30" cy="19" r="5" fill="#f7b8cd"/><circle cx="30" cy="19" r="2" fill="#fff1f6" stroke="none"/>'
    ),
    sneaker: stickerArt(
      '<path d="M5 30V18l7-3 5 6 7-2 5 7 5 2c3 1 4 3 3 6H5Z" fill="#ed94b4"/>' +
      '<path d="M5 32h32v3a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3Z" fill="#fff4ed"/>' +
      '<path d="m20 24 5-2m-2 5 5-2m-17 0c0-2 2-2 3-.5 1-1.5 3-1.5 3 .5 0 2-3 4-3 4s-3-2-3-4Z"/>' +
      '<path d="m27 11 3 1 2-3 1 4 3 1-3 2-1 3-2-3-3-1 2-2Z" fill="#f5cd83" stroke="none"/>'
    )
  };

  /* ------------------------------------------------------------ Lotso hugging bear */
  var LOTSO_SVG =
    '<svg viewBox="-8 -14 236 260" aria-hidden="true">' +
    '<g class="l-plush">' +
      '<g class="l-arm-idle l-arm-idle-l"><g class="l-arm l-arm-l"><rect x="14" y="96" width="50" height="104" rx="25" transform="rotate(26 39 148)" fill="#e9709a"/><ellipse cx="24" cy="106" rx="19" ry="16" fill="#f7c9d9" transform="rotate(26 24 106)"/></g></g>' +
      '<g class="l-arm-idle l-arm-idle-r"><g class="l-arm l-arm-r"><rect x="156" y="96" width="50" height="104" rx="25" transform="rotate(-26 181 148)" fill="#e9709a"/><ellipse cx="196" cy="106" rx="19" ry="16" fill="#f7c9d9" transform="rotate(-26 196 106)"/></g></g>' +
      '<ellipse cx="78" cy="214" rx="30" ry="20" fill="#e9709a"/><ellipse cx="142" cy="214" rx="30" ry="20" fill="#e9709a"/>' +
      '<ellipse cx="78" cy="218" rx="15" ry="9" fill="#f7c9d9"/><ellipse cx="142" cy="218" rx="15" ry="9" fill="#f7c9d9"/>' +
      '<ellipse cx="110" cy="154" rx="62" ry="64" fill="#ee7ca4"/>' +
      '<ellipse cx="110" cy="164" rx="38" ry="44" fill="#f9d3e0"/>' +
      '<g class="l-head">' +
        '<g class="l-ear l-ear-l"><circle cx="62" cy="52" r="24" fill="#ee7ca4"/><circle cx="62" cy="54" r="12" fill="#f7c9d9"/></g>' +
        '<g class="l-ear l-ear-r"><circle cx="158" cy="52" r="24" fill="#ee7ca4"/><circle cx="158" cy="54" r="12" fill="#f7c9d9"/></g>' +
        '<ellipse cx="110" cy="84" rx="62" ry="54" fill="#ee7ca4"/>' +
        '<ellipse cx="110" cy="102" rx="32" ry="25" fill="#f9d3e0"/>' +
        '<ellipse cx="110" cy="90" rx="13" ry="9.5" fill="#6b3a55"/><ellipse cx="106" cy="87" rx="4" ry="2.5" fill="#fff" opacity=".55"/>' +
        '<path d="M110 99v7" stroke="#6b3a55" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<path class="l-mouth-idle" d="M110 106c-5 5-12 4-14 0M110 106c5 5 12 4 14 0" stroke="#6b3a55" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
        '<g class="l-eyes"><g class="l-eyes-blink"><circle cx="80" cy="74" r="6.5" fill="#3b2230"/><circle cx="140" cy="74" r="6.5" fill="#3b2230"/><circle cx="82" cy="72" r="2" fill="#fff"/><circle cx="142" cy="72" r="2" fill="#fff"/></g></g>' +
        '<g class="l-happy">' +
          '<path d="M71 76q9-11 18 0M131 76q9-11 18 0" fill="none" stroke="#6b3a55" stroke-width="3.1" stroke-linecap="round"/>' +
          '<path d="M95 106q15 17 30 0Z" fill="#6b3a55"/>' +
          '<path d="M102 113q8-5 16 0" fill="#f29ab8"/>' +
        '</g>' +
        '<path class="l-brows" d="M68 58q12-9 24-2M128 56q12-7 24 2" stroke="#b84268" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
        '<g class="l-blush"><ellipse cx="66" cy="96" rx="9" ry="5.5" fill="#f59ab8" opacity=".7"/><ellipse cx="154" cy="96" rx="9" ry="5.5" fill="#f59ab8" opacity=".7"/></g>' +
      '</g>' +
      '<g transform="translate(138 150) rotate(12) scale(.62)"><path d="M20 12c-9-3-16 2-14 12 2 9 9 18 14 18s12-9 14-18c2-10-5-15-14-12Z" fill="#e8456f"/><path d="M20 12c-4-1-8-4-9-8 5 0 7 3 9 5 2-2 4-5 9-5-1 4-5 7-9 8Z" fill="#5fa86f"/></g>' +
    '</g>' +
    '</svg>';
  function buildLotso() {
    var L = C.lotso; if (!L) { $("lotsoRow").hidden = true; return; }
    $("lotsoCaption").textContent = L.caption; $("lotsoHint").textContent = L.hint;
    var art = $("lotsoArt");
    // Keep the original inline geometry for CSS-controlled arm hugs, including
    // file:// use. The identical artwork is also saved as the local SVG asset.
    if (L.stickerImage && L.stickerImage !== "./assets/photos/lotso-bear.svg") {
      var bearImage = el("img", { src: L.stickerImage, alt: "", decoding: "async" });
      bearImage.addEventListener("error", function () {
        art.innerHTML = ""; art.appendChild(svg(LOTSO_SVG));
      }, { once: true });
      art.appendChild(bearImage);
    } else art.appendChild(svg(LOTSO_SVG));
    var btn = $("lotso"), bubble = $("lotsoBubble"), i = 0, hugTimer = null, hopTimer = null;
    var holdMs = typeof L.hugHoldMs === "number" ? L.hugHoldMs : 2800;
    function heart(n) {
      for (var k = 0; k < n; k++) {
        var h = svg(k % 2 ? ICON.heart : STRAWBERRY, "lotso-float");
        h.style.left = 20 + Math.random() * 60 + "%"; h.style.setProperty("--dx", (Math.random() * 90 - 45) + "px");
        h.style.animationDelay = k * 90 + "ms"; h.style.animationDuration = 1400 + Math.random() * 700 + "ms";
        btn.appendChild(h); (function (n) { setTimeout(function () { n.remove(); }, 2400); })(h);
      }
    }
    btn.addEventListener("click", function () {
      btn.classList.add("hug");
      btn.classList.remove("hug-hop"); void btn.offsetWidth; btn.classList.add("hug-hop");
      clearTimeout(hopTimer);
      hopTimer = setTimeout(function () { btn.classList.remove("hug-hop"); }, 520);
      clearTimeout(hugTimer);
      hugTimer = setTimeout(function () { btn.classList.remove("hug"); }, holdMs);
      bubble.hidden = false; bubble.textContent = L.lines[i % L.lines.length]; i++;
      bubble.classList.remove("pop"); void bubble.offsetWidth; bubble.classList.add("pop");
      heart(7); chime();
    });
  }

  function observe() {
    var items = document.querySelectorAll(".reveal-on:not(.in)");
    if (!("IntersectionObserver" in window)) { items.forEach(function (n) { n.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    items.forEach(function (n) { io.observe(n); });
  }

  /* ------------------------------------------------------------ Footer actions */
  var shortcutBear = svg(
    '<svg viewBox="0 0 80 80" aria-hidden="true" fill="none">' +
      '<ellipse cx="40" cy="70" rx="22" ry="4" fill="#eeb4c8"/>' +
      '<g fill="#d66b95" stroke="#984264" stroke-width="1.4">' +
        '<ellipse cx="40" cy="55" rx="20" ry="16"/><ellipse cx="27" cy="65" rx="10" ry="6"/><ellipse cx="53" cy="65" rx="10" ry="6"/>' +
        '<circle cx="22" cy="23" r="9"/><circle cx="58" cy="23" r="9"/>' +
      '</g>' +
      '<g fill="#ffd7e5"><circle cx="22" cy="23" r="5"/><circle cx="58" cy="23" r="5"/></g>' +
      '<ellipse cx="40" cy="34" rx="24" ry="20" fill="#ec8db1" stroke="#984264" stroke-width="1.4"/>' +
      '<ellipse cx="40" cy="41" rx="14" ry="10" fill="#ffdee9"/>' +
      '<g fill="#f36e9b"><ellipse cx="23" cy="38" rx="4" ry="2.4"/><ellipse cx="57" cy="38" rx="4" ry="2.4"/></g>' +
      '<path d="M26 26q4-3 8-1m12 0q4-2 8 1" stroke="#984264" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse cx="40" cy="37" rx="5.3" ry="3.6" fill="#62354d"/>' +
      '<path d="M38 36q1-1 3-.6" stroke="#fff5f8" stroke-width="1.1" stroke-linecap="round"/>' +
      '<g class="assist-bear-calm"><circle cx="30" cy="31" r="2.4" fill="#432437"/><circle cx="50" cy="31" r="2.4" fill="#432437"/>' +
        '<path d="M40 40v3m-5 1q3 3 5-1 2 4 5 1" stroke="#62354d" stroke-width="1.4" stroke-linecap="round"/></g>' +
      '<g class="assist-bear-happy"><path d="M26 33q4-6 8 0m12 0q4-6 8 0" stroke="#432437" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M34 42q6 3 12 0-1 7-6 7t-6-7Z" fill="#62354d"/><path d="M37 47q3-2 6 0" stroke="#ed91ad" stroke-linecap="round"/></g>' +
      '<path d="M40 68S25 60 25 53c0-8 10-10 15-3 5-7 15-5 15 3 0 7-15 15-15 15Z" fill="#dd4276" stroke="#9b3659" stroke-width="1.4"/>' +
      '<path d="M30 53q1-3 4-3" stroke="#ffd1e0" stroke-width="2" stroke-linecap="round"/>' +
      '<g fill="#f6a8c5" stroke="#984264" stroke-width="1.4"><ellipse cx="26" cy="56" rx="5.6" ry="4.4" transform="rotate(25 26 56)"/><ellipse cx="54" cy="56" rx="5.6" ry="4.4" transform="rotate(-25 54 56)"/></g>' +
    '</svg>', "assist-bear"
  );
  var assistTrigger = el("button", {
    class: "assist-trigger", type: "button", "aria-label": "Birthday shortcuts",
    "aria-controls": "birthdayShortcuts", "aria-expanded": "false"
  }, [shortcutBear]);
  var assistPanel = el("div", { id: "birthdayShortcuts", class: "assist-panel", role: "group", "aria-label": "Birthday shortcuts", inert: "" }, [
    el("strong", { class: "assist-title", text: "Birthday shortcuts" })
  ]);
  var assistDock = el("div", { class: "assist-dock" }, [assistPanel, assistTrigger]);
  var footerActions = $("relight").parentElement;
  [$("relight"), $("relock"), $("resetAll")].forEach(function (action) {
    action.className = "assist-action";
    assistPanel.appendChild(action);
  });
  if (!footerActions.children.length) footerActions.hidden = true;
  mainEl.appendChild(assistDock);
  function setAssist(open, restoreFocus) {
    assistTrigger.setAttribute("aria-expanded", String(open));
    assistPanel.inert = !open;
    assistDock.classList.toggle("assist-open", open);
    if (open) $("relight").focus({ preventScroll: true });
    else if (restoreFocus) assistTrigger.focus({ preventScroll: true });
  }
  assistTrigger.addEventListener("click", function () { setAssist(assistPanel.inert, true); });
  document.addEventListener("click", function (event) {
    if (!assistPanel.inert && !assistDock.contains(event.target)) {
      setAssist(false, assistPanel.contains(document.activeElement));
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !event.defaultPrevented && !assistPanel.inert) {
      event.preventDefault();
      setAssist(false, true);
    }
  });
  $("relight").addEventListener("click", function () {
    if (changingPage) return;
    setAssist(false, true);
    Music.pause(); toCandles();
  });
  $("relock").addEventListener("click", function () {
    if (changingPage) return;
    setAssist(false, true);
    Music.pause(); Music.hide(); stopMic();
    pin = ""; renderDots(); locked = true; $("lockMsg").textContent = ""; $("lockCard").classList.remove("opening");
    $("lockIcon").innerHTML = ""; $("lockIcon").appendChild(svg(ICON.lock));
    transitionPage(mainEl, lockEl);
  });
  $("resetAll").addEventListener("click", function () { store.clear(); location.reload(); });

  buildHero(); buildTimeline(); buildEnvelopes(); buildFinal(); buildLotso(); buildMiniDiary();
  if (!pinGateEnabled) {
    locked = false;
    lockEl.hidden = true;
    if (candleGateEnabled) {
      prepareCandles();
      candlesEl.hidden = false;
      document.body.classList.add("locked");
    } else {
      candlesEl.hidden = true;
      mainEl.hidden = false;
      document.body.classList.remove("locked");
      Music.show();
      observe();
      window.dispatchEvent(new Event("resize"));
    }
  }
  document.title = "A Special Delivery for December 16";
})();
