// Crop a PNG region (x,y,w,h) and box-downscale by an integer factor: node crop.mjs in.png out.png x y w h [factor]
import fs from 'node:fs';
import { PNG } from 'pngjs';
const [inp, out, x, y, w, h, f = 1] = process.argv.slice(2);
const src = PNG.sync.read(fs.readFileSync(inp));
const X = +x, Y = +y, W = Math.min(+w, src.width - X), H = Math.min(+h, src.height - Y), F = +f;
const o = new PNG({ width: Math.floor(W / F), height: Math.floor(H / F) });
for (let j = 0; j < o.height; j++) for (let i = 0; i < o.width; i++) {
  const acc = [0, 0, 0, 0];
  for (let dj = 0; dj < F; dj++) for (let di = 0; di < F; di++) { const k = ((Y + j * F + dj) * src.width + X + i * F + di) * 4; for (let c = 0; c < 4; c++) acc[c] += src.data[k + c]; }
  const q = (j * o.width + i) * 4; for (let c = 0; c < 4; c++) o.data[q + c] = acc[c] / (F * F);
}
fs.writeFileSync(out, PNG.sync.write(o));
console.log(`${out} ${o.width}x${o.height}`);
