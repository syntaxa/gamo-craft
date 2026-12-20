import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Resvg } from '@resvg/resvg-js';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const rootDir = join(scriptDir, '..');

const SOURCE_PNG = join(rootDir, 'public', 'resource-packs', 'cartoon-blocky-v1', 'ui', 'coin_icon_popucoin.png');
const OUT_DIR = join(rootDir, 'public', 'icons');
const MASKABLE_BG = '#eaf6ff';

async function main() {
  const source = (await readFile(SOURCE_PNG)).toString('base64');

  await mkdir(OUT_DIR, { recursive: true });

  async function renderSvg(svg, outName, size) {
    const resvg = new Resvg(svg, {
      fitTo: { mode: 'width', value: size },
      background: 'rgba(0, 0, 0, 0)',
    });
    const png = resvg.render().asPng();
    await writeFile(join(OUT_DIR, outName), png);
    console.log(`OK ${outName} (${size}x${size}, ${(png.length / 1024).toFixed(1)} KB)`);
  }

  function composeIcon(size, contentFraction = 1, background = 'none') {
    const inner = Math.round(size * contentFraction);
    const pad = (size - inner) / 2;
    return [
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`,
      `<rect width="${size}" height="${size}" fill="${background}"/>`,
      `<image x="${pad}" y="${pad}" width="${inner}" height="${inner}" href="data:image/png;base64,${source}"/>`,
      `</svg>`,
    ].join('');
  }

  // Обычные иконки: совпадают с игровым изображением (полупрозрачные углы, как у монеты).
  await renderSvg(composeIcon(192), 'icon-192.png', 192);
  await renderSvg(composeIcon(512), 'icon-512.png', 512);

  // Maskable: монета внутри безопасной зоны на сплошном фоне (Android маскирует края).
  await renderSvg(composeIcon(512, 0.74, MASKABLE_BG), 'icon-maskable-512.png', 512);

  // Apple touch icon: непрозрачная иконка.
  await renderSvg(composeIcon(180, 0.85, MASKABLE_BG), 'apple-touch-icon-180.png', 180);

  console.log('Готово: ' + OUT_DIR);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
