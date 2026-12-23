export const MUTE_THRESHOLD = 0.02;
const DEFAULT_VOLUME = 0.35;
const OUTPUT_BOOST = 3.375;
const STORAGE_KEY = "blueprint-audio";
let volume = DEFAULT_VOLUME;
let lastVolume = DEFAULT_VOLUME;
let muted = false;
let context = null;
let master = null;
let limiter = null;
let track = null;
let ambientRequested = false;
let ambientPaused = true;
let lastTick = -Infinity;
let masterTarget = null;
const MUSIC_LEVEL = 0.65;
const TRACK_URL = (import.meta.env?.BASE_URL || "/") + "audio/portfolio-ambient.mp3";

const clamp = (value) => Math.min(1, Math.max(0, value));
try {
  const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "null");
  if (saved && Number.isFinite(saved.volume)) {
    volume = clamp(saved.volume);
    lastVolume = Number.isFinite(saved.lastVolume) && saved.lastVolume > MUTE_THRESHOLD
      ? clamp(saved.lastVolume) : volume > MUTE_THRESHOLD ? volume : DEFAULT_VOLUME;
    muted = Boolean(saved.muted) || volume <= MUTE_THRESHOLD;
  } else if (window.localStorage.getItem("blueprint-sound") === "off") {
    muted = true;
    volume = 0;
  }
} catch { /* Storage is optional. */ }

function persist() {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ volume, lastVolume, muted })); } catch { /* Optional storage. */ }
}

function ramp(param, value, seconds = 0.12) {
  try {
    const now = context.currentTime;
    if (param.cancelAndHoldAtTime) param.cancelAndHoldAtTime(now);
    else {
      const current = param.value;
      param.cancelScheduledValues(now);
      param.setValueAtTime(current, now);
    }
    param.linearRampToValueAtTime(value, now + seconds);
  } catch { /* Audio is optional. */ }
}

export function isSoundEnabled() { return !muted; }
export function getVolume() { return volume; }

export function setVolume(nextVolume) {
  try {
    if (!Number.isFinite(nextVolume)) return;
    const next = clamp(nextVolume);
    if (next <= MUTE_THRESHOLD) {
      if (!muted && volume > MUTE_THRESHOLD) lastVolume = volume;
      volume = next;
      muted = true;
    } else {
      volume = next;
      lastVolume = next;
      muted = false;
    }
    persist();
    syncAudio();
  } catch { /* Audio is optional. */ }
}

export function setSoundEnabled(enabled) {
  try {
    if (enabled) {
      muted = false;
      volume = lastVolume > MUTE_THRESHOLD ? lastVolume : DEFAULT_VOLUME;
    } else {
      if (volume > MUTE_THRESHOLD) lastVolume = volume;
      muted = true;
      volume = 0;
    }
    persist();
    syncAudio();
  } catch { /* Audio is optional. */ }
}

function disconnect(node) {
  try { node.disconnect(); } catch { /* Already disconnected. */ }
}

function tone(audio, destination, startHz, endHz, duration, level) {
  try {
    const now = audio.currentTime;
    const oscillator = audio.createOscillator();
    const envelope = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(startHz, now);
    oscillator.frequency.exponentialRampToValueAtTime(endHz, now + duration * 0.85);
    envelope.gain.setValueAtTime(level, now);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(envelope);
    envelope.connect(destination);
    oscillator.onended = () => { disconnect(oscillator); disconnect(envelope); };
    oscillator.start(now);
    oscillator.stop(now + duration);
  } catch { /* Blocked audio must never interrupt navigation. */ }
}

function readyAudio() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return Promise.resolve(null);
    if (!context || context.state === "closed") {
      context = new Audio();
      master = context.createGain();
      masterTarget = muted ? 0 : volume * OUTPUT_BOOST;
      master.gain.setValueAtTime(masterTarget, context.currentTime);
      // Catch peaks when several long music tails overlap at high volume.
      try {
        limiter = context.createDynamicsCompressor();
        limiter.threshold.setValueAtTime(-3, context.currentTime);
        limiter.knee.setValueAtTime(3, context.currentTime);
        limiter.ratio.setValueAtTime(12, context.currentTime);
        limiter.attack.setValueAtTime(0.003, context.currentTime);
        limiter.release.setValueAtTime(0.2, context.currentTime);
        master.connect(limiter);
        limiter.connect(context.destination);
      } catch {
        if (limiter) disconnect(limiter);
        limiter = null;
        master.connect(context.destination);
      }
    }
    const audio = context;
    const ready = audio.state === "running" ? Promise.resolve() : Promise.resolve(audio.resume());
    // Start the media element within the gesture on browsers with strict autoplay rules.
    syncAudio();
    return ready.then(() => {
      if (context !== audio || audio.state !== "running") return null;
      syncAudio();
      return audio;
    }).catch(() => null);
  } catch { return Promise.resolve(null); }
}

