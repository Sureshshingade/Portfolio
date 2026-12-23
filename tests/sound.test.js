import test from "node:test";
import assert from "node:assert/strict";
import { setImmediate } from "node:timers/promises";

function mockWindow(AudioContext, Audio) {
  const storage = new Map();
  return {
    AudioContext, Audio,
    localStorage: {
      getItem: (key) => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  };
}

function mockAudio() {
  const contexts = [];
  const tracks = [];
  const param = () => ({
    value: 0, events: [],
    setValueAtTime(value, time) { this.value = value; this.events.push(["set", value, time]); },
    exponentialRampToValueAtTime(value, time) { this.events.push(["exp", value, time]); },
    linearRampToValueAtTime(value, time) { this.events.push(["linear", value, time]); },
    cancelScheduledValues() {},
  });
  class Media {
    paused = true;
    constructor(url) { this.url = url; tracks.push(this); }
    play() { this.paused = false; return Promise.resolve(); }
    pause() { this.paused = true; }
    removeAttribute() {}
    load() {}
  }
  class AudioContext {
    state = "running";
    currentTime = 0;
    destination = {};
    gains = [];
    constructor() { contexts.push(this); }
    createGain() {
      const node = { gain: param(), connect() {}, disconnect() {} };
      this.gains.push(node);
      return node;
    }
    createMediaElementSource(element) {
      this.mediaElement = element;
      return { connect() {}, disconnect() {} };
    }
    createOscillator() {
      return { frequency: param(), connect() {}, disconnect() {}, start() {}, stop() {} };
    }
    close() { this.state = "closed"; return Promise.resolve(); }
  }
  return { AudioContext, Media, contexts, tracks };
}

test("blocked audio never throws or rejects", async () => {
  const original = globalThis.window;
  try {
    globalThis.window = mockWindow(class { constructor() { throw new Error("blocked"); } });
    const sound = await import("../src/portfolio/sound.js?blocked");
    sound.startAmbientMusic();
    sound.setAmbientPaused(false);
    assert.doesNotThrow(() => sound.unlockAndPlayLaunch());
    assert.doesNotThrow(() => sound.playUiClick());
    await setImmediate();
    sound.disposeAudio();
  } finally { globalThis.window = original; }
});

test("the supplied track follows launch, pause, mute and volume", async (t) => {
  const original = globalThis.window;
  const { AudioContext, Media, contexts, tracks } = mockAudio();
  try {
    globalThis.window = mockWindow(AudioContext, Media);
    const sound = await import("../src/portfolio/sound.js?media");
    t.mock.timers.enable({ apis: ["setTimeout"] });
    assert.equal(tracks.length, 0);
    sound.unlockAndPlayLaunch();
    sound.setAmbientPaused(false);
    sound.startAmbientMusic();
    await setImmediate();
    assert.equal(tracks.length, 1);
    assert.equal(tracks[0].url, "/audio/portfolio-ambient.mp3");
    assert.equal(tracks[0].loop, true);
    assert.equal(tracks[0].paused, false);
    sound.setAmbientPaused(true);
    t.mock.timers.tick(140);
    assert.equal(tracks[0].paused, true);
    sound.setAmbientPaused(false);
    await setImmediate();
    assert.equal(tracks[0].paused, false);
    sound.setVolume(0);
    t.mock.timers.tick(140);
    assert.equal(tracks[0].paused, true);
    sound.setSoundEnabled(true);
    await setImmediate();
    assert.equal(tracks[0].paused, false);
    sound.disposeAudio();
    assert.equal(tracks[0].paused, true);
    assert.equal(contexts[0].state, "closed");
  } finally { globalThis.window = original; }
});
