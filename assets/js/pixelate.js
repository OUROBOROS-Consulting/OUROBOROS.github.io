import { setup, render } from './pixelate-core.js';

// Pointer-following pixelation spotlight over the hero image.
// Falls back to the plain <img> when WebGPU is missing or motion is reduced.

const MAX_TEX_WIDTH = 1280;
const BLOCK_PX = 6;          // block size in on-screen CSS px
const RADIUS_ACTIVE = 18;    // % of the longer image side
const EASE = 0.14;

async function init(wrap) {
  const img = wrap.querySelector('img');
  if (!img || !navigator.gpu) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  await img.decode().catch(() => { });
  if (!img.naturalWidth) return;

  const adapter = await navigator.gpu.requestAdapter();
  if (!adapter) return;
  const device = await adapter.requestDevice();

  const scale = Math.min(1, MAX_TEX_WIDTH / img.naturalWidth);
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const bmp = await createImageBitmap(img, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' });

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.className = 'c-hero__fx';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.opacity = '0';
  canvas.style.transition = 'opacity 0.2s';
  wrap.appendChild(canvas);

  const ctx = canvas.getContext('webgpu');
  ctx.configure({ device, format: navigator.gpu.getPreferredCanvasFormat(), alphaMode: 'premultiplied' });

  const input = device.createTexture({
    size: [w, h],
    format: 'rgba8unorm',
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
  });
  device.queue.copyExternalImageToTexture({ source: bmp }, { texture: input }, [w, h]);

  const params = {
    size: 8,
    pixelShape: 0,
    colorLevels: 12,
    averageColor: 80,
    knockout: true,
    dissolve: 12,
    dissolveMode: 0,
    falloff: 40,
    region: { x: 50, y: 50, radius: 0, angle: 0 },
  };
  const frame = { state: {}, input, params };
  setup(device, frame);

  // Pin the canvas to the image's exact box, with the same fit rules.
  const place = () => {
    const cs = getComputedStyle(img);
    const wr = wrap.getBoundingClientRect();
    const ir = img.getBoundingClientRect();
    Object.assign(canvas.style, {
      left: `${ir.left - wr.left}px`,
      top: `${ir.top - wr.top}px`,
      width: `${ir.width}px`,
      height: `${ir.height}px`,
      objectFit: cs.objectFit,
      objectPosition: cs.objectPosition,
      borderRadius: cs.borderRadius,
    });
    params.size = Math.max(3, Math.round((BLOCK_PX * w) / Math.max(ir.width, 1)));
    kick();
  };

  // Pointer position to texture percent, honoring object-fit (centered).
  const toTex = (e) => {
    const r = canvas.getBoundingClientRect();
    const fit = canvas.style.objectFit;
    let cw = r.width, ch = r.height;
    if (fit === 'cover' || fit === 'contain') {
      const s = (fit === 'cover' ? Math.max : Math.min)(r.width / w, r.height / h);
      cw = w * s;
      ch = h * s;
    }
    return {
      x: ((e.clientX - r.left - (r.width - cw) / 2) / cw) * 100,
      y: ((e.clientY - r.top - (r.height - ch) / 2) / ch) * 100,
    };
  };

  const target = { x: 50, y: 50, radius: 0 };
  let raf = 0;

  const draw = () => {
    raf = 0;
    const r = params.region;
    r.x += (target.x - r.x) * EASE;
    r.y += (target.y - r.y) * EASE;
    r.radius += (target.radius - r.radius) * EASE;
    canvas.style.opacity = r.radius > 0.5 ? '1' : '0'; // hides the resting cell
    frame.output = ctx.getCurrentTexture();
    render(device, frame);

    const settled =
      Math.abs(target.x - r.x) < 0.05 &&
      Math.abs(target.y - r.y) < 0.05 &&
      Math.abs(target.radius - r.radius) < 0.05;
    if (!settled) raf = requestAnimationFrame(draw);
  };
  function kick() { if (!raf) raf = requestAnimationFrame(draw); }

  const enter = (e) => {
    const p = toTex(e);
    if (target.radius === 0) { params.region.x = p.x; params.region.y = p.y; } // no slide-in from center
    target.x = p.x;
    target.y = p.y;
    target.radius = RADIUS_ACTIVE;
    kick();
  };
  const move = (e) => {
    const p = toTex(e);
    target.x = p.x;
    target.y = p.y;
    target.radius = RADIUS_ACTIVE;
    kick();
  };
  const leave = () => { target.radius = 0; kick(); };

  wrap.addEventListener('pointerenter', enter);
  wrap.addEventListener('pointermove', move);
  wrap.addEventListener('pointerleave', leave);
  wrap.addEventListener('pointercancel', leave);
  wrap.addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') leave(); });

  new ResizeObserver(place).observe(img);
  new ResizeObserver(place).observe(wrap);
  place();

  device.lost.then(() => canvas.remove());
}

document.querySelectorAll('.c-hero__image').forEach((wrap) => {
  init(wrap).catch((e) => console.warn('[pixelate]', e));
});
