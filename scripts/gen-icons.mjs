#!/usr/bin/env node
/**
 * Generates the PWA icons as plain PNG files (no image dependencies):
 * a calm teal square with a white "RH" monogram, drawn from a tiny 5x7 font.
 * Run: node scripts/gen-icons.mjs
 */
import { deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'icons');
mkdirSync(outDir, { recursive: true });

// --- PNG encoding -----------------------------------------------------------
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePNG(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // colour type RGBA
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0; // filter: none
    rgba.copy(raw, y * (width * 4 + 1) + 1, y * width * 4, (y + 1) * width * 4);
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

// --- Drawing ----------------------------------------------------------------
const FONT = {
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
};

function drawIcon(size, { maskable = false } = {}) {
  const buf = Buffer.alloc(size * size * 4);
  const teal = [12, 87, 97, 255];
  const white = [255, 255, 255, 255];

  // Background
  for (let i = 0; i < size * size; i++) {
    buf[i * 4] = teal[0];
    buf[i * 4 + 1] = teal[1];
    buf[i * 4 + 2] = teal[2];
    buf[i * 4 + 3] = 253;
  }

  // Monogram "RH" centred (kept inside the maskable safe zone: 40% radius circle)
  const letters = ['R', 'H'];
  const cell = Math.floor(size * (maskable ? 0.075 : 0.1));
  const letterW = 5 * cell;
  const gap = cell;
  const totalW = letterW * 2 + gap;
  const totalH = 7 * cell;
  const x0 = Math.floor((size - totalW) / 2);
  const y0 = Math.floor((size - totalH) / 2);

  const setPx = (x, y) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const idx = (y * size + x) * 4;
    buf[idx] = white[0];
    buf[idx + 1] = white[1];
    buf[idx + 2] = white[2];
    buf[idx + 3] = 255;
  };

  letters.forEach((ch, li) => {
    const glyph = FONT[ch];
    const gx = x0 + li * (letterW + gap);
    for (let row = 0; row < 7; row++) {
      for (let col = 0; col < 5; col++) {
        if (glyph[row][col] === '1') {
          for (let sy = 0; sy < cell; sy++) {
            for (let sx = 0; sx < cell; sx++) {
              setPx(gx + col * cell + sx, y0 + row * cell + sy);
            }
          }
        }
      }
    }
  });

  // Underline accent bar (skip for maskable to keep the safe zone clean)
  if (!maskable) {
    const barH = Math.max(2, Math.floor(size * 0.02));
    const barW = Math.floor(size * 0.44);
    const bx = Math.floor((size - barW) / 2);
    const by = Math.floor(y0 + totalH + size * 0.045);
    for (let y = by; y < by + barH; y++) {
      for (let x = bx; x < bx + barW; x++) setPx(x, y);
    }
  }

  return encodePNG(size, size, buf);
}

writeFileSync(join(outDir, 'icon-192.png'), drawIcon(192));
writeFileSync(join(outDir, 'icon-512.png'), drawIcon(512));
writeFileSync(join(outDir, 'icon-maskable-512.png'), drawIcon(512, { maskable: true }));
console.log('Icons written to public/icons/');
