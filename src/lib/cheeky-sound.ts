const buttons = document.querySelectorAll<HTMLButtonElement>('[data-game-sound]');
const tracks = ['bgm-meadow', 'sfx-pickup', 'sfx-roll', 'sfx-deliver', 'sfx-win'] as const;
type Track = (typeof tracks)[number];
const buffers = new Map<Track, AudioBuffer>();
let context: AudioContext | undefined;
let music: AudioBufferSourceNode | undefined;
let enabled = false;
let loading = false;
const voices = new Set<AudioBufferSourceNode>();

function blocked() {
  return (
    !enabled ||
    document.hidden ||
    !!document.querySelector('#trailer[open]') ||
    Array.from(document.querySelectorAll('video')).some((v) => !v.paused && !v.muted)
  );
}

const floating = document.querySelector<HTMLElement>('.floating-sound');
const inline = new Set<Element>();
function updateFloating() {
  if (floating) floating.hidden = !enabled || inline.size > 0;
}
const visibility = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.9) inline.add(entry.target);
      else inline.delete(entry.target);
    }
    updateFloating();
  },
  { threshold: 0.9, rootMargin: '-76px 0px 0px 0px' },
);
buttons.forEach((button) => {
  if (!floating?.contains(button)) visibility.observe(button);
});

function mix() {
  if (!context) return;
  if (blocked()) {
    for (const voice of voices) voice.stop();
    voices.clear();
    void context.suspend();
  } else {
    void context.resume();
    if (!music && !loading) play('bgm-meadow');
  }
}

function play(id: Track, rate = 1) {
  const buffer = buffers.get(id);
  if (!context || !buffer || blocked()) return;
  const node = context.createBufferSource();
  const gain = context.createGain();
  node.buffer = buffer;
  node.playbackRate.value = rate;
  if (id === 'bgm-meadow') {
    node.loop = true;
    gain.gain.value = 0.24;
    music = node;
  } else {
    gain.gain.value = 0.42;
    voices.add(node);
    node.onended = () => voices.delete(node);
  }
  node.connect(gain).connect(context.destination);
  node.start();
}

function render() {
  updateFloating();
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', String(enabled));
    button.querySelector('span')!.textContent = (enabled ? button.dataset.off : button.dataset.on) || '';
  });
}

async function toggle() {
  enabled = !enabled;
  render();
  if (!enabled) return mix();
  try {
    const ctx = (context ??= new AudioContext());
    await ctx.resume();
    if (!loading && !music) {
      loading = true;
      await Promise.all(
        tracks.map(async (id) => {
          const response = await fetch('/audio/' + id + '.mp3');
          if (!response.ok) throw Error(id);
          buffers.set(id, await ctx.decodeAudioData(await response.arrayBuffer()));
        }),
      );
      loading = false;
    }
    mix();
  } catch {
    loading = false;
    enabled = false;
    render();
    mix();
  }
}

buttons.forEach((button) => button.addEventListener('click', toggle));
document.addEventListener('visibilitychange', mix);
window.addEventListener('pagehide', () => {
  void context?.suspend();
});
window.addEventListener('pageshow', mix);
const trailer = document.querySelector('#trailer');
trailer?.addEventListener('close', mix);
if (trailer) new MutationObserver(mix).observe(trailer, { attributes: true, attributeFilter: ['open'] });
for (const video of document.querySelectorAll('video')) {
  for (const event of ['play', 'pause', 'volumechange', 'ended']) video.addEventListener(event, mix);
  video.addEventListener('play', () => {
    if (!video.muted)
      for (const other of document.querySelectorAll('video')) {
        if (other !== video && !other.paused) other.pause();
      }
  });
}

export function cue(id: Exclude<Track, 'bgm-meadow'>, rate = 1) {
  if (enabled) play(id, rate);
}
