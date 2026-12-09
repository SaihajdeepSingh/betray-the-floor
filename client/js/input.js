const keyboardKeys = new Set();
const touchKeys = new Set();
const map = { ArrowUp:'up', KeyW:'up', ArrowDown:'down', KeyS:'down', ArrowLeft:'left', KeyA:'left', ArrowRight:'right', KeyD:'right' };
let onInput = () => {};

function snapshot() { return Object.fromEntries([...new Set([...keyboardKeys, ...touchKeys])].map((item) => [item, true])); }
function report() { onInput(snapshot()); }

export function attachInput(onChange) {
  onInput = onChange;
  const update = (event, add) => { const key = map[event.code]; if (!key) return; event.preventDefault(); add ? keyboardKeys.add(key) : keyboardKeys.delete(key); report(); };
  window.addEventListener('keydown', (event) => update(event, true)); window.addEventListener('keyup', (event) => update(event, false)); window.addEventListener('blur', () => { keyboardKeys.clear(); touchKeys.clear(); report(); });
  return snapshot;
}

export function attachTouchControls(root) {
  const release = (button) => { touchKeys.delete(button.dataset.direction); button.classList.remove('is-pressed'); report(); };
  root.querySelectorAll('button[data-direction]').forEach((button) => {
    button.addEventListener('pointerdown', (event) => { event.preventDefault(); button.setPointerCapture?.(event.pointerId); touchKeys.add(button.dataset.direction); button.classList.add('is-pressed'); report(); });
    button.addEventListener('pointerup', () => release(button));
    button.addEventListener('pointercancel', () => release(button));
    button.addEventListener('lostpointercapture', () => release(button));
  });
}

