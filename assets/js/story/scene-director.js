// ── SCENE DIRECTOR -- V26, v2 additions: safe mode, advance, key ──
// Manages deterministic scene playback for each core screen.
// One scene plays per screen. Scenes are loaded on demand and cancelled on navigation.
// V26 contract: mount (= factory call), play, pause, resume, seek, finish, resize,
//               destroy, renderStatic, renderError, getAccessibleSummary.
// All are optional except play/finish/destroy. SceneDirector calls only what exists.
// V26 states: loading, ready, playing, paused, complete, error.
// On error: call renderError if present, else renderStatic, then reveal data-scene-fallback. Never blank.

var SceneDirector = (function() {
  var _scenes = {};        // registered scene factories: id -> createScene
  var _current = null;     // { sceneId, instance, manifest, state }
  var _mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var _paused = false;

  // v2 safe mode: ?safe=1 or the presenter toggle. Behaves like reduced motion
  // (final states, no animation) and keeps every screen and control.
  var _safe = _readSafe();
  function _readSafe() {
    if (/[?&]safe=1(&|$)/.test(window.location.search)) return true;
    try { return sessionStorage.getItem('nfr_safe_mode') === '1'; } catch (e) { return false; }
  }
  function _isReduced() { return _mq.matches || _safe; }
  if (_safe) document.documentElement.classList.add('safe-mode');

  // v3 pace: calm (the default) plays every animation on the slides at half speed;
  // normal plays them at full speed. ?pace=calm or ?pace=normal in the address wins,
  // then the presenter toggle (C, or the nav button), remembered for the session.
  var CALM_FACTOR = 2;
  var _calm = _readCalm();
  function _readCalm() {
    var m = /[?&]pace=(calm|normal)(&|$)/.exec(window.location.search);
    if (m) return m[1] === 'calm';
    try { return sessionStorage.getItem('nfr_pace') !== 'normal'; } catch (e) { return true; }
  }
  // How much longer each animation takes: 2 at the calm pace, 1 at normal or without motion
  function _timeFactor() { return _calm && !_isReduced() ? CALM_FACTOR : 1; }
  document.documentElement.classList.toggle('pace-calm', _calm);

  // CSS transitions and keyframe animations on the slides follow the pace: each one
  // plays at 1 / factor of its rate, delays included. A slide marked data-pace="normal"
  // (the doorway to the live product) keeps full speed.
  function _rateIn(section) { return section && section.getAttribute('data-pace') === 'normal' ? 1 : 1 / _timeFactor(); }
  function _setRates(list, rate) { list.forEach(function(a) { if (a.playbackRate !== rate) a.playbackRate = rate; }); }
  function _slideOf(t) { return t && t.closest && t.getAnimations ? t.closest('section[data-slide]') : null; }
  function _paceSlide(sec) { if (sec && sec.getAnimations) _setRates(sec.getAnimations({ subtree: true }), _rateIn(sec)); }
  // A new transition: set its rate from the start, delay included
  document.addEventListener('transitionrun', function(e) {
    var sec = _slideOf(e.target);
    if (sec) _setRates(e.target.getAnimations(), _rateIn(sec));
  }, true);
  // A keyframe animation only reports once its delay is over, so the first one to start on
  // a slide brings the whole slide to its rate, siblings still waiting out a delay included
  document.addEventListener('animationstart', function(e) { _paceSlide(_slideOf(e.target)); }, true);
  function _currentSlide() { return typeof sections !== 'undefined' && typeof current !== 'undefined' ? sections[current] : null; }

  // Pause/resume on visibility change (no background animation on inactive tabs)
  document.addEventListener('visibilitychange', function() {
    if (!_current) return;
    if (document.hidden) {
      if (!_paused) { try { _current.instance.pause(); } catch(e) {} }
    } else {
      if (!_paused) { try { _current.instance.resume(); } catch(e) {} }
    }
  });

  function register(sceneId, createFn) {
    _scenes[sceneId] = createFn;
  }

  function _showFallback(container, sceneId) {
    // Reveal pre-rendered data-scene-fallback SVG if present
    var fb = container.querySelector('[data-scene-fallback]');
    if (fb) {
      fb.removeAttribute('hidden');
      fb.style.display = 'block';
      return;
    }
    if (window.location.search.indexOf('debug=1') !== -1) {
      var lbl = document.createElement('div');
      lbl.style.cssText = 'position:absolute;top:4px;right:4px;font-size:11px;'
        + 'color:#ff6b6b;background:rgba(0,0,0,.7);padding:2px 6px;border-radius:3px;z-index:999;';
      lbl.textContent = 'scene-error: ' + sceneId;
      container.appendChild(lbl);
    }
  }

  var _resizeObserver = null;

  // Resize is layout-only: it never pauses the timeline. The first observation is the
  // initial size, which the scene has already laid out for, so it is skipped.
  function _attachResizeObserver(container, instance) {
    if (_resizeObserver) { _resizeObserver.disconnect(); _resizeObserver = null; }
    if (!window.ResizeObserver || !instance.resize) return;
    var debounceTimer = null;
    var initial = true;
    _resizeObserver = new ResizeObserver(function(entries) {
      var entry = entries[0];
      if (!entry) return;
      if (initial) { initial = false; return; }
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(function() {
        if (!_current || _current.instance !== instance) return;
        try {
          instance.resize({ width: entry.contentRect.width, height: entry.contentRect.height });
        } catch(e) {}
      }, 120);
    });
    _resizeObserver.observe(container);
  }

  function _setState(state) {
    if (!_current) return;
    _current.state = state;
  }

  function _injectAccessibleSummary(container, instance) {
    var existing = container.querySelector('.scene-accessible-summary');
    if (existing) existing.remove();
    if (!instance || typeof instance.getAccessibleSummary !== 'function') return;
    var summary;
    try { summary = instance.getAccessibleSummary(); } catch(e) { return; }
    if (!summary) return;
    var div = document.createElement('div');
    div.className = 'scene-accessible-summary';
    div.setAttribute('aria-live', 'polite');
    div.textContent = summary;
    container.appendChild(div);
  }

  function enter(sectionEl, manifestEntry) {
    cancel();
    if (!manifestEntry || !manifestEntry.scene) return;
    var factory = _scenes[manifestEntry.scene];
    var container = sectionEl.querySelector('[data-scene-container]') || sectionEl;
    if (!factory) {
      _showFallback(container, manifestEntry.scene);
      return;
    }
    var instance;
    try {
      instance = factory(container, manifestEntry, _isReduced());
    } catch (e) {
      console.error('[scene:' + manifestEntry.scene + '] init error', e);
      _showFallback(container, manifestEntry.scene);
      if (instance && typeof instance.renderFallback === 'function') {
        try { instance.renderFallback(e); } catch(_) {}
      }
      return;
    }
    _current = { sceneId: manifestEntry.scene, instance: instance, manifest: manifestEntry, state: 'loading' };
    _paused = false;
    var onComplete = function() {
      if (_current && _current.instance === instance) _setState('complete');
    };
    container.removeEventListener('scene:complete', container._sdOnComplete || onComplete);
    container._sdOnComplete = onComplete;
    container.addEventListener('scene:complete', onComplete);
    _attachResizeObserver(container, instance);
    _injectAccessibleSummary(container, instance);
    var readyPromise = document.fonts ? document.fonts.ready : Promise.resolve();
    readyPromise.then(function() {
      if (!_current || _current.instance !== instance) return;
      _setState('ready');
      requestAnimationFrame(function() {
        try {
          if (_isReduced()) {
            _setState('complete');
            instance.finish();
          } else {
            _setState('playing');
            instance.play();
          }
        } catch (e) {
          console.error('[scene:' + manifestEntry.scene + '] play error', e);
          _setState('error');
          if (typeof instance.renderError === 'function') {
            try { instance.renderError(e); } catch(_) {}
          } else if (typeof instance.renderFallback === 'function') {
            try { instance.renderFallback(e); } catch(_) {}
          } else if (typeof instance.renderStatic === 'function') {
            var bounds = container.getBoundingClientRect();
            try { instance.renderStatic(bounds); } catch(_) {}
          }
          _showFallback(container, manifestEntry.scene);
        }
      });
    });
  }

  function cancel() {
    if (_resizeObserver) { _resizeObserver.disconnect(); _resizeObserver = null; }
    if (_current) {
      try { _current.instance.destroy(); } catch(e) {}
      _current = null;
    }
    _paused = false;
  }

  function replay() {
    if (!_current) return;
    _paused = false;
    try {
      _current.instance.reset();
      if (_isReduced()) {
        _current.instance.finish();
        _setState('complete');
      } else {
        _setState('playing');
        _current.instance.play();
      }
    } catch (e) {
      console.warn('SceneDirector: replay error', e);
    }
  }

  function togglePause() {
    if (!_current) return;
    if (_paused) {
      try { _current.instance.resume(); } catch(e) {}
      _paused = false;
    } else {
      try { _current.instance.pause(); } catch(e) {}
      _paused = true;
    }
    return _paused;
  }

  function finish() {
    if (!_current) return;
    try { _current.instance.finish(); } catch(e) {}
    _paused = false;
  }

  function hasScene(id) { return !!_scenes[id]; }

  function getState() { return _current ? _current.state : null; }

  // v2: interactive scenes step through scripted beats. advance() returns true when the
  // scene moved to its next beat, false when it has none left (the caller then moves on).
  function advance() {
    if (!_current || typeof _current.instance.advance !== 'function') return false;
    try { return !!_current.instance.advance(); } catch (e) { console.warn('SceneDirector: advance error', e); return false; }
  }

  // v2: scene-level keys (for example A for the automation trace). True when handled.
  function key(k) {
    if (!_current || typeof _current.instance.key !== 'function') return false;
    try { return !!_current.instance.key(k); } catch (e) { return false; }
  }

  function isReduced() { return _isReduced(); }
  function isSafe() { return _safe; }
  function isCalm() { return _calm; }
  function timeFactor() { return _timeFactor(); }

  // Re-render the current screen, for example in a new mode or at a new pace
  function _reenter() {
    if (!_current) return;
    var sec = document.querySelector('section[data-scene="' + _current.sceneId + '"]');
    var entry = _current.manifest;
    if (sec) enter(sec, entry);
  }

  // Switch the pace and replay the current screen at it
  function setPace(calm) {
    _calm = !!calm;
    try { sessionStorage.setItem('nfr_pace', _calm ? 'calm' : 'normal'); } catch (e) {}
    document.documentElement.classList.toggle('pace-calm', _calm);
    if (!_isReduced()) _reenter();
    // Loops already running on the current slide (a divider, a spinner) take the new rate too
    _paceSlide(_currentSlide());
    return _calm;
  }

  // Switch safe mode and re-render the current screen in its new mode
  function setSafe(on) {
    _safe = !!on;
    try { sessionStorage.setItem('nfr_safe_mode', _safe ? '1' : '0'); } catch (e) {}
    document.documentElement.classList.toggle('safe-mode', _safe);
    _reenter();
    return _safe;
  }

  return {
    register: register, enter: enter, cancel: cancel,
    replay: replay, togglePause: togglePause, finish: finish,
    hasScene: hasScene, getState: getState,
    advance: advance, key: key, isReduced: isReduced, isSafe: isSafe, setSafe: setSafe,
    isCalm: isCalm, timeFactor: timeFactor, setPace: setPace
  };
}());

