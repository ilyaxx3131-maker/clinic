const sharp = require("sharp");
const path = require("node:path");

// Always start from the final decoded desktop frame to avoid repeated compression.
const dir = path.resolve(__dirname, "../public/videos");
async function prepareHero() {
  const master = path.join(dir, "heroVideo-end.webp");
  const { width, height } = await sharp(master).metadata();
  for (const scale of [1, 2]) {
    const frame = sharp(master);
    if (scale > 1) frame.resize(width * scale, height * scale, { kernel: "lanczos3" });
    await frame
      .sharpen({ sigma: 1.25 * scale, m1: 0, m2: 1.45, x1: 1.5, y2: 6, y3: 7 })
      .webp({ lossless: true, effort: 5 })
      .toFile(path.join(dir, `heroVideo-detail-${scale}x.webp`));
  }
}
prepareHero().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
