// Static SVGs and live canvases share their first frame.
export function tideHeight(level: number, u: number, v: number, time: number) {
  const phase = time * (.72 + level * .1);
  const swell = Math.sin(u*7 - v*3.6 + level + phase) * Math.cos(v*3.5 + u*1.3 - phase*.6);
  return 357 - level*97 + (u+v-1)*92 - [10,25,53][level]*swell;
}

// A soft crest at the pointer, followed by a smaller travelling ripple.
// The squared falloff keeps the slope flat at the edge of the interaction.
export function tideDisplacement(dx: number, dy: number, level: number, time: number) {
  const squared = dx*dx + dy*dy;
  if (squared >= 160*160) return 0;
  const falloff = 1 - squared / (160*160);
  const ripple = Math.cos(Math.sqrt(squared) * .05 - time * 3.6 + level*.55);
  return -(15 + 6*level) * falloff**2 * (.67 + .38*ripple);
}

export function tideLayer(level: number) {
  const lines: string[] = [];
  for (let i = 0; i <= 56; i++) {
    const v = i / 56;
    const points = [];
    for (let j = 0; j <= 44; j++) {
      const u = j / 44;
      const x = 260 + (u - v) * 215;
      const y = tideHeight(level,u,v,0);
      points.push(Math.round(x * 10) / 10 + ',' + Math.round(y * 10) / 10);
    }
    lines.push(`<polyline points="${points.join(' ')}" opacity="${(.36 + .64*v).toFixed(2)}"/>`);
  }
  const light = ['#5796d0', '#8eeaff', '#edfbff'][level];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 520">
    <defs><linearGradient id="light" x1="0" y1="0" x2="1" y2=".2">
      <stop stop-color="#346db0"/><stop offset=".34" stop-color="${light}"/>
      <stop offset=".67" stop-color="#479ae5"/><stop offset="1" stop-color="${light}"/>
    </linearGradient></defs>
    <g fill="none" stroke="url(#light)" stroke-width="1.25" stroke-linecap="round">${lines.join('')}</g>
  </svg>`;
}

// A pair of crossing currents with a quieter centre for the contact links.
export function horizon() {
  const lines = Array.from({length: 72}, (_,i) => {
    const t = i / 71;
    const y = Math.round(210 + 160 * t);
    const peak = Math.round(580 * t);
    return `<path d="M-20 ${y} C220 ${peak-180} 310 ${520-peak/2} 700 ${310+44*t} S1160 ${peak-220} 1420 ${370-peak/4}"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 500" preserveAspectRatio="none">
    <defs><linearGradient id="s">
      <stop stop-color="#2085db"/><stop offset=".16" stop-color="#a8efff"/>
      <stop offset=".48" stop-color="#113353"/><stop offset=".8" stop-color="#a0e0ff"/>
      <stop offset="1" stop-color="#368cca"/>
    </linearGradient></defs>
    <g fill="none" stroke="url(#s)" stroke-width=".9">${lines.join('')}</g>
  </svg>`;
}