// ── BASE SCENE HELPER ──
// V26 lifecycle contract: play, pause, resume, seek, finish, resize, destroy,
// renderError, renderStatic, getAccessibleSummary.
// All are optional except play/finish/destroy -- SceneDirector calls only what exists.
// mount() is implicit: the factory call itself is mount. renderError(err) replaces renderFallback.
function createTimeline(steps, opts) {
  // steps: array of { delay: ms, run: function }; opts.pace 'normal' keeps full speed
  // Checkpointed: pause records elapsed time and which steps have run; resume
  // schedules only the remaining steps, offset by the time already played.
  var timers = [];
  var finished = false;
  var _startedAt = 0;   // wall-clock start of the running segment, 0 when not running
  var _elapsed = 0;     // timeline ms played before the running segment
  var _ran = [];        // _ran[i] is true once step i has run
  // The pace this run plays at: each step's delay is stretched by it (2 at the calm pace).
  // Fixed per run, so pause and resume stay consistent; elapsed time is wall-clock.
  function _paceNow() {
    if (opts && opts.pace === 'normal') return 1;
    return (typeof SceneDirector !== 'undefined' && SceneDirector.timeFactor) ? SceneDirector.timeFactor() : 1;
  }
  var _f = _paceNow();

  function _runStep(i) {
    if (finished || _ran[i]) return;
    _ran[i] = true;
    try { steps[i].run(); } catch(e) {}
  }

  function _schedule(fromMs) {
    _startedAt = Date.now();
    steps.forEach(function(step, i) {
      if (_ran[i]) return;
      timers.push(setTimeout(function() { _runStep(i); }, Math.max(0, step.delay * _f - fromMs)));
    });
  }

  function play() {
    reset();
    _f = _paceNow();
    _schedule(0);
  }

  function pause() {
    if (_startedAt) { _elapsed += Date.now() - _startedAt; _startedAt = 0; }
    timers.forEach(clearTimeout);
    timers = [];
  }

  function resume() {
    if (finished || _startedAt) return;
    _schedule(_elapsed);
  }

  function seek(progress) {
    // Run every step up to progress (0-1) synchronously; later steps wait for resume()
    pause();
    var totalDuration = steps.length ? steps[steps.length - 1].delay : 0;
    var targetMs = progress * totalDuration;
    steps.forEach(function(step, i) {
      if (step.delay <= targetMs) _runStep(i);
    });
    _elapsed = targetMs * _f;
  }

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    finished = false;
    _startedAt = 0;
    _elapsed = 0;
    _ran = [];
  }

  function finish() {
    reset();
    steps.forEach(function(step, i) { _runStep(i); });
    finished = true;
  }

  function resize() {
    // Default resize: noop. Scenes that need geometry recalculation override this.
  }

  function renderError() {
    // V26: called on play/init error. Default: finish() to show best available final state.
    try { finish(); } catch(_) {}
  }

  function renderStatic(bounds) {
    // V26: same as finish() by default; scenes override for bounds-aware static rendering.
    finish();
    void bounds;
  }

  function getAccessibleSummary() {
    // V26: return a brief text description of the scene's final state for screen readers.
    return null;
  }

  function destroy() {
    reset();
    finished = true;
  }

  return {
    play: play, pause: pause, resume: resume, seek: seek,
    reset: reset, finish: finish, resize: resize,
    renderError: renderError, renderStatic: renderStatic,
    getAccessibleSummary: getAccessibleSummary, destroy: destroy
  };
}

