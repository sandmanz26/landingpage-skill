// Resizes a picture to the widths it is shown at and encodes WebP, inside a Playwright page
// (OffscreenCanvas): no image package needed. Used by photos.mjs fit and shadow.mjs page.
// Never enlarges: widths above the picture's own width stop at its width.
export async function toWebp(page, buffer, mime, widths, quality = 0.8) {
  const data = `data:${mime};base64,${Buffer.from(buffer).toString('base64')}`;
  const out = await page.evaluate(async ({ data, widths, quality }) => {
    const bmp = await createImageBitmap(await (await fetch(data)).blob());
    const res = [];
    for (const w0 of widths) {
      const w = Math.min(w0, bmp.width);
      const h = Math.round((bmp.height * w) / bmp.width);
      const c = new OffscreenCanvas(w, h);
      c.getContext('2d').drawImage(bmp, 0, 0, w, h);
      const blob = await c.convertToBlob({ type: 'image/webp', quality });
      const buf = new Uint8Array(await blob.arrayBuffer());
      let bin = '';
      for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      res.push({ w, h, b64: btoa(bin), type: blob.type });
      if (w === bmp.width) break;
    }
    return { natural: [bmp.width, bmp.height], res };
  }, { data, widths: [].concat(widths), quality });
  return { natural: out.natural, res: out.res.map((r) => ({ w: r.w, h: r.h, type: r.type, webp: r.type === 'image/webp', buf: Buffer.from(r.b64, 'base64') })) };
}

// Mime type from a file name.
export const mimeOf = (file) => (/\.png$/i.test(file) ? 'image/png' : /\.webp$/i.test(file) ? 'image/webp' : 'image/jpeg');
