/* ============================================================================
   PRASANTHINI — MY FAVOURITE STORY
   main.js  ·  nothing here needs editing. All content lives in js/config.js
   ========================================================================== */
(function () {
  'use strict';

  var S = window.STORY || {};
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var pad = function (n) { return n < 10 ? '0' + n : String(n); };

  /* ======================================================= 1 · TIME (Asia/Kolkata)
     Every date on this page is calculated in IST, whatever device she opens it on. */
  var OFF = 330 * 60000;

  function istParts(ms) {
    var d = new Date(ms + OFF);
    return {
      y: d.getUTCFullYear(), mo: d.getUTCMonth(), d: d.getUTCDate(),
      h: d.getUTCHours(), mi: d.getUTCMinutes(), s: d.getUTCSeconds()
    };
  }
  function calendarDiff(fromMs, toMs) {
    var a = istParts(fromMs), b = istParts(toMs);
    var y = b.y - a.y, mo = b.mo - a.mo, d = b.d - a.d,
        h = b.h - a.h, mi = b.mi - a.mi, s = b.s - a.s;
    if (s < 0) { s += 60; mi--; }
    if (mi < 0) { mi += 60; h--; }
    if (h < 0) { h += 24; d--; }
    if (d < 0) { mo--; d += new Date(Date.UTC(b.y, b.mo, 0)).getUTCDate(); }
    if (mo < 0) { mo += 12; y--; }
    return { y: y, mo: mo, d: d, h: h, mi: mi, s: s };
  }
  function countdown(toMs) {
    var ms = Math.max(0, toMs - Date.now());
    var totalS = Math.floor(ms / 1000);
    return {
      d: Math.floor(totalS / 86400),
      h: Math.floor((totalS % 86400) / 3600),
      mi: Math.floor((totalS % 3600) / 60),
      s: totalS % 60,
      done: ms <= 0
    };
  }

  var START_MS = new Date(S.us.start).getTime();
  var BDAY_MS = new Date(S.her.birthday).getTime();

  /* ================================================================= 2 · RENDER */
  function text(id, value) { var el = document.getElementById(id); if (el && value != null) el.textContent = value; }

  function renderIntro() {
    var wrap = $('#introLines');
    if (!wrap) return;
    var lines = S.intro.lines || [];
    wrap.innerHTML = lines.map(function (line, i) {
      return '<p class="intro__line" style="--d:' + (0.5 + i * 1.05) + 's">' + esc(line) + '</p>';
    }).join('');
    text('introName', S.intro.name);
    text('introIdentity', S.intro.identity);
    text('introSub', S.identity.subtitle);
    var btn = $('#openBtn');
    if (btn) btn.querySelector('span').textContent = S.intro.button;
    var hint = $('.intro__hint');
    if (hint) hint.textContent = S.intro.hint;
    var kicker = $('.intro__kicker');
    if (kicker) kicker.textContent = S.intro.kicker;
    document.title = S.her.name + ' — My Favourite Story, My Forever Goddess';
  }

  function renderBeginning() {
    var host = $('#beginText');
    if (host) host.innerHTML = (S.beginning.paragraphs || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');

    var tl = $('#timeline');
    if (tl) {
      tl.innerHTML = (S.beginning.timeline || []).map(function (item) {
        return '<li><p class="timeline__date">' + esc(item.date) + '</p>' +
               '<p class="timeline__label">' + esc(item.label) + '</p>' +
               '<p class="timeline__note">' + esc(item.note) + '</p></li>';
      }).join('');
    }
    text('beginDuration', S.us.durationLine);
    var cap = $('#begin .mini-cap');
    if (cap) cap.textContent = S.beginning.counterLabel;
  }

  function renderPortraits() {
    var host = $('#portraits');
    if (!host) return;
    host.innerHTML = (S.portraits.photos || []).map(function (ph, i) {
      return '<figure class="portrait" data-reveal>' +
        '<div class="portrait__frame">' +
          '<span class="portrait__num">' + pad(i + 1) + '</span>' +
          '<img src="' + esc(ph.src) + '" alt="' + esc(ph.alt || 'A photograph of Prasanthini') + '" loading="lazy" decoding="async">' +
        '</div>' +
        '<figcaption>' +
          '<span class="portrait__cap">' + esc(ph.caption) + '</span>' +
          '<span class="portrait__note">' + esc(ph.note) + '</span>' +
        '</figcaption></figure>';
    }).join('');
    text('herClosing', S.portraits.closing);
  }

  function renderGallery() {
    var strip = $('#strip');
    if (!strip) return;
    var rots = [-2.2, 1.4, -1.1, 0.9, -1.8, 2.1, -0.6, 1.7, -1.5, 0.7, -2, 1.2];
    strip.innerHTML = (S.gallery.memories || []).map(function (m, i) {
      return '<button class="polaroid" type="button" data-i="' + i + '" style="--rot:' + rots[i % rots.length] + 'deg" aria-label="Open photograph ' + (i + 1) + '">' +
        '<span class="polaroid__img"><img src="' + esc(m.src) + '" alt="' + esc(m.caption) + '" loading="lazy" decoding="async"></span>' +
        '<span class="polaroid__cap">' + esc(m.caption) + '</span>' +
        '<span class="polaroid__meta"><span>' + esc(m.date || '') + '</span><span>' + esc(m.place || '') + '</span></span>' +
      '</button>';
    }).join('');
    text('galleryIntro', S.gallery.intro);
    text('galleryQuote', S.gallery.quote);
    text('galleryFinale', S.gallery.finale);
  }

  var ROSE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M12 4.2c2.9 0 5 2 5 4.9s-2.1 4.9-5 4.9-4.1-1.9-4.1-3.9 1.5-3.3 3.3-3.3 2.9 1.3 2.9 2.6-1 2.3-2.2 2.3-1.8-.8-1.8-1.6"/>' +
    '<path d="M12 14v6.2M12 17.2c-2.4 0-4.2-1.6-4.2-3.6M12 18.4c2.4 0 4.2-1.6 4.2-3.6"/></svg>';

  function renderReasons() {
    var host = $('#reasonsGrid');
    if (!host) return;
    host.innerHTML = (S.reasons.items || []).map(function (reason, i) {
      return '<button class="reason" type="button" data-reveal aria-expanded="false" aria-label="Reason ' + (i + 1) + '">' +
        '<span class="reason__inner">' +
          '<span class="reason__face reason__front">' +
            '<span class="reason__index">' + pad(i + 1) + ' / 21</span>' +
            '<span class="reason__eyebrow">reason</span>' +
            '<span class="reason__num">' + (i + 1) + '</span>' +
            '<span class="reason__rule"></span>' +
            '<span class="reason__hint">a reason<br>tap to open</span>' +
            '<span class="reason__rose">' + ROSE_SVG + '</span>' +
          '</span>' +
          '<span class="reason__face reason__back">' +
            '<span class="reason__index">' + pad(i + 1) + '</span>' +
            '<span class="reason__text">' + esc(reason) + '</span>' +
          '</span>' +
        '</span></button>';
    }).join('');
    text('reasonsIntro', S.reasons.intro);
    text('reasonsOutro', S.reasons.outro);
  }

  function renderLetter() {
    text('letterSalutation', S.letter.salutation);
    text('letterClosing', S.letter.closing);
    text('letterSign', S.letter.signature);
    text('letterSigned', S.letter.signed);
    var skip = $('#letterSkip');
    if (skip) skip.textContent = S.letter.skip;
    var body = $('#letterBody');
    if (body) body.innerHTML = (S.letter.paragraphs || []).map(function (p) { return '<p style="display:none"></p>'; }).join('');
  }

  function renderBirthday() {
    text('cakeSub', S.birthday.subtitle);
    text('cakeBig', S.birthday.message);
    text('cakeSmall', S.birthday.message2);
    var btn = $('#wishBtn');
    if (btn) btn.textContent = S.birthday.prompt;
    var relight = $('#relight');
    if (relight) relight.textContent = S.birthday.relight;
  }

  function renderGift() {
    text('giftHint', S.gift.hint);
    var host = $('#giftMsg');
    if (host) host.innerHTML = (S.gift.message || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
  }

  function renderWishes() {
    var host = $('#balloons');
    if (!host) return;
    var colors = [
      ['#a04b60', '#4f1424'], ['#cf97a0', '#8d3a4f'], ['#d3aa6c', '#7a5424'],
      ['#7586ae', '#2b3550'], ['#b87585', '#5b1626'], ['#e0c084', '#8a6630']
    ];
    host.innerHTML = (S.wishes.items || []).map(function (w, i) {
      var c = colors[i % colors.length];
      return '<button class="balloon" type="button" data-i="' + i + '" aria-label="Pop the ' + esc(w.label) + ' balloon" ' +
        'style="--c1:' + c[0] + ';--c2:' + c[1] + ';--d:' + (i * 0.45) + 's;--bob:' + (5.2 + (i % 3) * 0.7) + 's">' +
        '<span class="balloon__label">' + esc(w.label) + '</span></button>';
    }).join('');
    text('wishesIntro', S.wishes.intro);
    text('wishesResolved', S.wishes.resolved);
  }

  function renderVoice() {
    text('voiceLine', S.voice.line);
    text('voiceEmptyTitle', S.voice.emptyTitle);
    text('voiceEmptyNote', S.voice.emptyNote);
    text('voiceFoot', S.voice.footnote);
  }

  function renderFilm() {
    var F = S.film || {};
    var sec = $('#film');
    if (!sec) return;
    if (!F.src) { sec.style.display = 'none'; return; }
    text('filmKicker', F.kicker);
    text('filmTitleLead', F.titleLead);
    text('filmTitleScript', F.titleScript);
    text('filmLede', F.lede);
    text('filmCaption', F.caption);
    text('filmTime', F.duration);
    text('filmPlayLabel', F.playLabel);
    var poster = $('#filmPoster');
    if (poster) {
      if (F.poster) poster.src = F.poster;
      poster.alt = 'A still from our film';
    }
  }

  function renderTime() {
    text('bdayCap', S.counters.birthdayTitle);
    text('relCap', S.counters.relationshipTitle);
    text('bdayNote', S.her.birthdayLabel + ' · ' + S.us.timezone);
    text('relNote', 'since ' + S.us.startLabel.replace(/\s*(\d{4})$/, ' $1') + ' · ' + S.us.timezone);
  }

  function renderFinale() {
    var img = $('#finalePhoto');
    if (img && S.finale.photo) { img.src = S.finale.photo; img.alt = 'Prasanthini'; }
    text('finalLine1', S.finale.lines[0]);
    text('finalLine2', S.finale.lines[1]);
    text('finalBday', S.finale.birthdayLine);
    text('finalForever', S.finale.forever);
    text('finalClosing', S.finale.closing);
    text('finalSignoff', S.finale.signoff + ' ❤');
    var replay = $('#replay');
    if (replay) replay.textContent = S.finale.replay;
    text('footerTagline', S.identity.tagline);
    text('footerCredits', S.credits.line + ' ' + S.credits.for);
    document.documentElement.lang = 'en';
  }

  /* ============================================================= 3 · ATMOSPHERE */
  function initStars() {
    var cv = $('#stars');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = 0, h = 0, stars = [], shooters = [], nextShoot = 2400;
    var raf = null;

    function build() {
      var count = Math.min(200, Math.round((w * h) / 8200));
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          r: Math.random() * 1.25 + 0.25,
          p: Math.random() * Math.PI * 2,
          sp: 0.0004 + Math.random() * 0.0011,
          warm: Math.random() > 0.72
        });
      }
    }
    function resize() {
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var tw = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * s.sp + s.p));
        ctx.beginPath();
        ctx.fillStyle = s.warm
          ? 'rgba(247,226,186,' + (tw * 0.85).toFixed(3) + ')'
          : 'rgba(235,242,255,' + (tw * 0.75).toFixed(3) + ')';
        ctx.arc(s.x, s.y, s.r, 0, 6.2832);
        ctx.fill();
        if (s.r > 1.05) {
          ctx.beginPath();
          ctx.fillStyle = 'rgba(247,226,186,' + (tw * 0.10).toFixed(3) + ')';
          ctx.arc(s.x, s.y, s.r * 4.2, 0, 6.2832);
          ctx.fill();
        }
      }
      if (t > nextShoot) {
        shooters.push({ x: Math.random() * w * 0.7, y: Math.random() * h * 0.35, vx: 2.2 + Math.random() * 1.6, vy: 1 + Math.random() * 0.7, life: 1 });
        nextShoot = t + 7000 + Math.random() * 9000;
      }
      for (var j = shooters.length - 1; j >= 0; j--) {
        var sh = shooters[j];
        sh.x += sh.vx * 3; sh.y += sh.vy * 3; sh.life -= 0.012;
        if (sh.life <= 0 || sh.x > w + 60 || sh.y > h + 60) { shooters.splice(j, 1); continue; }
        var g = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 26, sh.y - sh.vy * 26);
        g.addColorStop(0, 'rgba(255,246,226,' + (0.55 * sh.life).toFixed(2) + ')');
        g.addColorStop(1, 'rgba(255,246,226,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(sh.x, sh.y); ctx.lineTo(sh.x - sh.vx * 26, sh.y - sh.vy * 26); ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (!reduceMotion) raf = requestAnimationFrame(draw);
    document.addEventListener('visibilitychange', function () {
      if (reduceMotion) return;
      if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
      else if (!raf) raf = requestAnimationFrame(draw);
    });
  }

  function initPetals() {
    var host = $('#petals');
    if (!host || reduceMotion) return;
    var count = window.innerWidth < 720 ? 9 : 15;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var p = document.createElement('span');
      p.className = 'petal';
      p.style.cssText =
        '--x:' + (Math.random() * 100).toFixed(2) + 'vw;' +
        '--size:' + (7 + Math.random() * 9).toFixed(1) + 'px;' +
        '--dur:' + (15 + Math.random() * 16).toFixed(1) + 's;' +
        '--delay:' + (-Math.random() * 26).toFixed(1) + 's;' +
        '--drift:' + (Math.random() * 22 - 11).toFixed(1) + 'vw;';
      frag.appendChild(p);
    }
    host.appendChild(frag);
  }

  /* ============================================================== 3b · THE DOOR */
  function initLock() {
    var L = S.lock || {};
    var lock = $('#lock');
    var intro = $('#intro');

    function openDoor() {
      try { sessionStorage.setItem('us-unlocked', '1'); } catch (e) {}
      if (intro) intro.classList.add('is-live');
      lock.classList.add('is-open');
      setTimeout(function () { if (lock.parentNode) lock.parentNode.removeChild(lock); }, 1200);
      var btn = $('#openBtn');
      if (btn) setTimeout(function () { try { btn.focus({ preventScroll: true }); } catch (e) {} }, 900);
    }

    if (!lock) { if (intro) intro.classList.add('is-live'); return; }

    if (!L.enabled) {
      lock.parentNode.removeChild(lock);
      if (intro) intro.classList.add('is-live');
      return;
    }
    try {
      if (sessionStorage.getItem('us-unlocked') === '1') {
        lock.parentNode.removeChild(lock);
        if (intro) intro.classList.add('is-live');
        return;
      }
    } catch (e) {}

    text('lockEyebrow', L.eyebrow);
    text('lockTitle', L.title);
    text('lockSub', L.sub);

    var input = $('#lockInput');
    var form = $('#lockForm');
    var msg = $('#lockMsg');
    var hint = $('#lockHint');
    var card = $('#lockCard');
    if (input && L.placeholder) input.placeholder = L.placeholder;
    if (hint && L.hint) { hint.textContent = L.hint; hint.hidden = false; }

    var isLocal = location.protocol === 'file:' ||
      /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    if (isLocal && !L.hash && L.password === 'CHANGE-ME-BEFORE-DEC-3') {
      var setup = $('#lockSetup');
      if (setup) { setup.textContent = L.setupNote; setup.hidden = false; }
    }

    // phones love to add a capital letter or a space — the word still counts
    function tidy(v) {
      return String(v == null ? '' : v).toLowerCase().replace(/[\s\u200B-\u200D\uFEFF]+/g, '');
    }

    function verify(value) {
      value = tidy(value);
      if (L.hash && window.crypto && window.crypto.subtle && window.TextEncoder) {
        return window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)).then(function (buf) {
          var hex = Array.prototype.map.call(new Uint8Array(buf), function (b) {
            return ('00' + b.toString(16)).slice(-2);
          }).join('');
          return hex === String(L.hash).toLowerCase().trim();
        }).catch(function () { return false; });
      }
      if (L.password) return Promise.resolve(value === tidy(L.password));
      return Promise.resolve(false);
    }

    function fail() {
      if (msg) { msg.textContent = L.wrong; msg.classList.add('is-on'); }
      if (card) {
        card.classList.remove('is-wrong');
        void card.offsetWidth;
        card.classList.add('is-wrong');
      }
      if (input) { input.value = ''; input.focus(); }
    }

    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var value = input ? input.value.trim() : '';
        if (!value) { if (input) input.focus(); return; }
        verify(value).then(function (ok) { if (ok) openDoor(); else fail(); });
      });
    }
    if (input) setTimeout(function () { try { input.focus({ preventScroll: true }); } catch (e) {} }, 450);
  }

  /* ================================================================= 4 · INTRO */
  var started = false;

  function startStory(fromReplay) {
    var intro = $('#intro');
    var story = $('#story');
    if (!intro) return;
    if (fromReplay) intro.classList.add('is-instant');
    intro.classList.add('is-gone');
    document.body.classList.remove('is-locked');
    document.body.classList.remove('is-intro');
    document.body.classList.add('is-started');
    if (story) story.removeAttribute('aria-hidden');
    started = true;
    window.scrollTo(0, 0);
    playMusic(true);
    if (!fromReplay) {
      setTimeout(function () {
        var begin = $('#begin');
        if (begin) begin.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }, 1150);
    }
  }

  function initIntro() {
    document.body.classList.add('is-locked');
    document.body.classList.add('is-intro');
    var story = $('#story');
    if (story) story.setAttribute('aria-hidden', 'true');
    var intro = $('#intro');
    var btn = $('#openBtn');

    if (btn) btn.addEventListener('click', function (e) { e.stopPropagation(); startStory(false); });
    if (intro) {
      intro.addEventListener('click', function () {
        if (!intro.classList.contains('is-instant')) intro.classList.add('is-instant');
      });
    }
    var replay = $('#replay');
    if (replay) {
      replay.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
        setTimeout(function () {
          if (intro) {
            intro.classList.remove('is-gone');
            intro.classList.add('is-instant');
          }
          document.body.classList.add('is-locked');
          document.body.classList.add('is-intro');
          document.body.classList.remove('is-started');
          if (story) story.setAttribute('aria-hidden', 'true');
          started = false;
          pauseMusic();
        }, reduceMotion ? 0 : 500);
      });
    }
  }

  /* ============================================================== 5 · SCROLL UI */
  function initReveal() {
    var items = $$('[data-reveal]');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
    window.__revealObserver = io;
  }

  function initRail() {
    var rail = $('#rail');
    var sections = $$('[data-scene]');
    if (!rail || !sections.length) return;
    rail.innerHTML = sections.map(function (sec) {
      return '<button class="rail__dot" type="button" data-target="' + sec.id + '" aria-label="Go to ' + esc(sec.dataset.label) + '"><span>' + esc(sec.dataset.label) + '</span></button>';
    }).join('');

    function go(id) {
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
    $$('.rail__dot', rail).forEach(function (dot) {
      dot.addEventListener('click', function () { go(dot.dataset.target); });
    });

    var progress = $('#progress');
    var ticking = false;

    function update() {
      var mid = window.innerHeight * 0.42;
      var active = sections[0];
      sections.forEach(function (sec) {
        var r = sec.getBoundingClientRect();
        if (r.top <= mid) active = sec;
      });
      $$('.rail__dot', rail).forEach(function (dot) {
        dot.classList.toggle('is-active', dot.dataset.target === active.id);
      });
      if (progress) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
      }
      ticking = false;
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ============================================================== 6 · COUNTERS */
  function unit(num, label, extraClass) {
    return '<div class="count__unit' + (extraClass ? ' ' + extraClass : '') + '">' +
      '<span class="count__num">' + num + '</span>' +
      '<span class="count__label">' + label + '</span></div>';
  }

  function initCounters() {
    var beginClock = $('#beginClock');
    var bdayRow = $('#bdayRow');
    var relRow = $('#relRow');
    var bdayCap = $('#bdayCap');
    var bdayDone = false;

    function tick() {
      var now = Date.now();
      var rel = calendarDiff(START_MS, now);

      if (beginClock) {
        beginClock.innerHTML =
          unit(rel.y, 'years') + unit(rel.mo, 'months') + unit(rel.d, 'days') +
          unit(pad(rel.h), 'hours') + unit(pad(rel.mi), 'minutes') + unit(pad(rel.s), 'sec');
      }
      if (relRow) {
        relRow.innerHTML =
          unit(rel.y, S.counters.relUnits.years) +
          unit(rel.mo, S.counters.relUnits.months) +
          unit(rel.d, S.counters.relUnits.days) +
          unit(pad(rel.h), S.counters.relUnits.hours) +
          unit(pad(rel.mi), S.counters.relUnits.minutes);
      }
      if (bdayRow) {
        var cd = countdown(BDAY_MS);
        if (cd.done && !bdayDone) {
          bdayDone = true;
          bdayRow.innerHTML = '<p class="count-done">' + esc(S.counters.birthdayDone) + '</p>';
          if (bdayCap) bdayCap.textContent = 'Today is your day';
        } else if (!cd.done) {
          bdayRow.innerHTML =
            unit(cd.d, S.counters.units.days) +
            unit(pad(cd.h), S.counters.units.hours) +
            unit(pad(cd.mi), S.counters.units.minutes) +
            unit(pad(cd.s), S.counters.units.seconds);
        }
      }
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ================================================================= 7 · LETTER */
  function initLetter() {
    var card = $('#letterCard');
    var body = $('#letterBody');
    if (!card || !body) return;
    var paras = $$('p', body);
    var full = S.letter.paragraphs || [];
    var skipBtn = $('#letterSkip');
    var typing = false, done = false, timer = null;

    function finish() {
      clearTimeout(timer);
      done = true;
      typing = false;
      paras.forEach(function (p, i) {
        p.textContent = full[i] || '';
        p.style.display = '';
        p.classList.remove('is-typing');
      });
      card.classList.add('is-done');
      if (skipBtn) skipBtn.textContent = S.letter.replay;
    }

    function typeAll() {
      if (typing || done) return;
      typing = true;
      if (reduceMotion) { finish(); return; }
      var pi = 0, ci = 0;
      (function step() {
        if (pi >= paras.length) { finish(); return; }
        var p = paras[pi];
        var target = full[pi] || '';
        p.style.display = '';
        p.classList.add('is-typing');
        if (ci < target.length) {
          ci++;
          p.textContent = target.slice(0, ci);
          var ch = target.charAt(ci - 1);
          var delay = 13;
          if (ch === '.' || ch === '!' || ch === '?') delay = 240;
          else if (ch === ',' || ch === ';' || ch === ':') delay = 115;
          timer = setTimeout(step, delay);
        } else {
          p.classList.remove('is-typing');
          pi++; ci = 0;
          timer = setTimeout(step, 380);
        }
      })();
    }

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { typeAll(); io.disconnect(); }
        });
      }, { threshold: 0.2 });
      io.observe(card);
    } else { typeAll(); }

    if (skipBtn) {
      skipBtn.addEventListener('click', function () {
        if (!done) { finish(); return; }
        clearTimeout(timer);
        done = false; typing = false;
        paras.forEach(function (p) { p.textContent = ''; p.style.display = 'none'; p.classList.remove('is-typing'); });
        card.classList.remove('is-done');
        skipBtn.textContent = S.letter.skip;
        typeAll();
      });
    }
  }

  /* ================================================================ 8 · GALLERY */
  function initGallery() {
    var strip = $('#strip');
    if (!strip) return;
    var items = S.gallery.memories || [];
    var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
    var index = 0, lastFocus = null;
    var dragDown = false, dragMoved = false, startX = 0, startLeft = 0;

    function openLB(i) {
      if (!lb) return;
      index = (i + items.length) % items.length;
      var m = items[index];
      lbImg.src = m.src;
      lbImg.alt = m.caption || 'A photograph of us';
      lbCap.textContent = m.caption || '';
      lastFocus = document.activeElement;
      lb.hidden = false;
      requestAnimationFrame(function () { lb.classList.add('is-open'); });
      document.body.classList.add('is-locked');
      var closeBtn = $('#lbClose');
      if (closeBtn) closeBtn.focus();
    }
    function closeLB() {
      if (!lb) return;
      lb.classList.remove('is-open');
      document.body.classList.remove('is-locked');
      setTimeout(function () { lb.hidden = true; }, 320);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    strip.addEventListener('click', function (e) {
      var card = e.target.closest('.polaroid');
      if (!card || dragMoved) return;
      openLB(parseInt(card.dataset.i, 10));
    });

    strip.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'touch') return;
      dragDown = true; dragMoved = false;
      startX = e.clientX; startLeft = strip.scrollLeft;
      strip.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragDown) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) dragMoved = true;
      if (dragMoved) strip.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!dragDown) return;
      dragDown = false;
      strip.classList.remove('is-dragging');
      setTimeout(function () { dragMoved = false; }, 60);
    });

    var prev = $('#stripPrev'), next = $('#stripNext');
    function step(dir) {
      var card = strip.querySelector('.polaroid');
      var amount = card ? card.getBoundingClientRect().width + 24 : 280;
      strip.scrollBy({ left: dir * amount, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });

    if (lb) {
      $('#lbClose').addEventListener('click', closeLB);
      $('#lbPrev').addEventListener('click', function () { openLB(index - 1); });
      $('#lbNext').addEventListener('click', function () { openLB(index + 1); });
      lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
      document.addEventListener('keydown', function (e) {
        if (lb.hidden) return;
        if (e.key === 'Escape') closeLB();
        if (e.key === 'ArrowLeft') openLB(index - 1);
        if (e.key === 'ArrowRight') openLB(index + 1);
      });
      var tx = 0;
      lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        var dx = e.changedTouches[0].clientX - tx;
        if (Math.abs(dx) > 55) { if (dx > 0) openLB(index - 1); else openLB(index + 1); }
      }, { passive: true });
    }
  }

  /* ================================================================ 9 · REASONS */
  function initReasons() {
    var cards = $$('.reason');
    var allBtn = $('#revealAll');
    if (!cards.length) return;

    cards.forEach(function (card) {
      card.addEventListener('click', function () {
        var open = card.classList.toggle('is-open');
        card.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open && allBtn) syncBtn();
      });
    });

    function syncBtn() {
      if (!allBtn) return;
      var allOpen = cards.every(function (c) { return c.classList.contains('is-open'); });
      allBtn.textContent = allOpen ? 'Close them again' : 'Turn them all at once';
    }
    if (allBtn) {
      allBtn.addEventListener('click', function () {
        var allOpen = cards.every(function (c) { return c.classList.contains('is-open'); });
        cards.forEach(function (c, i) {
          setTimeout(function () {
            c.classList.toggle('is-open', !allOpen);
            c.setAttribute('aria-expanded', !allOpen ? 'true' : 'false');
          }, reduceMotion ? 0 : i * 55);
        });
        allBtn.textContent = allOpen ? 'Turn them all at once' : 'Close them again';
      });
    }
  }

  /* =============================================================== 10 · CONFETTI */
  var cCanvas = $('#confetti');
  var cCtx = cCanvas ? cCanvas.getContext('2d') : null;
  var cParts = [], cRaf = null, cDpr = Math.min(window.devicePixelRatio || 1, 2);

  function sizeConfetti() {
    if (!cCanvas) return;
    cCanvas.width = Math.round(window.innerWidth * cDpr);
    cCanvas.height = Math.round(window.innerHeight * cDpr);
    cCtx.setTransform(cDpr, 0, 0, cDpr, 0, 0);
  }
  function confettiLoop() {
    if (!cCtx) return;
    cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (var i = cParts.length - 1; i >= 0; i--) {
      var p = cParts[i];
      p.vy += p.g; p.vx *= 0.995; p.vy *= 0.995;
      p.x += p.vx; p.y += p.vy;
      p.rot += p.vr; p.life -= 0.0055;
      if (p.life <= 0 || p.y > window.innerHeight + 60) { cParts.splice(i, 1); continue; }
      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rot);
      cCtx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      cCtx.fillStyle = p.color;
      if (p.shape === 'heart') {
        var s = p.size / 10;
        cCtx.beginPath();
        cCtx.moveTo(0, 3 * s);
        cCtx.bezierCurveTo(-6 * s, -2 * s, -2 * s, -7 * s, 0, -3 * s);
        cCtx.bezierCurveTo(2 * s, -7 * s, 6 * s, -2 * s, 0, 3 * s);
        cCtx.fill();
      } else {
        cCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }
      cCtx.restore();
    }
    if (cParts.length) cRaf = requestAnimationFrame(confettiLoop);
    else { cCtx.clearRect(0, 0, window.innerWidth, window.innerHeight); cRaf = null; }
  }
  function burst(x, y, count, opts) {
    if (!cCtx || reduceMotion) return;
    opts = opts || {};
    var colors = opts.colors || ['#d9b874', '#efd9ac', '#d99aa6', '#f7f1e6', '#8d3a4f'];
    for (var i = 0; i < count; i++) {
      var ang = opts.up ? (-Math.PI / 2) + (Math.random() - 0.5) * 1.9 : Math.random() * Math.PI * 2;
      var sp = (opts.speed || 6) * (0.35 + Math.random());
      cParts.push({
        x: x, y: y,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp - (opts.up ? 4 : 0),
        g: opts.gravity == null ? 0.16 : opts.gravity,
        rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3,
        size: 4 + Math.random() * 7,
        color: colors[(Math.random() * colors.length) | 0],
        shape: (opts.hearts && Math.random() > 0.62) ? 'heart' : 'bar',
        life: 1
      });
    }
    if (cParts.length > 320) cParts = cParts.slice(-320);
    if (!cRaf) cRaf = requestAnimationFrame(confettiLoop);
  }

  function celebrate() {
    var w = window.innerWidth, h = window.innerHeight;
    burst(w * 0.5, h * 0.42, 90, { speed: 9, gravity: 0.14, hearts: true });
    setTimeout(function () { burst(w * 0.14, h * 0.62, 55, { speed: 8, up: true, gravity: 0.13 }); }, 220);
    setTimeout(function () { burst(w * 0.86, h * 0.62, 55, { speed: 8, up: true, gravity: 0.13, hearts: true }); }, 340);
    setTimeout(function () { burst(w * 0.5, h * 0.3, 70, { speed: 7, gravity: 0.1, hearts: true }); }, 620);
  }

  /* =================================================================== 11 · CAKE */
  function initCake() {
    var cake = $('#cake');
    if (!cake) return;
    /* 21 candles in a ring around the top tier, like a little crown of light */
    var holders = $$('.candles', cake);
    holders.forEach(function (holder) {
      var html = '';
      for (var i = 0; i < 21; i++) {
        var front = i < 11;
        var count = front ? 11 : 10;
        var idx = front ? i : i - 11;
        var spread = front ? 7.0 : 6.0;
        var x = 50 + (idx - (count - 1) / 2) * spread;
        var y = front ? 0 : 9;
        var s = front ? '1' : '.88';
        var z = front ? 20 : 10;
        html += '<span class="candle" style="--x:' + x.toFixed(1) + '%;--y:' + y + 'px;--h:34px;--s:' + s + ';z-index:' + z +
          ';--fd:' + (Math.random() * 2.8).toFixed(2) + 's;--sd:' + (Math.random() * 1.6).toFixed(2) + 's">' +
          '<span class="flame"></span></span>';
      }
      holder.innerHTML = html;
    });

    var btn = $('#wishBtn');
    var section = $('#birthday');
    var counter = $('#wishCountdown');
    var relight = $('#relight');
    var busy = false, blown = false;

    if (btn) {
      btn.addEventListener('click', function () {
        if (busy || blown) return;
        busy = true;
        btn.style.opacity = '.45';
        var seq = ['3', '2', '1'];
        var i = 0;
        counter.classList.add('is-on');
        (function step() {
          if (i < seq.length) {
            counter.textContent = seq[i];
            counter.style.transform = 'scale(1.12)';
            setTimeout(function () { counter.style.transform = 'scale(1)'; }, 120);
            i++;
            setTimeout(step, 900);
          } else {
            counter.classList.remove('is-on');
            blow();
          }
        })();
      });
    }

    function blow() {
      cake.classList.add('is-blown');
      blown = true; busy = false;
      if (section) section.classList.add('is-celebrating');
      if (btn) btn.setAttribute('disabled', 'disabled');
      celebrate();
      var msg = $('#cakeMsg');
      if (msg) {
        setTimeout(function () {
          msg.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        }, 950);
      }
    }

    if (relight) {
      relight.addEventListener('click', function () {
        cake.classList.remove('is-blown');
        if (section) section.classList.remove('is-celebrating');
        if (btn) { btn.removeAttribute('disabled'); btn.style.opacity = ''; }
        blown = false; busy = false;
      });
    }
  }

  /* ================================================================= 12 · GIFT */
  function initGift() {
    var box = $('#giftBox');
    var stage = $('#giftStage') || $('.gift-stage');
    if (!box || !stage) return;
    box.addEventListener('click', function () {
      var open = stage.classList.toggle('is-open');
      box.classList.toggle('is-open', open);
      box.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (open) {
        var r = box.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height * 0.35, 34, { speed: 5, gravity: 0.08, colors: ['#efd9ac', '#d9b874', '#f7f1e6'] });
        var note = $('#giftNote');
        if (note) setTimeout(function () { note.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' }); }, 420);
      }
    });
  }

  /* ============================================================== 13 · BALLOONS */
  function initBalloons() {
    var host = $('#balloons');
    if (!host) return;
    var card = $('#wishCard');
    var label = $('#wishLabel');
    var textEl = $('#wishText');
    var resolved = $('#wishesResolved');
    var opened = 0;
    var total = (S.wishes.items || []).length;

    $$('.balloon', host).forEach(function (balloon) {
      balloon.addEventListener('click', function () {
        if (balloon.classList.contains('is-popped')) return;
        balloon.classList.add('is-popped');
        var wish = S.wishes.items[parseInt(balloon.dataset.i, 10)];
        var r = balloon.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, 26, {
          speed: 5.4, gravity: 0.13, hearts: true,
          colors: ['#efd9ac', '#d9b874', '#d99aa6', '#f7f1e6', '#b87585']
        });
        if (label) label.textContent = wish.label;
        if (textEl) textEl.textContent = wish.wish;
        if (card) {
          card.classList.remove('is-new');
          void card.offsetWidth;
          card.classList.add('is-new');
        }
        opened++;
        if (resolved && opened >= total) {
          resolved.hidden = false;
          resolved.classList.add('is-in');
        }
      });
    });
  }

  /* ================================================================= 14 · VOICE */
  function initVoice() {
    var player = $('#voicePlayer');
    var empty = $('#voiceEmpty');
    if (!player) return;

    var audio = new Audio();
    audio.preload = 'metadata';
    var playBtn = $('#voicePlay');
    var wave = $('#voiceWave');
    var timeEl = $('#voiceTime');
    var durEl = $('#voiceDur');
    var fileInput = $('#voiceFile');
    var pickBtn = $('#voicePickBtn');

    var bars = [];
    if (wave) {
      var html = '';
      for (var i = 0; i < 54; i++) {
        var v = 20 + 72 * Math.abs(Math.sin(i * 0.42)) * (0.5 + 0.5 * Math.abs(Math.sin(i * 0.13 + 1.1)));
        html += '<span class="bar" style="--h:' + v.toFixed(0) + '%;--dur:' + (0.9 + (i % 5) * 0.12).toFixed(2) + 's;--d:' + (i * 0.028).toFixed(2) + 's"></span>';
      }
      wave.innerHTML = html;
      bars = $$('.bar', wave);
    }

    function fmt(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      var m = Math.floor(sec / 60);
      var s = Math.floor(sec % 60);
      return m + ':' + pad(s);
    }
    function lightBars(ratio) {
      var upto = Math.round(ratio * bars.length);
      bars.forEach(function (b, i) { b.classList.toggle('is-lit', i < upto); });
    }

    function load(src) {
      audio.src = src;
      player.hidden = false;
      if (empty) empty.hidden = true;
      player.classList.remove('is-playing');
      if (timeEl) timeEl.textContent = '0:00';
      var d = setInterval(function () {
        if (audio.readyState > 0) {
          if (durEl) durEl.textContent = fmt(audio.duration);
          clearInterval(d);
        }
      }, 250);
      setTimeout(function () { clearInterval(d); }, 8000);
    }

    if (S.voice.src) {
      load(S.voice.src);
    } else {
      player.hidden = true;
      if (empty) empty.hidden = false;
    }

    if (playBtn) {
      playBtn.addEventListener('click', function () {
        if (!audio.src) {
          toast('Add a recording first — or use the link below.');
          return;
        }
        if (audio.paused) {
          audio.play().catch(function () { toast('Tap play once more, please.'); });
        } else {
          audio.pause();
        }
      });
    }
    audio.addEventListener('play', function () {
      player.classList.add('is-playing');
      playBtn.setAttribute('aria-label', 'Pause voice message');
      if (music && !music.paused) { music.dataset.pausedByVoice = '1'; music.pause(); }
    });
    audio.addEventListener('pause', function () {
      player.classList.remove('is-playing');
      playBtn.setAttribute('aria-label', 'Play voice message');
      // give the room its music back once she stops listening to the note
      if (music && music.dataset.pausedByVoice === '1' && music.dataset.duckedByFilm !== '1') {
        delete music.dataset.pausedByVoice;
        playMusic(true);
      }
    });
    audio.addEventListener('loadedmetadata', function () { if (durEl) durEl.textContent = fmt(audio.duration); });
    audio.addEventListener('timeupdate', function () {
      if (timeEl) timeEl.textContent = fmt(audio.currentTime);
      if (audio.duration) lightBars(audio.currentTime / audio.duration);
    });
    audio.addEventListener('ended', function () {
      player.classList.remove('is-playing');
      lightBars(0);
      if (timeEl) timeEl.textContent = '0:00';
    });
    audio.addEventListener('error', function () {
      player.hidden = true;
      if (empty) empty.hidden = false;
      toast('That voice note could not be loaded.');
    });

    if (wave) {
      wave.addEventListener('click', function (e) {
        if (!audio.duration) return;
        var r = wave.getBoundingClientRect();
        var ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        audio.currentTime = ratio * audio.duration;
      });
    }
    if (pickBtn && fileInput) {
      pickBtn.addEventListener('click', function () { fileInput.click(); });
      fileInput.addEventListener('change', function () {
        var f = fileInput.files && fileInput.files[0];
        if (!f) return;
        load(URL.createObjectURL(f));
        audio.play().catch(function () {});
      });
    }
  }

  /* ================================================================= 15 · MUSIC */
  var music = $('#music');
  var musicBtn = $('#musicBtn');
  var musicBroken = false;
  var musicWarned = false;

  function setMusicLabel(txt) {
    var el = $('#musicLabel');
    if (el) el.textContent = txt;
  }
  function playMusic(autoplay) {
    if (!music) return;
    if (musicBroken) {
      if (!autoplay && !musicWarned) { toast(S.music.missing); musicWarned = true; }
      return;
    }
    music.volume = 0.55;
    var p = music.play();
    if (p && p.catch) {
      p.catch(function () {
        if (musicBtn) musicBtn.setAttribute('aria-pressed', 'false');
        if (!autoplay) toast('One more tap on the music note, please.');
        else if (!musicWarned) { musicWarned = true; toast('Sound is off — tap the music note, bottom left.'); }
      });
    }
  }
  function pauseMusic() {
    if (music) music.pause();
  }
  /* =============================================================== 17 · THE FILM */
  function initFilm() {
    var F = S.film || {};
    var video = $('#filmVideo');
    var frame = $('#filmFrame');
    var btn = $('#filmPlay');
    if (!video || !frame || !btn || !F.src) return;

    video.src = F.src;

    btn.addEventListener('click', function () {
      frame.classList.add('is-playing');
      video.hidden = false;
      if (music && !music.paused) { music.dataset.duckedByFilm = '1'; music.pause(); }
      var p = video.play();
      if (p && p.catch) {
        p.catch(function () { toast('Tap play once more — the browser is being shy.'); });
      }
    });

    video.addEventListener('play', function () {
      if (music && !music.paused) { music.dataset.duckedByFilm = '1'; music.pause(); }
    });

    video.addEventListener('ended', function () {
      if (music && music.dataset.duckedByFilm === '1') {
        delete music.dataset.duckedByFilm;
        playMusic(true);
      }
    });
  }

  function initMusic() {
    if (!music || !musicBtn) return;
    if (S.music && S.music.src) {
      music.src = S.music.src;
      setMusicLabel(S.music.title);
    } else {
      musicBroken = true;
      setMusicLabel('Add our song');
    }
    music.addEventListener('error', function () {
      musicBroken = true;
      musicBtn.setAttribute('aria-pressed', 'false');
      setMusicLabel('Add our song');
      musicBtn.title = S.music.missing;
    });
    music.addEventListener('play', function () {
      musicBtn.setAttribute('aria-pressed', 'true');
      musicBtn.setAttribute('aria-label', 'Pause the music');
    });
    music.addEventListener('pause', function () {
      musicBtn.setAttribute('aria-pressed', 'false');
      musicBtn.setAttribute('aria-label', 'Play our music');
    });
    musicBtn.addEventListener('click', function () {
      if (music.paused) playMusic(false);
      else pauseMusic();
    });
  }

  /* ================================================================== 16 · MISC */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    if (!el || !msg) return;
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 4600);
  }

  /* ================================================================== 17 · BOOT */
  function init() {
    if (!S || !S.her) {
      document.body.innerHTML = '<p style="padding:40px;color:#fff;font-family:serif">js/config.js did not load.</p>';
      return;
    }
    renderIntro();
    renderBeginning();
    renderPortraits();
    renderGallery();
    renderReasons();
    renderLetter();
    renderBirthday();
    renderGift();
    renderWishes();
    renderVoice();
    renderTime();
    renderFilm();
    renderFinale();

    initStars();
    initPetals();
    initIntro();
    initLock();
    initReveal();
    initRail();
    initCounters();
    initGallery();
    initReasons();
    initLetter();
    initCake();
    initGift();
    initBalloons();
    initVoice();
    initFilm();
    initMusic();

    if (cCanvas) {
      sizeConfetti();
      window.addEventListener('resize', sizeConfetti, { passive: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
