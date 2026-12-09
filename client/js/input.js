const keys = new Set();
const map = { ArrowUp:'up', KeyW:'up', ArrowDown:'down', KeyS:'down', ArrowLeft:'left', KeyA:'left', ArrowRight:'right', KeyD:'right' };
export function attachInput(onChange) {
  const snapshot = () => Object.fromEntries([...keys].map((item) => [item, true]));
  const update = (event, add) => { const key = map[event.code]; if (!key) return; event.preventDefault(); add ? keys.add(key) : keys.delete(key); onChange(snapshot()); };
  window.addEventListener('keydown', (event) => update(event, true)); window.addEventListener('keyup', (event) => update(event, false)); window.addEventListener('blur', () => { keys.clear(); onChange({}); });
  return snapshot;
}