// ── FADE HELPER ──
// Utility for CSS-transition-based reveals used by scenes
function fadeIn(el, delayMs, durationMs) {
  if (!el) return;
  el.style.opacity = '0';
  el.style.transition = 'opacity ' + (durationMs || 400) + 'ms ease ' + (delayMs || 0) + 'ms';
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      el.style.opacity = '1';
    });
  });
}

function revealSequence(els, startDelay, stagger, duration) {
  els.forEach(function(el, i) {
    fadeIn(el, startDelay + i * stagger, duration);
  });
}

// ── SVG HELPERS ──
function svgEl(tag, attrs) {
  var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  if (attrs) Object.keys(attrs).forEach(function(k) { el.setAttribute(k, attrs[k]); });
  return el;
}

function svgText(content, x, y, cls) {
  var t = svgEl('text', { x: x, y: y, class: cls || '' });
  t.textContent = content;
  return t;
}

function animatePath(pathEl, duration, easing) {
  var len = pathEl.getTotalLength ? pathEl.getTotalLength() : 200;
  pathEl.style.strokeDasharray = len;
  pathEl.style.strokeDashoffset = len;
  pathEl.style.transition = 'stroke-dashoffset ' + (duration || 600) + 'ms ' + (easing || 'ease') + ' 0ms';
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      pathEl.style.strokeDashoffset = '0';
    });
  });
}

