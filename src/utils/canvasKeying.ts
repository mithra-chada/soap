import { clamp } from './math';

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function drawWhiteKeyed(canvas: HTMLCanvasElement, img: HTMLImageElement): void {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const m = Math.max(255 - r, 255 - g, 255 - b);
    const a = clamp((m - 14) / 46, 0, 1);
    if (a <= 0) {
      d[i + 3] = 0;
    } else if (a < 1) {
      d[i] = clamp(255 - (255 - r) / a, 0, 255);
      d[i + 1] = clamp(255 - (255 - g) / a, 0, 255);
      d[i + 2] = clamp(255 - (255 - b) / a, 0, 255);
      d[i + 3] = Math.round(a * 255);
    } else {
      d[i + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);
}

export function drawFunnelKeyed(canvas: HTMLCanvasElement, img: HTMLImageElement): void {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, w, h);
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  let br = 0;
  let bg = 0;
  let bb = 0;
  let cnt = 0;
  const xEnd = Math.min(w, 28);
  const yEnd = Math.min(h, 28);
  for (let y = 4; y < yEnd; y++) {
    for (let x = 4; x < xEnd; x++) {
      const idx = (y * w + x) * 4;
      br += d[idx];
      bg += d[idx + 1];
      bb += d[idx + 2];
      cnt++;
    }
  }
  br /= cnt || 1;
  bg /= cnt || 1;
  bb /= cnt || 1;

  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const dr = r - br;
    const dg = g - bg;
    const db = b - bb;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    let a = clamp((dist - 5) / 70, 0, 1);
    if (a <= 0) {
      d[i + 3] = 0;
    } else {
      a = Math.min(1, a * 1.05 + 0.04);
      d[i] = clamp(br + (r - br) / a, 0, 255);
      d[i + 1] = clamp(bg + (g - bg) / a, 0, 255);
      d[i + 2] = clamp(bb + (b - bb) / a, 0, 255);
      d[i + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(imgData, 0, 0);
}