function createTrack() {
  let element;
  let source;
  let gain;
  try {
    element = new window.Audio(TRACK_URL);
    element.loop = true;
    element.preload = "auto";
    source = context.createMediaElementSource(element);
    gain = context.createGain();
    gain.gain.setValueAtTime(0, context.currentTime);
    source.connect(gain);
    gain.connect(master);
    return { element, source, gain, active: false, pending: false, pauseTimer: null };
  } catch {
    if (source) disconnect(source);
    if (gain) disconnect(gain);
    if (element) { try { element.pause(); } catch { /* Optional audio. */ } }
    return null;
  }
}

function playTrack(current) {
  if (current.pending || !current.element.paused) return;
  try {
    current.pending = true;
    const result = current.element.play();
    void Promise.resolve(result).then(() => {
      current.pending = false;
      if (!current.active || track !== current) current.element.pause();
    }).catch(() => { current.pending = false; });
  } catch { current.pending = false; }
}

function syncAudio() {
  try {
    if (!context || !master || context.state === "closed") return;
    const target = muted ? 0 : volume * OUTPUT_BOOST;
    if (masterTarget !== target) {
      ramp(master.gain, target);
      masterTarget = target;
    }
    const active = ambientRequested && !ambientPaused && !muted;
    if (active && !track) track = createTrack();
    if (!track) return;
    if (active !== track.active) {
      track.active = active;
      if (track.pauseTimer !== null) {
        clearTimeout(track.pauseTimer);
        track.pauseTimer = null;
      }
      ramp(track.gain.gain, active ? MUSIC_LEVEL : 0, active ? 0.8 : 0.12);
      if (!active) {
        const current = track;
        current.pauseTimer = setTimeout(() => {
          current.pauseTimer = null;
          if (!current.active) current.element.pause();
        }, 140);
      }
    }
    if (active) playTrack(track);
  } catch { /* Audio is optional. */ }
}

export function startAmbientMusic() {
  try { ambientRequested = true; syncAudio(); } catch { /* Audio is optional. */ }
}

export function setAmbientPaused(isPaused) {
  try { ambientPaused = Boolean(isPaused); syncAudio(); } catch { /* Audio is optional. */ }
}

export function stopAmbientMusic() {
  try {
    ambientRequested = false;
    if (track) {
      track.active = false;
      if (track.pauseTimer !== null) clearTimeout(track.pauseTimer);
      track.element.pause();
      track.element.removeAttribute("src");
      track.element.load();
      disconnect(track.source);
      disconnect(track.gain);
      track = null;
    }
  } catch { /* Audio is optional. */ }
}

export function disposeAudio() {
  try {
    stopAmbientMusic();
    ambientPaused = true;
    if (master) disconnect(master);
    if (limiter) disconnect(limiter);
    const audio = context;
    context = null;
    master = null;
    limiter = null;
    masterTarget = null;
    if (audio && audio.state !== "closed") void Promise.resolve(audio.close()).catch(() => {});
  } catch { /* Audio is optional. */ }
}

// Call from a user gesture when restoring an already launched session.
export function unlockAudio() {
  try { if (!muted) void readyAudio().catch(() => {}); } catch { /* Audio is optional. */ }
}

export function unlockAndPlayLaunch() {
  try {
    void readyAudio().then((audio) => {
      if (audio && !muted && master) tone(audio, master, 520, 780, 0.065, 0.055);
    }).catch(() => {});
  } catch { /* Audio is optional. */ }
}

export function playUiClick() {
  try {
    if (muted) return;
    const now = performance.now();
    if (now - lastTick < 80) return;
    lastTick = now;
    void readyAudio().then((audio) => {
      if (audio && !muted && master) tone(audio, master, 1150, 1150, 0.028, 0.03);
    }).catch(() => {});
  } catch { /* Audio is optional. */ }
}