// Expose utilities
window.sceneUtils = {
  fadeIn: fadeIn,
  revealSequence: revealSequence,
  svgEl: svgEl,
  svgText: svgText,
  animatePath: animatePath,
  createTimeline: createTimeline
};

// ── STARTUP VALIDATION ──
// Runs after all scene scripts are parsed (DOMContentLoaded fires after inline scripts).
// Logs and marks any missing registrations so they surface before deployment.
document.addEventListener('DOMContentLoaded', function() {
  // Every scene a section declares must be registered. The DOM is the source of truth.
  var REQUIRED_SCENES = Array.prototype.map.call(
    document.querySelectorAll('section[data-scene]'),
    function(sec) { return sec.dataset.scene; }
  );

  var missing = REQUIRED_SCENES.filter(function(id) { return !SceneDirector.hasScene(id); });
  if (missing.length) {
    console.warn('[SceneDirector] Missing scene registrations:', missing.join(', '));
    // Visually flag in development (console only -- no DOM mutation in production)
    missing.forEach(function(id) {
      var sec = document.querySelector('[data-scene="' + id + '"]');
      if (sec) {
        var stage = sec.querySelector('[data-scene-container]');
        if (stage) {
          stage.style.cssText += 'border:2px dashed var(--pink,#F0758A);box-sizing:border-box;';
          var warn = document.createElement('div');
          warn.style.cssText = 'padding:12px;font-family:JetBrains Mono,monospace;font-size:11px;color:var(--pink,#F0758A)';
          warn.textContent = 'Scene not registered: ' + id;
          stage.appendChild(warn);
        }
      }
    });
  }

  // ── Direct-hash rendering ──
  // When the page loads with a hash (e.g. #transformation-implications), the
  // IntersectionObserver fires for the visible section on its first tick.
  // However, if the section is already fully in view AND the browser does not
  // deliver an initial IO callback, we force-enter the scene here.
  var hash = window.location.hash && window.location.hash.slice(1);
  if (hash) {
    setTimeout(function() {
      var sec = document.getElementById(hash);
      if (!sec || !sec.dataset.scene) return;
      if (typeof getManifestEntry === 'function') {
        var entry = getManifestEntry(hash);
        SceneDirector.enter(sec, entry || { scene: sec.dataset.scene, id: hash });
      }
    }, 200);
  }
});
