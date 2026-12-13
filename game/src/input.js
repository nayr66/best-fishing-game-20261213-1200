// input.js — keyboard and mouse, one verb: hold, release, hold.
// Hold to charge the cast, release to throw, tap to strike the bite,
// hold to reel against the fish. Panels and gear sit on letter keys
// and clickable chips the renderer lays out.

export function createInput(canvas, hooks) {
  const input = { held: false, pressedAt: 0, mouse: { x: 0, y: 0 } };

  function press() {
    if (input.held) return;
    input.held = true;
    input.pressedAt = performance.now();
    hooks.onPress();
  }
  function release() {
    if (!input.held) return;
    input.held = false;
    hooks.onRelease();
  }

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') { e.preventDefault(); press(); }
    else if (!e.repeat) hooks.onKey(e.code);
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space') release();
  });
  canvas.addEventListener('mousedown', (e) => {
    const rect = canvas.getBoundingClientRect();
    input.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    input.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
    if (!hooks.onClick(input.mouse.x, input.mouse.y)) press();
  });
  window.addEventListener('mouseup', release);
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    input.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
    input.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
  });
  canvas.addEventListener('touchstart', (e) => { e.preventDefault(); press(); }, { passive: false });
  canvas.addEventListener('touchend', (e) => { e.preventDefault(); release(); }, { passive: false });

  return input;
}

// Clickable rectangles the renderer registers each frame.
export class ClickZones {
  constructor() { this.zones = []; }
  clear() { this.zones = []; }
  add(x, y, w, h, action) { this.zones.push({ x, y, w, h, action }); }
  hit(x, y) {
    for (let i = this.zones.length - 1; i >= 0; i--) {
      const z = this.zones[i];
      if (x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h) {
        z.action();
        return true;
      }
    }
    return false;
  }
}
