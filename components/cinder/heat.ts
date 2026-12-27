// A short plume of fire, then smoke, on a small canvas behind the plate.
// Scroll and add-to-order controls never wait for the animation.
export function heat(canvas: HTMLCanvasElement, delay: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  const pixels = ctx.createImageData(width, height);
  const grid = Float32Array.from({ length: 256 * 256 }, () => Math.random());
  const noise = (x: number, y: number) => {
    const i = Math.floor(x),
      j = Math.floor(y);
    const offset = (i & 255) + ((j & 255) << 8);
    const dx = x - i,
      dy = y - j;
    const a = dx * dx * (3 - 2 * dx),
      b = dy * dy * (3 - 2 * dy);
    return (
      (grid[offset] * (1 - a) + grid[(offset + 1) & 65535] * a) * (1 - b) +
      (grid[(offset + 256) & 65535] * (1 - a) + grid[(offset + 257) & 65535] * a) * b
    );
  };
  const start = performance.now() + delay;
  let frame = 0,
    last = -100;
  function draw(now: number) {
    const time = (now - start) / 1000;
    if (time >= 2.85) {
      ctx!.clearRect(0, 0, width, height);
      return;
    }
    frame = requestAnimationFrame(draw);
    if (time < 0 || now - last < 32) return;
    last = now;
    const intensity = Math.min(1, time * 3.5, Math.max(0, 1.82 - time * 1.2));
    const smoke = Math.min(1, time * 1.2, 2.85 - time);
    let k = 0;
    for (let j = 0; j < height; j++) {
      const y = 1 - j / height,
        flow = time * 5 - y * 5;
      for (let i = 0; i < width; i++) {
        const x = i / width;
        const wind = noise(x * 7, flow) * 1.4 + noise(x * 17, flow * 2) * 0.35;
        const u = x * 14 + wind;
        const curl = noise(u, flow) * 0.62 + noise(u * 2, flow * 2) * 0.26 + noise(u * 4, flow * 4) * 0.12;
        const edge = (x - 0.5) ** 4 * 17;
        const flame = Math.max(0, (curl * 1.22 + 0.22 - edge) * intensity - y * 1.25);
        const mist = Math.max(0, curl - 0.31 - edge) * smoke * (1 - y);
        const brightness = Math.min(1, flame * 9);
        pixels.data[k++] = 220 + 35 * brightness;
        pixels.data[k++] = 199 * (1 - brightness) + brightness * (32 + 390 * flame);
        pixels.data[k++] = 185 * (1 - brightness) + Math.max(0, flame - 0.36) * 360;
        pixels.data[k++] = (flame * 4 + mist * 0.62) * 255 * Math.min(1, (1 - y) * 6, y * 8);
      }
    }
    ctx!.putImageData(pixels, 0, 0);
  }
  frame = requestAnimationFrame(draw);
  return () => cancelAnimationFrame(frame);
}
