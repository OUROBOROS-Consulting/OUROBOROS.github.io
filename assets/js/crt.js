// Carry this file's ?v= cache-buster into the core import, so edits to the core are never served stale.
const { setup, render } = await import(`./crt-core.js${new URL(import.meta.url).search}`);

// Animated CRT treatment for the hero image (WebGPU).
// Hover pushes dispersion, jitter, static, and flicker up. Falls back to the plain <img>.

const MAX_PX = 1600; // cap on canvas width in device pixels

const BASE = {
  mask: 30, maskType: 0, curvature: 40, clipToCurve: true,
  scanlines: 28, aberration: 28, aberrationScheme: 0,
  flicker: 30, noise: 14, rollSpeed: 1, jitter: 3,
  vignette: 45, brightness: 0.2, speed: 0.78,
};
const HOT = { aberration: 60, jitter: 14, noise: 30, flicker: 60 };

async function init(wrap) {
  const img = wrap.querySelector('img');
  if (!img || !navigator.gpu) return;

  await img.decode().catch(() => { });
  if (!img.naturalWidth) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const base = { ...BASE };
  if (reduced) Object.assign(base, { speed: 0, flicker: 0, jitter: 0, rollSpeed: 0, noise: 0 });

  const adapter = await navigator.gpu.requestAdapter();
  if (!adapter) return;
  const device = await adapter.requestDevice();

  const canvas = document.createElement('canvas');
  canvas.className = 'c-hero__fx';
  canvas.setAttribute('aria-hidden', 'true');
  // The canvas is absolutely positioned, so the wrapper must be its containing block.
  if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
  wrap.appendChild(canvas);

  const ctx = canvas.getContext('webgpu');
  ctx.configure({ device, format: navigator.gpu.getPreferredCanvasFormat(), alphaMode: 'premultiplied' });

  const frame = { state: {}, input: null, params: { ...base }, time: 0 };
  setup(device, frame);

  let hot = 0, hotTarget = 0, raf = 0, visible = true;

  const tick = (now) => {
    raf = 0;
    if (!frame.input) return;
    hot += (hotTarget - hot) * 0.12;
    const p = frame.params;
    for (const k in HOT) p[k] = base[k] + (HOT[k] - base[k]) * hot;
    frame.time = now;
    frame.output = ctx.getCurrentTexture();
    render(device, frame);
    start();
  };
  function start() {
    if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(tick);
  }

  // Rebuild the texture to match what the visitor sees (size and cover crop).
  let token = 0;
  async function build() {
    const id = ++token;
    const cs = getComputedStyle(img);
    const wr = wrap.getBoundingClientRect();
    const ir = img.getBoundingClientRect();
    if (!ir.width || !ir.height) return;

    const dpr = Math.min(devicePixelRatio || 1, 2);
    const k = Math.min(1, MAX_PX / (ir.width * dpr));
    const W = Math.max(2, Math.round(ir.width * dpr * k));
    const H = Math.max(2, Math.round(ir.height * dpr * k));
    const px = W / ir.width; // device px per CSS px

    const iw = img.naturalWidth, ih = img.naturalHeight;
    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (cs.objectFit === 'cover') {
      const boxAr = ir.width / ir.height;
      if (iw / ih > boxAr) { sw = ih * boxAr; sx = (iw - sw) / 2; }
      else { sh = iw / boxAr; sy = (ih - sh) / 2; }
    }
    const bmp = await createImageBitmap(img, sx, sy, sw, sh, {
      resizeWidth: W, resizeHeight: H, resizeQuality: 'high',
    });
    if (id !== token) { bmp.close(); return; }

    canvas.width = W;
    canvas.height = H;
    Object.assign(canvas.style, {
      left: `${ir.left - wr.left - wrap.clientLeft}px`,
      top: `${ir.top - wr.top - wrap.clientTop}px`,
      width: `${ir.width}px`,
      height: `${ir.height}px`,
      borderRadius: cs.borderRadius,
      // The texture is read from the raw file, so CSS fades on the <img> must be copied over.
      opacity: cs.opacity,
      filter: cs.filter,
      mixBlendMode: cs.mixBlendMode,
      clipPath: cs.clipPath,
      maskImage: cs.maskImage,
      webkitMaskImage: cs.webkitMaskImage,
      maskSize: cs.maskSize,
      maskPosition: cs.maskPosition,
      maskRepeat: cs.maskRepeat,
    });

    const tex = device.createTexture({
      size: [W, H],
      format: 'rgba8unorm',
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
    });
    // The shader expects premultiplied alpha.
    device.queue.copyExternalImageToTexture({ source: bmp }, { texture: tex, premultipliedAlpha: true }, [W, H]);
    bmp.close();
    if (frame.input) frame.input.destroy();
    frame.input = tex;

    // Sizes are authored in CSS px, then scaled to the canvas.
    base.scanlineSize = 3 * px;
    base.maskPitch = Math.min(12, Math.max(2, 4 * px));
    base.noiseSize = Math.max(1, px);
    Object.assign(frame.params, base);

    img.style.visibility = 'hidden';
    tick(performance.now());
  }

  let timer = 0;
  const rebuild = () => { clearTimeout(timer); timer = setTimeout(build, 120); };
  new ResizeObserver(rebuild).observe(img);
  new ResizeObserver(rebuild).observe(wrap);
  await build();

  if (!reduced) {
    wrap.addEventListener('pointerenter', () => { hotTarget = 1; start(); });
    wrap.addEventListener('pointerleave', () => { hotTarget = 0; start(); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }).observe(wrap);
    document.addEventListener('visibilitychange', start);
  }

  device.lost.then(() => {
    canvas.remove();
    img.style.visibility = '';
  });
}

document.querySelectorAll('.c-hero__image, .c-team__portrait').forEach((wrap) => {
  init(wrap).catch((e) => {
    console.warn('[crt]', e);
    wrap.querySelector('.c-hero__fx')?.remove();
    const img = wrap.querySelector('img');
    if (img) img.style.visibility = '';
  });
});
